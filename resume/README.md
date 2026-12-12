# Résumé source

`resume.html` is the source for `public/Roberto-Santos-Resume.pdf`, the résumé the site links to.

To update it, edit `resume.html`, then run:

```
python3 resume/render.py "$PWD/resume/resume.html" public/Roberto-Santos-Resume.pdf
```

The script needs Python Playwright with Chromium. The page is A4, set in Carlito (included in `fonts/`), and must stay on one page.
