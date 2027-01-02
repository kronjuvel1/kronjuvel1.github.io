---
category: "Linux administration · Learning app"
highlights:
  - "Type real commands into a simulated RHEL 10 server, right in the browser"
  - "47 graded tasks across the exam objectives, checked again after a simulated reboot"
  - "Timed mock exams, plus a companion Bash grader for a real RHEL 10 VM"
order: 3
kind: "Personal study tool"
short: "A browser practice lab for the RHCSA exam (EX200) on RHEL 10. It checks the result, not the commands you typed."
detail: /projects/rhcsa-10-lab/
title: RHCSA 10 Lab
date: 2026-12-02
tagline: A browser-based practice lab for the Red Hat Certified System Administrator exam (EX200) on RHEL 10. You type real commands into a simulated server, and a grader checks the machine's state, so any valid method passes.
repo: https://github.com/kronjuvel1/ex200-lab-reviewer
live: https://ex200-lab-reviewer.vercel.app
image: /media/ex200-lab.jpg
imageAlt: The RHCSA 10 Lab — a task list, a dark terminal where port 82 is labeled for SELinux and opened in the firewall, and a grader checklist with every check passing now and after reboot.
stack:
  - JavaScript (no framework)
  - Simulated RHEL 10 shell
  - CodeMirror (vim mode)
  - Bash
  - Node.js tests
  - GitHub Actions
  - Vercel
---

The lab covers 47 tasks across the RHEL 10 exam objectives, from users, ACLs, and SELinux to LVM, NFS, autofs, systemd timers, Flatpak, and root password recovery through the GRUB menu. Tasks that must survive a reboot are also graded on a simulated reboot, so runtime-only fixes fail just as they would on the exam. Names and numbers are randomised on every attempt, a coach explains likely mistakes without giving the answer, and timed mock exams grade a whole server at once. A companion Bash script grades the same tasks on a real RHEL 10 VM. Built with AI-assisted development as my own exam review tool.
