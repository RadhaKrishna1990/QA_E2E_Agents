import fs from 'node:fs';
import path from 'node:path';
import { spawn, type ChildProcess } from 'node:child_process';
import { fileURLToPath } from 'node:url';

/**
 * Test evidence (screenshots and videos), saved per run under artifacts/evidence/<RUN_ID>/.
 *
 * RUN_ID is set once in the launcher and inherited by every worker, so all files of one
 * run land in one folder. Set RUN_ID yourself to group several platform runs together.
 *
 * VIDEO=on (default) keeps every video, VIDEO=failed keeps only failed scenarios, VIDEO=off records nothing.
 * Web video comes from wdio-video-reporter (see wdio.web.conf.ts); mobile video is recorded natively here.
 */
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

const runId = (process.env.RUN_ID ??= new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-'));
const evidenceDir = process.env.EVIDENCE_DIR ?? path.join(repoRoot, 'artifacts', 'evidence', runId);
const screenshotDir = path.join(evidenceDir, 'screenshots');
export const videoDir = path.join(evidenceDir, 'videos');

type VideoMode = 'on' | 'failed' | 'off';
export const videoMode: VideoMode = (['on', 'failed', 'off'] as const).find((m) => m === process.env.VIDEO?.toLowerCase()) ?? 'on';

export function createEvidenceDirs(): void {
    fs.mkdirSync(screenshotDir, { recursive: true });
    fs.mkdirSync(videoDir, { recursive: true });
}

/** Removes the raw frames and logs wdio-video-reporter leaves next to the videos. */
export function cleanUpVideoDir(): void {
    if (!fs.existsSync(videoDir)) return;
    fs.rmSync(path.join(videoDir, '.video-reporter-screenshots'), { recursive: true, force: true });
    for (const file of fs.readdirSync(videoDir)) {
        if (file.endsWith('.log')) fs.rmSync(path.join(videoDir, file), { force: true });
    }
}

/** "TC-LOGIN-001-ios" or "TC-LOGIN-001-web-chrome": the test case id tag (or scenario name) plus the platform. */
export function evidenceName(tags: readonly { name: string }[] | undefined, scenarioName: string): string {
    const id = tags?.find((t) => t.name.startsWith('@TC-'))?.name.slice(1) ?? scenarioName;
    const platform = browser.isAndroid ? 'android' : browser.isIOS ? 'ios' : `web-${browser.capabilities.browserName ?? 'browser'}`;
    return `${id}-${platform}`.replace(/[^\w-]+/g, '_');
}

export async function saveScreenshot(name: string): Promise<void> {
    await browser.saveScreenshot(path.join(screenshotDir, `${name}.png`));
}

// ---- Mobile video ------------------------------------------------------------------------------

let iosRecorder: ChildProcess | undefined;
let androidRecording = false;

/** Starts recording the device screen. Web is handled by wdio-video-reporter, so this does nothing there. */
export async function startMobileVideo(name: string): Promise<void> {
    if (videoMode === 'off' || !browser.isMobile) return;
    try {
        if (browser.isIOS) {
            const caps = browser.capabilities as Record<string, unknown>;
            const udid = String(caps['appium:udid'] ?? caps.udid ?? process.env.IOS_UDID ?? 'booted');
            // Xcode's own recorder: no ffmpeg needed. Stopped with SIGINT so the file is finalised.
            iosRecorder = spawn('xcrun', ['simctl', 'io', udid, 'recordVideo', '--codec=h264', '--force', path.join(videoDir, `${name}.mp4`)], {
                stdio: 'ignore',
            });
        } else if (browser.isAndroid) {
            await driver.startRecordingScreen({ timeLimit: '1800', forceRestart: true });
            androidRecording = true;
        }
    } catch (error) {
        console.warn(`Video recording could not start for ${name}: ${(error as Error).message}`);
    }
}

/** Stops recording and keeps the file when VIDEO=on, or when VIDEO=failed and the scenario failed. */
export async function stopMobileVideo(name: string, passed: boolean): Promise<void> {
    const keep = videoMode === 'on' || (videoMode === 'failed' && !passed);
    const file = path.join(videoDir, `${name}.mp4`);
    try {
        if (iosRecorder) {
            const recorder = iosRecorder;
            iosRecorder = undefined;
            const exited = new Promise((resolve) => recorder.once('exit', resolve));
            recorder.kill('SIGINT');
            await Promise.race([exited, new Promise((resolve) => setTimeout(resolve, 10000))]);
            if (!keep) fs.rmSync(file, { force: true });
        } else if (androidRecording) {
            androidRecording = false;
            const base64 = await driver.stopRecordingScreen();
            if (keep && base64) fs.writeFileSync(file, Buffer.from(base64, 'base64'));
        }
    } catch (error) {
        console.warn(`Video recording could not be saved for ${name}: ${(error as Error).message}`);
    }
}
