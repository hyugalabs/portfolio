import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { CopyPrompt } from "@/components/prompts/copy-prompt";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI Video Editor Prompts",
  description: "The three Claude Code prompts from our reel: set up a free AI video editor (FFmpeg, Whisper, HyperFrames), teach it your style, and edit a raw clip.",
  path: "/prompts/editor",
});

export default function EditorPromptsPage() {
  return (
    <LegalPage
      title="Your AI video editor"
      updated="December 4, 2026"
      intro="Install the Claude desktop app (Claude Code needs a paid Pro plan), make a folder called AI Video Editor, open it in Claude Code (Code tab, Local, pick the folder), then paste these prompts one at a time. FFmpeg, Whisper and HyperFrames are free."
      sections={[
        {
          heading: "Prompt 1: Setup (once)",
          body: <CopyPrompt text={"You are my video-editing assistant. This folder is our studio.\n1. Create three subfolders: Raw, Style, Exports.\n2. Make sure these free tools work on this computer, installing only what is missing, and use the simplest install for my operating system (tell me before installing anything):\n   - FFmpeg (cutting, audio levels, export)\n   - Whisper for word-level captions (faster-whisper in Python is fine)\n   - HyperFrames for motion graphics (HTML to video)\n3. Run one tiny test of each tool and tell me in plain words what works.\n4. Write a short README.md in this folder that says how to run each tool, so you can reuse it next time."} />,
        },
        {
          heading: "Prompt 2: My style (once, edit the rules to taste)",
          body: <CopyPrompt text={"Write a file called STYLE.md with my editing rules. Use these, and add anything you see in the clips I put in the Style folder (look at their pacing, captions and colours; be inspired by them, never copy them):\n- Vertical 1080x1920, 30 fps.\n- Cut every pause longer than 0.4 seconds and every \"um\" / \"uh\". Keep a tiny breath so it never sounds chopped.\n- Something changes on screen every 2 to 3 seconds: a zoom, a cut, a caption pop, a graphic.\n- Captions: word by word, big bold sans, max 3 words on screen, the spoken word highlighted, placed in the middle third (away from the like/comment buttons and the top bar).\n- Numbers in the video count up when they are spoken.\n- First 2 seconds: the most interesting line plus a big on-screen headline.\n- Audio: voice levelled to -14 LUFS, true peak under -1 dB. Music (optional) stays quiet under the voice.\n- Before export, check yourself: loudness, captions match the words, nothing important in the top 14% or bottom 25%."} />,
        },
        {
          heading: "Prompt 3: Edit (every video)",
          body: <CopyPrompt text={"Edit the newest video in Raw using STYLE.md.\n1. Transcribe it with word timings.\n2. Cut the dead air and filler words; show me the list of cuts first.\n3. Add word-by-word captions and a headline for the first 2 seconds with HyperFrames.\n4. Level the audio to -14 LUFS.\n5. Export to Exports as <name>_edit.mp4, then check it (loudness, length, caption spelling) and give me a short report.\nIf a step fails, fix it yourself and tell me what you changed.\nIf I say something like \"bigger hook\" or \"slower captions\", change only that and export again."} />,
        },
        {
          heading: "Our test",
          body: (
            <p>
              On December 4, 2026 we ran these prompts on a 62-second talking clip: 20 seconds of dead air cut, word-by-word captions and a headline added, loudness checked, in about 2 minutes (the tools were already installed). Want something like this built for your business? <a href="/contact">Talk to us</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
