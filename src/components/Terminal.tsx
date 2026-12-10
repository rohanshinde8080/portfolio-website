import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'

const COMMANDS: Record<string, string> = {
  help: `Available commands:
  • whoami     — about Rohan
  • skills     — tech stack & tools
  • projects   — featured work
  • socials    — coding profiles (LeetCode, HackerRank…)
  • contact    — email & LinkedIn
  • clear      — clear the screen`,
  whoami: `${profile.name} | MCA @ Sanjivani University (SU '27)
Focus: Generative AI, RAG / GraphRAG systems, FastAPI, Python & Java.
Based in ${profile.location}.`,
  skills: `Tech matrix:
  • AI / ML:   Python, RAG, FAISS, pgvector, Neo4j GraphRAG, Gemini, TensorFlow CNN
  • Backend:   FastAPI, Flask, Node/Express, Java JDBC, MySQL, PostgreSQL, SQLAlchemy
  • Frontend:  React, TypeScript, JavaScript, Three.js / WebGL
  • DSA:       LeetCode 212 solved (C++ 115 · MySQL 61 · Java 36)
  • Tools:     Git, GitHub, Vercel, Render, Neon, Docker`,
  projects: `Featured builds:
  1. FinanceAI (RAG + pgvector + FAISS)      → frontend-eta-nine-64.vercel.app
  2. AYUNOVA — SIH 2026 GraphRAG copilot     → ayunova-ip-sahayak.vercel.app
  3. AI HR Policy Assistant (RAG)            → hr-policy-assistant-eight.vercel.app
  4. Shivrajya Cinematic (TypeScript/WebGL)  → shivrajya-cinematic-nine.vercel.app
  5. Handwritten Digit Recognition (CNN)     → onrender.com live app
  6. Smart Calc                              → rohanshinde8080.github.io/smart-calc`,
  socials: `Coding profiles:
  • LeetCode:    leetcode.com/u/Rohanshinde8080  (212 solved)
  • HackerRank:  hackerrank.com/profile/rohanshinde8008 (Java/Go/SQL certs)
  • GitHub:      github.com/rohanshinde8080 (13 public repos)
  • LinkedIn:    linkedin.com/in/rohan-shinde-9ba59b361`,
  contact: `Reach out directly:
  • Email:    ${profile.email}
  • Phone:    ${profile.phone}
  • LinkedIn: linkedin.com/in/rohan-shinde-9ba59b361`,
}

interface Line {
  cmd?: string
  out: string
}

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { out: '⚡ Rohan Shinde — interactive terminal v3.0\nType "help" to view available commands, or click a chip below.' },
  ])
  const [value, setValue] = useState('')
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' })
  }, [lines])

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    if (cmd === 'clear') {
      setLines([])
      return
    }
    setLines((prev) => [
      ...prev,
      { cmd, out: COMMANDS[cmd] ?? `Command not found: '${cmd}'. Type 'help' to see available commands.` },
    ])
  }

  return (
    <div className="terminal" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-head">
        <span className="dot r" /> <span className="dot y" /> <span className="dot g" />
        <span className="t-title">rohan@shinde-dev: ~/portfolio</span>
        <span className="t-badge">LIVE CLI</span>
      </div>
      <div className="terminal-body" ref={bodyRef} aria-label="Interactive developer terminal">
        {lines.map((l, i) => (
          <div className="t-line" key={i}>
            {l.cmd && <span className="t-cmd">rohan:~$ {l.cmd}</span>}
            <span className="t-out">{l.out}</span>
          </div>
        ))}
        <form
          className="t-prompt"
          onSubmit={(e) => {
            e.preventDefault()
            run(value)
            setValue('')
          }}
        >
          <span>rohan:~$</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="type 'help' or 'projects' and press Enter…"
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </div>
      <div className="terminal-chips">
        <span className="lbl">Quick run:</span>
        {['whoami', 'skills', 'projects', 'socials', 'contact', 'clear'].map((c) => (
          <button key={c} className="chip" onClick={() => run(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
