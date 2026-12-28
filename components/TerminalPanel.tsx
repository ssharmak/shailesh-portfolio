"use client";

import { useEffect, useState } from "react";
import { Terminal } from "lucide-react";

// Animated terminal card: waits 1.5s after showing a command before displaying output,
// then waits 3.0s before advancing to the next command.
export default function TerminalPanel({
  currentFocus,
}: {
  currentFocus: string[];
}) {
  const lines = [
    { command: "$ whoami", output: "backend-focused full-stack developer" },
    {
      command: "$ primary_stack",
      output: "TypeScript · NestJS · Node.js · PostgreSQL",
    },
    ...(currentFocus.length > 0
      ? [
          {
            command: "$ current_focus",
            output: currentFocus.join(" · "),
          },
        ]
      : []),
    {
      command: "$ status",
      output: "building, learning, and looking for the next challenge",
    },
  ];

  const [visible, setVisible] = useState(1);
  const [showOutput, setShowOutput] = useState(false);

  useEffect(() => {
    const delay = showOutput ? 3000 : 1500;
    const timer = window.setTimeout(() => {
      if (!showOutput) {
        setShowOutput(true);
      } else {
        setVisible((current) => (current >= lines.length ? 1 : current + 1));
        setShowOutput(false);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [showOutput, visible, lines.length]);

  return (
    <div className="terminal-card">
      <div className="terminal-top">
        <div className="terminal-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span>
          <Terminal size={13} /> shailesh@dev: ~/portfolio
        </span>
        <span className="terminal-live">
          <b /> LIVE
        </span>
      </div>

      <div className="terminal-body">
        {lines.slice(0, visible).map((line, index) => {
          const isLatest = index === visible - 1;
          const outputVisible = !isLatest || showOutput;

          return (
            <div className="terminal-line" key={line.command}>
              <code className="terminal-command">
                {line.command}
                {isLatest && !showOutput ? (
                  <span className="cursor-block cursor-inline" aria-hidden="true" />
                ) : null}
              </code>
              {outputVisible ? (
                <p
                  className={
                    isLatest ? "terminal-output latest" : "terminal-output"
                  }
                >
                  {line.output}
                </p>
              ) : null}
            </div>
          );
        })}
        {showOutput ? (
          <div className="terminal-cursor" aria-hidden="true">
            <span>$</span>
            <span className="cursor-block" />
          </div>
        ) : null}
      </div>

      <div className="terminal-footer">
        <span>ENVIRONMENT: PRODUCTION</span>
        <span>STATUS: AVAILABLE</span>
      </div>
    </div>
  );
}
