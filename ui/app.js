{
const $=i=>document.getElementById(i), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mac=/Mac|iPhone|iPad/.test(navigator.platform), G={m:'<path d="M6 6h4v4H6ZM6 6V4.250A1.750 1.750 0 1 0 4.250 6ZM10 6h1.750A1.750 1.750 0 1 0 10 4.250ZM10 10v1.750A1.750 1.750 0 1 0 11.750 10ZM6 10H4.250A1.750 1.750 0 1 0 6 11.750Z"/>',s:'<path d="M8 2.500 2.500 8.500h3v4h5v-4h3Z"/>'};
/* Mac: modifier symbols. Elsewhere: the words Ctrl and Shift. m = main modifier, s = Shift. */
const key=k=>[...k].map(c=>!G[c]?c:mac?`<svg viewBox="0 0 16 16" aria-hidden="true">${G[c]}</svg><span class="sr">${c==='s'?'Shift':'Command'} </span>`:c==='s'?'Shift ':'Ctrl ').join('');
/* Icons: Lucide (ISC license) */
const P={"app": "<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"M14 4v4\"/><path d=\"M18 4v4\"/><path d=\"M2 8h20\"/>", "cut": "<circle cx=\"6\" cy=\"6\" r=\"3\"/><path d=\"M8.12 8.12 12 12\"/><path d=\"M20 4 8.12 15.88\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><path d=\"M14.8 14.8 20 20\"/>","tasks": "<path d=\"M13 5h8\"/><path d=\"M13 12h8\"/><path d=\"M13 19h8\"/><path d=\"m3 17 2 2 4-4\"/><rect x=\"3\" y=\"4\" width=\"6\" height=\"6\" rx=\"1\"/>", "cols": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M12 3v18\"/>", "swap": "<path d=\"M8 3 4 7l4 4\"/><path d=\"M4 7h16\"/><path d=\"m16 21 4-4-4-4\"/><path d=\"M20 17H4\"/>", "filter": "<path d=\"M2 5h20\"/><path d=\"M6 12h12\"/><path d=\"M9 19h6\"/>","refresh": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>", "route": "<path d=\"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><circle cx=\"6\" cy=\"5\" r=\"3\"/>", "foldertree": "<path d=\"M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z\"/><path d=\"M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z\"/><path d=\"M3 5a2 2 0 0 0 2 2h3\"/><path d=\"M3 3v13a2 2 0 0 0 2 2h3\"/>", "searchcode": "<path d=\"m13 13.5 2-2.5-2-2.5\"/><path d=\"m21 21-4.3-4.3\"/><path d=\"M9 8.5 7 11l2 2.5\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>", "wrench": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\"/>", "gauge": "<path d=\"m12 14 4-4\"/><path d=\"M3.34 19a10 10 0 1 1 17.32 0\"/>", "scale": "<path d=\"M12 3v18\"/><path d=\"m19 8 3 8a5 5 0 0 1-6 0zV7\"/><path d=\"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1\"/><path d=\"m5 8 3 8a5 5 0 0 1-6 0zV7\"/><path d=\"M7 21h10\"/>", "keyboard": "<path d=\"M10 8h.01\"/><path d=\"M12 12h.01\"/><path d=\"M14 8h.01\"/><path d=\"M16 12h.01\"/><path d=\"M18 8h.01\"/><path d=\"M6 8h.01\"/><path d=\"M7 16h10\"/><path d=\"M8 12h.01\"/><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/>","lib": "<path d=\"m16 6 4 14\"/><path d=\"M12 6v14\"/><path d=\"M8 8v12\"/><path d=\"M4 4v16\"/>", "home": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>", "spec": "<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\"/><path d=\"m14.5 12.5 2-2\"/><path d=\"m11.5 9.5 2-2\"/><path d=\"m8.5 6.5 2-2\"/><path d=\"m17.5 15.5 2-2\"/>", "split": "<path d=\"M16 3h5v5\"/><path d=\"M8 3H3v5\"/><path d=\"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3\"/><path d=\"m15 9 6-6\"/>", "plug": "<path d=\"M12 22v-5\"/><path d=\"M15 8V2\"/><path d=\"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z\"/><path d=\"M9 8V2\"/>", "bug": "<path d=\"M12 20v-9\"/><path d=\"M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z\"/><path d=\"M14.12 3.88 16 2\"/><path d=\"M21 21a4 4 0 0 0-3.81-4\"/><path d=\"M21 5a4 4 0 0 1-3.55 3.97\"/><path d=\"M22 13h-4\"/><path d=\"M3 21a4 4 0 0 1 3.81-4\"/><path d=\"M3 5a4 4 0 0 0 3.55 3.97\"/><path d=\"M6 13H2\"/><path d=\"m8 2 1.88 1.88\"/><path d=\"M9 7.13V6a3 3 0 1 1 6 0v1.13\"/>", "flask": "<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\"/><path d=\"M6.453 15h11.094\"/><path d=\"M8.5 2h7\"/>", "ship": "<path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\"/><path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\"/><path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\"/><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\"/>", "alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>", "back": "<path d=\"m15 18-6-6 6-6\"/>", "dia": "<rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M7 11v4a2 2 0 0 0 2 2h4\"/><rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\"/>", "pr": "<circle cx=\"18\" cy=\"18\" r=\"3\"/><circle cx=\"6\" cy=\"6\" r=\"3\"/><path d=\"M13 6h3a2 2 0 0 1 2 2v7\"/><line x1=\"6\" x2=\"6\" y1=\"9\" y2=\"21\"/>","pdf": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M12 18v-6\"/><path d=\"m9 15 3 3 3-3\"/>","stack": "<path d=\"M11 13H7\"/><path d=\"M19 9h-4\"/><path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><rect x=\"15\" y=\"5\" width=\"4\" height=\"12\" rx=\"1\"/><rect x=\"7\" y=\"8\" width=\"4\" height=\"9\" rx=\"1\"/>", "area": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z\"/>", "histo": "<path d=\"M5 21v-6\"/><path d=\"M12 21V3\"/><path d=\"M19 21V9\"/>", "scatter": "<circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"18.5\" cy=\"5.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"11.5\" cy=\"11.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"7.5\" cy=\"16.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"14.5\" r=\".5\" fill=\"currentColor\"/><path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/>", "box": "<path d=\"M9 5v4\"/><rect width=\"4\" height=\"6\" x=\"7\" y=\"9\" rx=\"1\"/><path d=\"M9 15v2\"/><path d=\"M17 3v2\"/><rect width=\"4\" height=\"8\" x=\"15\" y=\"5\" rx=\"1\"/><path d=\"M17 13v3\"/><path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/>", "corr": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M3 15h18\"/><path d=\"M9 3v18\"/><path d=\"M15 3v18\"/>", "fx": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><path d=\"M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3\"/><path d=\"M9 11.2h5.7\"/>","tpl": "<rect width=\"18\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"9\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/><rect width=\"5\" height=\"7\" x=\"16\" y=\"14\" rx=\"1\"/>", "sigma": "<path d=\"M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2\"/>", "folds": "<path d=\"m7 20 5-5 5 5\"/><path d=\"m7 4 5 5 5-5\"/>", "unfolds": "<path d=\"m7 15 5 5 5-5\"/><path d=\"m7 9 5-5 5 5\"/>", "daily": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 3v1\"/><path d=\"M12 20v1\"/><path d=\"M3 12h1\"/><path d=\"M20 12h1\"/><path d=\"m18.364 5.636-.707.707\"/><path d=\"m6.343 17.657-.707.707\"/><path d=\"m5.636 5.636.707.707\"/><path d=\"m17.657 17.657.707.707\"/>","nlink": "<path d=\"M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"m10 18 3-3-3-3\"/>", "graph": "<path d=\"m10.586 5.414-5.172 5.172\"/><path d=\"m18.586 13.414-5.172 5.172\"/><path d=\"M6 12h12\"/><circle cx=\"12\" cy=\"20\" r=\"2\"/><circle cx=\"12\" cy=\"4\" r=\"2\"/><circle cx=\"20\" cy=\"12\" r=\"2\"/><circle cx=\"4\" cy=\"12\" r=\"2\"/>", "bars": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M18 17V9\"/><path d=\"M13 17V5\"/><path d=\"M8 17v-3\"/>", "hbars": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M7 16h8\"/><path d=\"M7 11h12\"/><path d=\"M7 6h3\"/>", "line": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"m19 9-5 5-4-4-3 3\"/>", "donut": "<path d=\"M20.5 10a2.5 2.5 0 0 1-2.4-3H18a2.95 2.95 0 0 1-2.6-4.4 10 10 0 1 0 6.3 7.1c-.3.2-.8.3-1.2.3\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "asc": "<path d=\"m3 8 4-4 4 4\"/><path d=\"M7 4v16\"/><path d=\"M11 12h4\"/><path d=\"M11 16h7\"/><path d=\"M11 20h10\"/>", "desc": "<path d=\"m3 16 4 4 4-4\"/><path d=\"M7 20V4\"/><path d=\"M11 4h10\"/><path d=\"M11 8h7\"/><path d=\"M11 12h4\"/>", "hash": "<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\"/><line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\"/><line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\"/><line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\"/>", "find": "<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>", "replace": "<path d=\"M14 4a1 1 0 0 1 1-1\"/><path d=\"M15 10a1 1 0 0 1-1-1\"/><path d=\"M21 4a1 1 0 0 0-1-1\"/><path d=\"M21 9a1 1 0 0 1-1 1\"/><path d=\"m3 7 3 3 3-3\"/><path d=\"M6 10V5a2 2 0 0 1 2-2h2\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>","redo": "<path d=\"m15 14 5-5-5-5\"/><path d=\"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13\"/>", "rep": "<path d=\"m17 2 4 4-4 4\"/><path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/><path d=\"m7 22-4-4 4-4\"/><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>", "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>","cal": "<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M8 13h.01\"/><path d=\"M12 13h.01\"/><path d=\"M16 13h.01\"/><path d=\"M8 17h.01\"/><path d=\"M12 17h.01\"/><path d=\"M16 17h.01\"/>", "flag": "<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\"/>", "hist": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>", "outline": "<path d=\"M16 5H3\"/><path d=\"M16 12H3\"/><path d=\"M16 19H3\"/><path d=\"M21 5h.01\"/><path d=\"M21 12h.01\"/><path d=\"M21 19h.01\"/>", "save": "<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>", "load": "<path d=\"M12 3v12\"/><path d=\"m17 8-5-5-5 5\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/>", "done": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16 9-5.5 5.5L8 12\"/>","table": "<path d=\"M12 3v18\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M3 15h18\"/>", "row": "<rect width=\"13\" height=\"7\" x=\"8\" y=\"3\" rx=\"1\"/><path d=\"m2 9 3 3-3 3\"/><rect width=\"13\" height=\"7\" x=\"8\" y=\"14\" rx=\"1\"/>", "colm": "<rect width=\"7\" height=\"13\" x=\"3\" y=\"8\" rx=\"1\"/><path d=\"m15 2-3 3-3-3\"/><rect width=\"7\" height=\"13\" x=\"14\" y=\"8\" rx=\"1\"/>","image": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>", "date": "<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>", "rule": "<path d=\"M5 12h14\"/>", "left": "<path d=\"m15 18-6-6 6-6\"/>","sliders": "<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>", "look": "<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\"/><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>", "write": "<path d=\"M13 21h8\"/><path d=\"m15 5 4 4\"/><path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/>", "keys": "<path d=\"M10 8h.01\"/><path d=\"M12 12h.01\"/><path d=\"M14 8h.01\"/><path d=\"M16 12h.01\"/><path d=\"M18 8h.01\"/><path d=\"M6 8h.01\"/><path d=\"M7 16h10\"/><path d=\"M8 12h.01\"/><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/>", "data": "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5v14a9 3 0 0 0 18 0V5\"/><path d=\"M3 12a9 3 0 0 0 18 0\"/>","gear": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","snippet":"<path d=\"m10 9-3 3 3 3\"/><path d=\"m14 15 3-3-3-3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>","down":"<path d=\"m6 9 6 6 6-6\"/>","more":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>","right":"<path d=\"m9 18 6-6-6-6\"/>","edit":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>","all":"<path d=\"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8\"/><path d=\"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z\"/><path d=\"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1\"/>","note":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/>","pin":"<path d=\"M12 17v5\"/><path d=\"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z\"/>","trash":"<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>","tag":"<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","check":"<path d=\"M13 5h8\"/><path d=\"M13 12h8\"/><path d=\"M13 19h8\"/><path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/>","people":"<path d=\"M18 21a8 8 0 0 0-16 0\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\"/>","sun":"<path d=\"M12 2v2\"/><path d=\"M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715\"/><path d=\"M16 12a4 4 0 0 0-4-4\"/><path d=\"m19 5-1.256 1.256\"/><path d=\"M20 12h2\"/>","tick":"<path d=\"M20 6 9 17l-5-5\"/>","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","undo":"<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11\"/>","head":"<path d=\"M18 20V4\"/><path d=\"M6 12h12\"/><path d=\"M6 20V4\"/>","bold":"<path d=\"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8\"/>","ital":"<line x1=\"19\" x2=\"10\" y1=\"4\" y2=\"4\"/><line x1=\"14\" x2=\"5\" y1=\"20\" y2=\"20\"/><line x1=\"15\" x2=\"9\" y1=\"4\" y2=\"20\"/>","list":"<path d=\"M3 5h.01\"/><path d=\"M3 12h.01\"/><path d=\"M3 19h.01\"/><path d=\"M8 5h13\"/><path d=\"M8 12h13\"/><path d=\"M8 19h13\"/>","code":"<path d=\"m16 18 6-6-6-6\"/><path d=\"m8 6-6 6 6 6\"/>","quote":"<path d=\"M17 5H3\"/><path d=\"M21 12H8\"/><path d=\"M21 19H8\"/><path d=\"M3 12v7\"/>","link":"<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\"/><path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\"/><path d=\"m9 15 6-6\"/>"};
const TI={"tag": "<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>", "hash": "<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\"/><line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\"/><line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\"/><line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\"/>", "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\"/>", "heart": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/>", "flag": "<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\"/>", "bookmark": "<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\"/>", "zap": "<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\"/>", "flame": "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\"/>", "rocket": "<path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\"/><path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\"/><path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\"/><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>", "code": "<path d=\"m16 18 6-6-6-6\"/><path d=\"m8 6-6 6 6 6\"/>", "terminal": "<path d=\"M12 19h8\"/><path d=\"m4 17 6-6-6-6\"/>", "bug": "<path d=\"M12 20v-9\"/><path d=\"M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z\"/><path d=\"M14.12 3.88 16 2\"/><path d=\"M21 21a4 4 0 0 0-3.81-4\"/><path d=\"M21 5a4 4 0 0 1-3.55 3.97\"/><path d=\"M22 13h-4\"/><path d=\"M3 21a4 4 0 0 1 3.81-4\"/><path d=\"M3 5a4 4 0 0 0 3.55 3.97\"/><path d=\"M6 13H2\"/><path d=\"m8 2 1.88 1.88\"/><path d=\"M9 7.13V6a3 3 0 1 1 6 0v1.13\"/>", "git-branch": "<path d=\"M15 6a9 9 0 0 0-9 9V3\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/>", "database": "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5v14a9 3 0 0 0 18 0V5\"/><path d=\"M3 12a9 3 0 0 0 18 0\"/>", "server": "<rect width=\"20\" height=\"8\" x=\"2\" y=\"2\" rx=\"2\" ry=\"2\"/><rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" ry=\"2\"/><line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"/><line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"/>", "cloud": "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9\"/>", "cpu": "<path d=\"M12 20v2\"/><path d=\"M12 2v2\"/><path d=\"M17 20v2\"/><path d=\"M17 2v2\"/><path d=\"M2 12h2\"/><path d=\"M2 17h2\"/><path d=\"M2 7h2\"/><path d=\"M20 12h2\"/><path d=\"M20 17h2\"/><path d=\"M20 7h2\"/><path d=\"M7 20v2\"/><path d=\"M7 2v2\"/><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><rect x=\"8\" y=\"8\" width=\"8\" height=\"8\" rx=\"1\"/>", "package": "<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"/><path d=\"M12 22V12\"/><polyline points=\"3.29 7 12 12 20.71 7\"/><path d=\"m7.5 4.27 9 5.15\"/>", "puzzle": "<path d=\"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z\"/>", "wrench": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\"/>", "settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "key-round": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>", "box": "<path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\"/><path d=\"m3.3 7 8.7 5 8.7-5\"/><path d=\"M12 22V12\"/>", "layers": "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>", "layout-grid": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>", "palette": "<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\"/><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>", "pen-tool": "<path d=\"m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18\"/><path d=\"M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z\"/><path d=\"m3 3 6.586 6.586\"/><circle cx=\"11\" cy=\"11\" r=\"2\"/>", "image": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>", "book-open": "<path d=\"M12 5v16\"/><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\"/>", "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>", "flask-conical": "<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\"/><path d=\"M6.453 15h11.094\"/><path d=\"M8.5 2h7\"/>", "lightbulb": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/>", "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>", "folder": "<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\"/>", "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>", "calendar": "<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/>", "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M18 17V9\"/><path d=\"M13 17V5\"/><path d=\"M8 17v-3\"/>", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>", "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>", "plane": "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2\"/>", "truck": "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\"/><path d=\"M15 18H9\"/><path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/>", "coffee": "<path d=\"M10 2v2\"/><path d=\"M14 2v2\"/><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/><path d=\"M6 2v2\"/>", "gamepad-2": "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"/><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"/><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"/><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"/><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5\"/>", "music": "<path d=\"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/><circle cx=\"6\" cy=\"19\" r=\"3\"/>"};
TI.dot='<circle cx="12" cy="12" r="5.5" fill="currentColor" stroke="none"/>';for(const k in TI)P['t-'+k]=TI[k];
const TC=[['1','Gray'],['2','Silver'],['3','Indigo'],['4','Blue'],['5','Yellow']];
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;


/* ---------- state ---------- */
const notes=new Map(), dirty=new Set(), saving=new Set(), fresh=new Set(), LOCAL='notes-local';
let cur=null, view='all', mode='write', sort='updated', col=null, ready=false, failed=false, slow=false, timer=0, loaded=false;
try{sort=localStorage.getItem('notes-sort')||sort}catch{}
if(!['updated','created','title','due'].includes(sort))sort='updated';
const SORTS={updated:'Last edited',created:'Date created',title:'Title',due:'Date'};
$('sort').firstElementChild.textContent=SORTS[sort];$('sort').setAttribute('aria-label','Sort notes');
const REPEAT={'':'Never',daily:'Every day',weekdays:'Every weekday',weekly:'Every week',biweekly:'Every 2 weeks',monthly:'Every month',yearly:'Every year'};
const clean=(id,d)=>({id,title:String(d.title??''),body:String(d.body??''),tags:Array.isArray(d.tags)?d.tags.map(String):[],tpl:!!d.tpl,lib:typeof d.lib==='string'?d.lib.slice(0,40):'',daily:/^(\d{4}-\d\d-\d\d|\*)$/.test(d.daily)?d.daily:'',pinned:!!d.pinned,trashed:!!d.trashed,trashedAt:+d.trashedAt||0,folder:String(d.folder??''),due:/^\d{4}-\d\d-\d\d$/.test(d.due)?d.due:'',time:/^([01]\d|2[0-3]):[0-5]\d$/.test(d.time)?d.time:'',kind:d.kind==='event'?'event':'deadline',done:!!d.done,repeat:Object.hasOwn(REPEAT,d.repeat)?d.repeat:'',rday:+d.rday||0,remind:[-1,0,10,60,1440].includes(d.remind)?d.remind:0,created:+d.created||0,updated:+d.updated||0,rev:typeof d.rev==='string'?d.rev:undefined,clash:d.clash?{ours:String(d.clash.ours||''),theirs:String(d.clash.theirs||'')}:null});
const alertIcon=(c,i,t)=>`<i class="due ${c}" role="img" aria-label="${t}" data-tip="${t}">${svg(i)}</i>`;
const fixed=n=>n.trashed||!!n.clash; // can be read, not changed
/* body without table rules, pipes, image lines and code fences: for titles, previews and the word count */
const bare=b=>b.replace(/^```mermaid\n[\s\S]*?^```$/gmi,'').replace(/^\s*\$\$[ \t]*\n[\s\S]*?^\s*\$\$[ \t]*$/gm,'').replace(/^\s*\$\$.*\$\$\s*$/gm,'').replace(/^<!-- totals: .*$/gm,'').replace(/^```chart\n[^`]*^```$/gm,'').replace(/^(`{3,}|!\[[^\]]*\]\(asset:).*$/gm,'').replace(/^[ \t]*\|[ \t:|-]+\|[ \t]*$/gm,'').replace(/^[ \t]*\|.*\|[ \t]*$/gm,l=>l.replace(/(?<!\\)\|/g,' ').replace(/<br>/g,' ').replace(/\\\|/g,'|').trim());
/* the start of a note is enough for its name and the line under it */
const head1=b=>b.length>5e4?b.slice(0,5e4):b;
const isEmpty=n=>!n.title.trim()&&!n.body.trim()&&!n.tags.length&&!n.due;
const name=n=>n.title.trim()||bare(head1(n.body)).trim().split('\n')[0].replace(/^[#>\-*\s]+(\[[ x]\]\s*)?/i,'').slice(0,80)||'Untitled';
const plain=n=>{const t=bare(n.body).replace(/^\s*(#{1,6}|>|[-*]( \[[ xX]\])?|\d+\.)\s+/gm,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\[\[(?:[^\[\]\n|]*\|)?([^\[\]\n]+)\]\]/g,'$1').replace(/[*`~]/g,'').replace(/\s+/g,' ').trim();return n.title.trim()?t:t.slice(name(n).length).trim()};
const ago=t=>{const s=(Date.now()-t)/1000;if(s<60)return'Just now';if(s<3600)return Math.floor(s/60)+'m ago';if(s<86400)return Math.floor(s/3600)+'h ago';if(s<604800)return Math.floor(s/86400)+'d ago';const d=new Date(t);return d.toLocaleDateString('en',{month:'short',day:'numeric',...(d.getFullYear()!==new Date().getFullYear()&&{year:'numeric'})})};
const DAY=864e5, KEEP=7*DAY, expired=n=>n.trashed&&n.trashedAt>0&&Date.now()-n.trashedAt>=KEEP;
const leftText=n=>{const ms=(n.trashedAt||Date.now())+KEEP-Date.now(),d=Math.ceil(ms/DAY),h=Math.max(1,Math.ceil(ms/36e5));return ms>DAY?`Deletes in ${d} days`:`Deletes in ${h} ${h===1?'hour':'hours'}`};

/* ---------- tags: a tree, keyed "tag:<name>". Folders made in an earlier version (kind "folder", and a note's folder field) stay stored untouched but are no longer shown. ---------- */
const nodes=new Map(), ndirty=new Set(), nsaving=new Set(), LOCALT='notes-local-tree';
let ncol=null, nloaded=false, T=null, LM=null, seenAt=0, backupAt=0, since=0, closed=new Set();
try{closed=new Set(JSON.parse(localStorage.getItem('notes-closed')||'[]'))}catch{}
const cleanNode=(id,d)=>d.kind==='search'?{id,kind:'search',name:String(d.name??'').slice(0,60)||'Search',q:cleanQ(d.q)}:({id,kind:d.kind==='tag'?'tag':'folder',name:String(d.name??''),parent:String(d.parent??''),...(typeof d.icon==='string'&&Object.hasOwn(TI,d.icon)&&{icon:d.icon}),...(/^[1-5]$/.test(d.color)&&{color:d.color})});
const nkey=d=>d.kind==='tag'?'tag:'+d.name:'folder:'+d.id;
function tree(){
  if(T)return T;
  const t=new Map();
  for(const d of[...nodes.values()].filter(d=>d.kind==='tag').sort((a,b)=>a.id<b.id?-1:1))if(!t.has(nkey(d)))t.set(nkey(d),{key:nkey(d),kind:d.kind,name:d.name,id:d.id,up:d.parent,icon:d.icon,color:d.color,kids:[]});
  for(const n of notes.values())if(!n.trashed&&!n.tpl)for(const g of n.tags)if(!t.has('tag:'+g))t.set('tag:'+g,{key:'tag:'+g,kind:'tag',name:g,id:null,up:'',kids:[]});
  for(const x of t.values()){ // a missing parent, or a loop made on two devices at once, falls back to the top level
    let p=x.up,hop=0;while(p&&t.has(p)&&p!==x.key&&hop++<200)p=t.get(p).up;
    if(!t.has(x.up)||p)x.up='';
  }
  for(const x of t.values())if(x.up)t.get(x.up).kids.push(x);
  const by=(a,b)=>a.name.localeCompare(b.name);
  const fill=x=>{x.kids.sort(by);x.g=new Set([x.name]);x.under=new Set([x.key]);for(const k of x.kids){fill(k);k.g.forEach(v=>x.g.add(v));k.under.forEach(v=>x.under.add(v))}};
  t.roots=[...t.values()].filter(x=>!x.up).sort(by);t.roots.forEach(fill);
  return T=t;
}
/* a tag's own icon and color; without them it keeps the plain gray tag */
const tagSvg=(icon,color)=>svg('t-'+(icon||'tag')).replace('<svg',`<svg class="tgi${color?' tk'+color:''}"`);
const tagIcon=g=>{const x=tree().get('tag:'+g);return tagSvg(x?.icon,x?.color)}, styled=g=>{const x=tree().get('tag:'+g);return!!(x?.icon||x?.color)}, tagName=g=>(styled(g)?tagIcon(g):'')+esc(g);
const isNode=v=>v.startsWith('tag:');
const path=k=>{const t=tree(),a=[];for(let x=t.get(k);x;x=t.get(x.up))a.unshift(x.name);return a.join(' / ')};
const flat=()=>{const a=[],go=(x,d)=>{a.push([x,d]);x.kids.forEach(k=>go(k,d+1))};tree().roots.forEach(x=>go(x,0));return a};
/* A tag shows its own notes plus those of everything nested in it. */
const inView=(n,v=view)=>{
  if(v==='trash')return n.trashed&&!expired(n);
  if(n.trashed)return false; if(n.tpl||v==='tpl')return n.tpl&&v==='tpl'; if(v==='all')return true; if(v==='stale')return outdated(n); if(v==='cal')return!!n.due; if(v==='pinned')return n.pinned;
  if(isFind(v))return findHit(n,findOf(v));const x=tree().get(v);return!!x&&n.tags.some(g=>x.g.has(g));
};
const sorted=a=>a.sort((x,y)=>(y.pinned-x.pinned)||(sort==='title'?name(x).localeCompare(name(y)):sort==='due'?dueKey(x).localeCompare(dueKey(y))||y.updated-x.updated:y[sort]-x[sort]));
const shown=()=>{const a=[...notes.values()].filter(n=>inView(n));return view==='trash'?a.sort((x,y)=>y.trashedAt-x.trashedAt):sorted(a)};
async function saveNode(id){
  ndirty.add(id);T=LM=null;if(!ready||nsaving.has(id))return;
  nsaving.add(id);await null; // let a group of changes all be marked before the first write is echoed back
  try{while(ndirty.has(id)){
    ndirty.delete(id);
    try{
      const d=id==='meta'?{kind:'meta',seenAt,backupAt,since}:nodes.get(id);
      if(ncol){if(d){const{id:_,...b}=d;await ncol.doc(id).set(b)}else await ncol.doc(id).delete()}
      else localStorage.setItem(LOCALT,JSON.stringify([...nodes.values(),{id:'meta',kind:'meta',seenAt,backupAt,since}]));
    }catch{ndirty.add(id);if(id!=='meta')toast('Couldn’t save the tag change. It will be tried again.');break}
  }}finally{nsaving.delete(id)}
}
const ensure=k=>{const x=tree().get(k);if(x?.id)return nodes.get(x.id);const id=newId();nodes.set(id,{id,kind:'tag',name:k.slice(4),parent:''});return nodes.get(id)};
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const canNest=(k,into)=>!into||(tree().has(into)&&!tree().get(k).under.has(into));
function setParent(k,into){if(!canNest(k,into))return false;const d=ensure(k);d.parent=into;saveNode(d.id);if(into){closed.delete(into);keepClosed()}lists();return true}
const keepClosed=()=>{try{localStorage.setItem('notes-closed',JSON.stringify([...closed]))}catch{}};

/* ---------- saving ---------- */
const readLocal=()=>{try{return JSON.parse(localStorage.getItem(LOCAL)||'[]')}catch{return[]}};
const stored=new Map(), keepStored=n=>stored.set(n.id,{title:n.title,body:n.body,tags:[...n.tags],at:n.updated}); // what is saved right now, the source of versions
const strip=({id,...d})=>d;
const asking=new Set(), how=new Map();let leaving=false; // notes another program changed while they were edited here
async function save(id){
  if(saving.has(id)||!ready||asking.has(id))return;
  saving.add(id);
  try{
    while(dirty.has(id)){
      dirty.delete(id);
      const n=notes.get(id); if(!n)break; if(n.clash){toast('Settle the merge conflict in this note first');break}
      const now={title:n.title,body:n.body,tags:[...n.tags],at:n.updated};
      try{
        if(col){const rev=await col.doc(id).set(strip({...n,tags:[...n.tags]}),how.get(id)||(leaving?'both':''));how.delete(id);const m=notes.get(id);if(m&&typeof rev==='string')m.rev=rev}
        else localStorage.setItem(LOCAL,JSON.stringify([...notes.values()].filter(x=>!isEmpty(x))));
        fresh.delete(id);failed=false;maybeVersion(id,now);stored.set(id,now);
      }catch(e){ if(e.code==='clash')break; if(notes.has(id))dirty.add(id); if(e.code==='conflict'){askOutside(id);break} failed=true; break }
    }
  }finally{saving.delete(id);status()}
}
const flush=()=>{clearTimeout(timer);[...ndirty].forEach(saveNode);[...dirty].forEach(save)};
function touch(n,edit=true){ if(edit)n.updated=Date.now(); T=LM=null; dirty.add(n.id); clearTimeout(timer); timer=setTimeout(flush,500); status() }
function status(){
  const s=$('status');
  if(asking.has(cur)){s.textContent='Changed outside Codaro';return}
  if(failed){s.innerHTML='Not saved. <button type="button">Try again</button>';s.firstElementChild.onclick=flush;return}
  s.textContent=dirty.size||saving.size?'Saving…':slow?'Opening your notes…':cur&&fresh.has(cur)?'New note':ready&&!col?'Saved in this browser':'Saved';
}

/* ---------- drawing ---------- */
const unseen=()=>nloaded&&view!=='trash'&&[...notes.values()].some(n=>n.trashed&&!expired(n)&&n.trashedAt>seenAt);
function side(){
  if(nloaded&&loaded&&(isNode(view)&&!tree().has(view)||isFind(view)&&!findOf(view)))view='all';
  const all=[...notes.values()], f=$('side').contains(document.activeElement)?document.activeElement.dataset:null, fk=f&&(f.view?`[data-view="${CSS.escape(f.view)}"]`:f.tw?`[data-tw="${CSS.escape(f.tw)}"]`:f.fs?`[data-fs="${f.fs}"]`:null);
  const item=(v,i,t,end)=>`<button type="button" data-view="${esc(v)}" aria-current="${v===view}">${isNode(v)?tagIcon(t):svg(i)}<span>${esc(t)}</span>${end??`<i>${all.filter(n=>inView(n,v)).length||''}</i>`}</button>`;
  const branch=(x,d,hide)=>{const shut=closed.has(x.key);return`<div class="n${x.kids.length?' kids':''}${hide?' fold':''}" style="--d:${d}">${item(x.key,x.kind,x.name)}${x.kids.length?`<button type="button" class="tw" data-tw="${esc(x.key)}" aria-expanded="${!shut}" aria-label="${shut?'Expand':'Collapse'} ${esc(x.name)}">${svg('right')}</button>`:''}</div>`+x.kids.map(k=>branch(k,d+1,hide||shut)).join('')};
  const sec=(k,t,end='',root)=>`<div class="hd${end?'':' only'}"${root?' data-root':''}><h2><button type="button" class="sec" data-fs="${k}" aria-expanded="${!closed.has(k)}">${t}<i class="tri"></i></button></h2>${end}</div>`, inside=h=>`<div class="n${closed.has('@ws')?' fold':''}" style="--d:0">${h}</div>`;
  $('side').innerHTML=item('all','all','All notes').replace('aria-current="true"',`aria-current="${!inDay()}"`)+`<button type="button" data-view="@today" aria-current="${inDay()}" data-tip="Open today’s note" data-tk="D">${svg('daily')}<span>Today</span></button>`+item('tasks','tasks','Tasks',`<i>${openTasks()||''}</i>`)+(all.some(n=>!n.trashed&&!n.tpl&&linksIn(n).length)?item('stale','t-git-branch','Linked code',(c=>c?`<i class="amber">${c}</i><span class="sr">to review</span>`:'')(all.filter(n=>inView(n,'stale')).length)):'')+item('cal','cal','Calendar',(c=>c?`<i class="red">${c}</i><span class="sr">due or overdue</span>`:'')(all.filter(n=>!n.trashed&&/over|today/.test(dueState(n))).length))+item('pinned','pin','Pinned')
    +sec('@ws','Workspace')+inside(item('graph','graph','Graph',''))+inside(item('tpl','tpl','Templates'))
    +(finds().length?sec('@find','Saved searches')+finds().map(d=>`<div class="n${closed.has('@find')?' fold':''}" style="--d:0">${item('find:'+d.id,'filter',d.name)}</div>`).join(''):'')
    +sec('@tags','Tags',`<button type="button" id="addnode" aria-label="New tag" data-tip="New tag">${svg('plus')}</button>`,true)+tree().roots.map(x=>branch(x,0,closed.has('@tags'))).join('')
    +`<div class="low">${item('trash','trash','Trash',unseen()?'<i class="dot"></i><span class="sr">New items</span>':'')}</div>`;
  if(fk)$('side').querySelector(fk)?.focus({preventScroll:true});
}
function rows(){
  const f=document.activeElement?.dataset?.id, pk=document.activeElement?.dataset?.pick, top=$('rows').scrollTop, a=shown();
  const bin=view==='trash';calMode();graphMode();taskMode();duoDraw();navSeen();
  $('viewname').textContent={all:'All notes',pinned:'Pinned',tpl:'Templates',trash:'Trash',stale:'Code to review'}[view]||(isFind(view)?findOf(view)?.name:tree().get(view)?.name)||'';
  $('sort').hidden=bin||picking;$('libbar').hidden=view!=='tpl';$('nodemore').hidden=!isNode(view)&&!isFind(view);
  $('rows').innerHTML=a.map(n=>`<li${picking?' class="tr"':''}>${picking?`<label><input type="checkbox" class="ck" data-pick="${esc(n.id)}" aria-label="Select ${esc(name(n))}"${picked.has(n.id)?' checked':''}></label>`:''}<button type="button" data-id="${esc(n.id)}" aria-current="${n.id===cur}"><b><span>${esc(name(n))}</span>${n.pinned&&!bin?svg('pin'):''}${n.clash?alertIcon('over','alert','Merge conflict'):!bin&&outdated(n)?alertIcon('soon','t-git-branch','Code changed'):''}</b><p>${esc(plain({title:n.title,body:head1(n.body)}).slice(0,120))||'No text yet'}</p><small>${bin?leftText(n):n.due?`<span class="due ${dueState(n)}">${svg(n.kind==='event'?'clock':'flag')}${dueText(n)}</span>`:ago(n.updated)}${n.tags.slice(0,2).map(t=>`<span class="badge">${tagName(t)}</span>`).join('')}</small></button></li>`).join('')
    ||`<li class="none">${!loaded?(slow?'Your notes can’t be reached yet. Still trying.':'Loading your notes…'):{all:'No notes yet',pinned:'Pin a note to keep it here',tpl:'No templates yet. Pick some from the library, press C to write one, or choose Save as template in a note’s menu<br>'+libBtn(),trash:'Trash is empty',stale:'Nothing to review. A note shows up here when code it links to changes'}[view]||(isFind(view)?'No notes match this search now':'Drag notes onto this tag to add them')}</li>`;
  $('rows').scrollTop=top;selbar();
  if(pk)[...$('rows').querySelectorAll('.ck')].find(b=>b.dataset.pick===pk)?.focus();
  if(f)[...$('rows').querySelectorAll('button')].find(b=>b.dataset.id===f)?.focus();
}
const lists=()=>{T=LM=null;side();rows()};
const picked=new Set();let picking=false;
function setPicking(on,id){picking=on;picked.clear();if(id)picked.add(id);rows()}
function selbar(){
  const bin=view==='trash',a=full(view)?[]:shown();for(const id of[...picked])if(!a.some(n=>n.id===id))picked.delete(id);
  if(!a.length)picking=false;
  $('picker').hidden=!a.length;$('picker').textContent=picking?'Done':'Select';$('picker').setAttribute('aria-pressed',picking);
  const c=picked.size;$('selbar').hidden=!picking;$('selbar').classList.toggle('some',c>0);if(picking)$('sort').hidden=true;
  $('pickall').checked=c>0&&c===a.length;$('pickall').indeterminate=c>0&&c<a.length;
  $('pickn').textContent=c?c+' selected':'Select all';$('recover').hidden=$('wipe').hidden=!c||!bin;for(const k of['btag','bpin','btrash'])$(k).hidden=!c||bin;$('bpin').textContent=c&&[...picked].every(id=>notes.get(id)?.pinned)?'Unpin':'Pin';
}
const grow=()=>{for(const e of[$('title')]){const s=$('scroll').scrollTop;e.style.height='auto';e.style.height=e.scrollHeight+'px';$('scroll').scrollTop=s}};
function tags(n){
  $('tags').innerHTML=n.tags.map(t=>`<span class="badge">${tagName(t)}${fixed(n)?'':`<button type="button" data-untag="${esc(t)}" aria-label="Remove tag ${esc(t)}">${svg('x')}</button>`}</span>`).join('')+(fixed(n)?'':'<input id="tag" placeholder="Add tag" aria-label="Add tag" autocomplete="off" maxlength="40" role="combobox" aria-controls="sug" aria-expanded="false">');
}
let countT=0,counted='';
function count(n,now){clearTimeout(countT);if(!now&&n.id===counted&&n.body.length>2e5){countT=setTimeout(()=>{const x=notes.get(cur);if(x)count(x,true)},400);return}counted=n.id;const w=(bare(n.body).match(/\S+/g)||[]).length;$('count').textContent=w+(w===1?' word':' words')}
function editor(){
  const n=notes.get(cur); if(!n)fClose(true);$('editor').hidden=!n; $('empty').hidden=!!n;
  document.body.classList.toggle('open',!!n);
  $('starts').hidden=!ready;
  $('emptyh').textContent=notes.size?'No note open':'Write something down';
  $('emptyp').textContent=notes.size?'Pick one from the list, or start a new one.':'Pick a starting point. Everything saves as you type.';
  if(!n){drawStarts();return}
  tplBar(n);if($('title').value!==n.title)$('title').value=n.title;
  $('title').readOnly=fixed(n);$('clashbar').hidden=!n.clash;if(n.clash){$('cours').textContent='Keep current'+(n.clash.ours?` (${n.clash.ours.slice(0,30)})`:'');$('ctheirs').textContent='Keep incoming'+(n.clash.theirs?` (${n.clash.theirs.slice(0,30)})`:'')}
  story(n);if(built!==n.id||fixed(n)!==locked||bodyText!==n.body){buildBody(n);snap()}undoButtons();
  $('trashbar').hidden=!n.trashed; $('trash').hidden=$('pin').hidden=fixed(n); $('left').textContent=n.trashed?leftText(n)+'.':'';
  $('pin').setAttribute('aria-pressed',n.pinned);
  const read=mode==='read';
  document.querySelectorAll('[data-mode-btn]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modeBtn===mode));
  $('body').hidden=read; $('view').hidden=!read; $('fmt').hidden=read||fixed(n);
  if(read){const v=$('view');show(v,md(n.body,fixed(n))||'<p>Nothing to preview yet.</p>');v.querySelectorAll(':scope>:is(h1,h2,h3)').forEach(h=>h.insertAdjacentHTML('afterbegin','<button type="button" class="fd" aria-expanded="true" aria-label="Collapse section"></button>'));v._f=true;foldAll(v)}
  if(!known.has(n.id))known.set(n.id,name(n));when(n);tags(n);count(n);status();drawOutline();drawLinked();grow();fDraw();tplRow();
}
const draw=()=>{lists();editor()};

/* ---------- code: Prism (MIT) colours it; loaded the first time a note has code ---------- */
const LANGS=[['C','c','c h'],['C++','cpp','cpp c++ cc cxx hpp'],['C#','csharp','csharp c# cs'],['Objective-C','objectivec','objc objective-c objectivec m mm'],['Rust','rust','rust rs'],['Zig','zig','zig'],['Go','go','go golang'],['Swift','swift','swift'],['Java','java','java'],['Python','python','python py'],['JavaScript','javascript','js javascript jsx mjs'],['TypeScript','typescript','ts typescript tsx'],['HTML','markup','html htm xml svg markup'],['CSS','css','css'],['Assembly','nasm','asm nasm s assembly x86asm']]
  .map(([name,prism,ids])=>({name,prism,ids:ids.split(' ')}));
const langOf=x=>{const k=(x||'').trim().split(/[\s,{]/)[0].toLowerCase();return LANGS.find(l=>l.ids.includes(k))};
const FENCE=/^(`{3,})\s*([^`]*?)\s*$/, closes=f=>new RegExp('^`{'+f.length+',}\\s*$');
let prism=0; // 0 not asked for, 1 loading, 2 ready
function needPrism(){
  if(prism)return;prism=1;window.Prism={manual:true};let left=0;
  for(const c of['core','markup','css','clike','javascript','typescript','c','cpp','csharp','objectivec','java','rust','zig','go','python','swift','nasm']){
    const e=document.createElement('script');left++;e.async=false;e.src=`vendor/prism/prism-${c}.min.js`;
    e.onload=e.onerror=()=>{if(!--left){prism=window.Prism?.highlight?2:1;if(prism===2){$('body').querySelectorAll('.snip').forEach(paint);if(mode==='read')editor();duoDraw(true)}}};document.head.append(e)}
}
function hl2(code,lang){const l=langOf(lang);if(!l||code.length>40000)return esc(code);needPrism();const g=prism===2&&Prism.languages[l.prism];try{return g?Prism.highlight(code,g,l.prism):esc(code)}catch{return esc(code)}}

/* A note's body is one Markdown string. While writing, it is split into text areas and code blocks, and joined again on every edit. */
let built=null, bodyText=null, locked=false, segs=[], last=null;
/* An image is one line: ![name|width in percent](asset:id) */
const IMG=/^!\[([^\]]*?)(?:\|(\d{1,3}))?\]\(asset:([\w-]{4,80})\)\s*$/, isBlock=x=>x.code||x.img||x.table||x.chart||x.math, pct=w=>Math.max(10,Math.min(100,Math.round(+w||100)));
/* Tables are Markdown pipe tables. Column widths are kept as the number of dashes under each heading. */
const RULE=/^\s*\|(\s*:?-{3,}:?\s*\|)+\s*$/, ROW=/^\s*\|.*\|\s*$/;
const cells=l=>l.trim().slice(1,-1).split(/(?<!\\)\|/).map(c=>c.trim().replace(/\\\|/g,'|').replace(/<br\s*\/?>/g,'\n'));
function tableAt(L,i){
  if(!ROW.test(L[i])||!RULE.test(L[i+1]||''))return null;
  const head=cells(L[i]),r=cells(L[i+1]),n=head.length;if(r.length!==n)return null;
  const d=r.map(x=>x.replace(/:/g,'').length),sum=d.reduce((a,b)=>a+b,0),rows=[head];let j=i+2;
  for(;j<L.length&&ROW.test(L[j]);j++){const c=cells(L[j]);rows.push(head.map((_,k)=>c[k]??''))}
  let tot=null;const tm=(L[j]||'').match(/^<!-- totals: (.*?) -->\s*$/);if(tm){j++;const a=tm[1].split(',').map(v=>v.trim());tot=head.map((_,k)=>Object.hasOwn(FN,a[k])?a[k]:'');if(rows.length>1)rows.pop()}
  return{x:{table:true,rows,tot,w:d.map(v=>v/sum*100),al:r.map(x=>/^:.*:$/.test(x)?'center':/:$/.test(x)?'right':'left')},next:j};
}
const tableMD=x=>{
  const row=a=>'| '+a.map(c=>c.replace(/\|/g,'\\|').replace(/\n/g,'<br>')).join(' | ')+' |',even=x.w.every(v=>Math.abs(v-x.w[0])<.5);
  return[row(x.rows[0]),'| '+x.w.map((v,k)=>{const d='-'.repeat(even?3:Math.max(3,Math.round(v))),a=x.al[k];return a==='center'?`:${d}:`:a==='right'?d+':':d}).join(' | ')+' |',...x.rows.slice(1).map(row),...(x.tot?[row(totRow(x)),`<!-- totals: ${x.w.map((_,k)=>x.tot[k]||'none').join(', ')} -->`]:[])].join('\n')};
const MAXCELLS=5000; // a table is one box per cell, so a larger one stays as text in Write. Preview still draws it
function split(src){
  const L=src.split('\n'),out=[];let buf=[];
  const text=()=>{if(buf.length)out.push({v:buf.join('\n')});buf=[]};
  for(let i=0;i<L.length;i++){
    const tb=tableAt(L,i);if(tb){if(tb.x.rows.length*tb.x.w.length>MAXCELLS)buf.push(...L.slice(i,tb.next));else{text();out.push(tb.x)}i=tb.next-1;continue}
    const g=L[i].match(IMG);if(g){text();out.push({img:true,alt:g[1],w:pct(g[2]),id:g[3]});continue}
    const q1=L[i].match(/^\s*\$\$(.*?)(\$\$)?\s*$/);if(q1){if(q1[2]&&q1[1].trim()){text();out.push({math:true,v:q1[1].trim()});continue}if(!q1[2]&&!q1[1].trim()){const e=L.findIndex((l,k)=>k>i&&/^\s*\$\$\s*$/.test(l));if(e>0){text();out.push({math:true,v:L.slice(i+1,e).join('\n')});i=e;continue}}}
    const m=L[i].match(FENCE);let j=-1;if(m){const e=closes(m[1]);j=L.findIndex((x,k)=>k>i&&e.test(x))}
    if(j>0&&m[2].toLowerCase()==='mermaid'){text();out.push({math:true,dia:true,v:L.slice(i+1,j).join('\n')});i=j;continue}
    if(j<0){buf.push(L[i]);continue}
    text();const v=L.slice(i+1,j).join('\n');out.push(m[2].toLowerCase()==='chart'?readChart(v):{code:true,lang:m[2],v});i=j;
  }
  text();return out;
}
const fence=c=>{const m=c.match(/^`{3,}/gm);return'`'.repeat(m?Math.max(...m.map(x=>x.length))+1:3)};
const join=a=>a.filter(x=>x.img?x.id:x.code||x.table||x.chart||x.math||x.v).map(x=>{if(x.dia){const f=fence(x.v);return f+'mermaid\n'+(x.v?x.v+'\n':'')+f}if(x.math)return'$$\n'+x.v.replace(/\$\$/g,'')+'\n$$';if(x.chart)return chartMD(x);if(x.table)return tableMD(x);if(x.img)return`![${x.alt}|${x.w}](asset:${x.id})`;if(!x.code)return x.v;const f=fence(x.v);return f+x.lang+'\n'+(x.v?x.v+'\n':'')+f}).join('\n');
function paint(el){const x=segs[el.dataset.s];if(x){const c=codeHTML(x.v,x.lang,moved(x));el.querySelector('.cg').style.setProperty('--gw',c.gw||'0px');el.querySelector('pre').innerHTML=c.x?c.h:c.h+'\n'}}
function buildBody(n,parts){
  const a=parts||split(n.body);segs=[];
  for(const x of a){ // always leave somewhere to type around a code block; neighbouring text is one box
    const p=segs[segs.length-1];
    if(isBlock(x)){if(!p||isBlock(p))segs.push({v:''});segs.push(x)}else if(p&&!isBlock(p))p.v=p.v&&x.v?p.v+'\n'+x.v:p.v||x.v;else segs.push({...x});
  }
  if(!segs.length||isBlock(segs[segs.length-1]))segs.push({v:''});
  built=n.id;bodyText=n.body;locked=fixed(n);last=null;
  $('body').innerHTML=segs.map((x,i)=>x.img?picHTML(x,i):x.table?tblHTML(x,i):x.chart?chartHTML(x,i):x.math?mathHTML(x,i):x.code?`<div class="snip" data-s="${i}"><div class="sh"><button type="button" class="lang" data-lang aria-haspopup="menu" aria-label="Language: ${esc(langName(x.lang)||'Choose language')}"${locked?' disabled':''}>${esc(langName(x.lang)||'Choose language')}${svg('down')}</button><button type="button" class="icon" data-copycode aria-label="Copy code" data-tip="Copy code">${svg('copy')}</button>${locked?'':`<button type="button" class="icon" data-codeset aria-label="Code options" aria-haspopup="dialog" aria-expanded="false" data-tip="Line numbers and highlights">${svg('sliders')}</button><button type="button" class="icon red" data-delcode aria-label="Remove code block" data-tip="Remove code block">${svg('trash')}</button>`}</div>${anHTML(x.lang,x.v,locked)}<div class="cs"><div class="cg"><pre aria-hidden="true"></pre><textarea data-s="${i}" aria-label="Code" placeholder="Type or paste code" wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off"></textarea></div></div></div>`
    :`<div class="txt" data-s="${i}" role="textbox" aria-multiline="true" aria-label="Note text"${i===segs.length-1?' style="flex:1 0 auto"':''}${segs.length===1?' data-ph="Start writing, or type / to add code, tables, images and diagrams"':''}></div>`).join('');
  cellsUp($('body'));
  $('body').querySelectorAll('.txt').forEach(t=>rich(t));
  $('body').querySelectorAll('textarea[data-s],.txt').forEach(t=>{t.value=segs[t.dataset.s].v;t.readOnly=locked||!!linkOf(segs[t.dataset.s].lang);if(!segs[t.dataset.s].code&&!segs[t.dataset.s].math)t.spellcheck=conf.spell});
  $('body').querySelectorAll('.snip').forEach(paint);charts($('body'));foldAll();mathAll($('body'));
}
const area=i=>$('body').querySelector(`:is(textarea,.txt)[data-s="${i}"]`);
const act=()=>last?.isConnected?last:area(segs.length-1);
const focusBody=()=>{const t=area(0);t?.focus({preventScroll:true});t?.setSelectionRange(0,0)};
const at=(i,p)=>{if(p==null)while(i>0&&gone(i))i--;else if(!p)while(i<segs.length-1&&gone(i))i++;if(!p&&gone(i))return;const t=area(i);if(!t){if(segs[i]?.table)return cellAt(i,p==null?segs[i].rows.length-1:0,0);$('body').querySelector(`:is(.pic,.chart)[data-s="${i}"]`)?.focus();return}t.focus();const q=p==null?visEnd(t):p||visStart(t);t.setSelectionRange(q,q)};
/* everything around the text; in a very long note it waits for a short pause in the typing */
let listT=0;const aside=()=>{drawOutline();lists();fDraw()};
function changed(kind){const n=notes.get(cur);charts($('body'));totUp();n.body=bodyText=join(segs);snap(kind);touch(n);if(n.body.includes('repo='))codeSoon();count(n);clearTimeout(listT);if(n.body.length>2e5)listT=setTimeout(aside,400);else aside();tplRow()}
function rebuild(parts){const n=notes.get(cur);n.body=join(parts);buildBody(n,parts);snap();touch(n);grow();count(n);drawOutline();lists();fDraw();tplRow()}
$('body').addEventListener('focusin',e=>{if(e.target.matches('textarea,.txt,.cell'))last=e.target});
/* single characters join into one undo step; anything bigger is a step of its own */
const stepOf=e=>e.kind||(/^(insertText|insertCompositionText|deleteContentBackward|deleteContentForward)$/.test(e.inputType)&&(e.data||'').length<2?'type':'edit');
$('body').addEventListener('input',e=>{
  const t=e.target;if(t.matches('.cell')){const[r,c]=rc(t);segs[t.closest('.tbl').dataset.s].rows[r][c]=t.value;changed(stepOf(e));cmdShow(t);return}
  const x=segs[t.dataset.s];if(!x)return;x.v=t.value;
  if(x.code){paint(t.closest('.snip'));changed(stepOf(e));return}
  if(x.math){t.rows=Math.max(1,t.value.split('\n').length);mathBlock(t.closest('.mth'),x.v);changed(stepOf(e));return}
  const p=split(x.v);
  if(p.some(isBlock)){const i=+t.dataset.s,after=segs.length-i;rebuild([...segs.slice(0,i),...p,...segs.slice(i+1)]);at(Math.max(0,segs.length-after))} // pasted or finished fence
  else{changed(stepOf(e));cmdShow(t)}
});
const LASTL='notes-lang';
/* put a block where the cursor is; selected text moves into a code block */
function addBlock(block,drop){
  let t=act();const inb=t.closest('.snip,.tbl,.mth');if(inb){const k=segs.findIndex((x,i)=>i>+inb.dataset.s&&!isBlock(x));t=area(k);t.setSelectionRange(0,0)}
  const i=+t.dataset.s,a=t.selectionStart,b=t.selectionEnd,v=t.value;
  if(!drop&&block.code)block.v=v.slice(a,b).replace(/^\n|\n$/g,'');
  rebuild([...segs.slice(0,i),{v:v.slice(0,a).replace(/\n$/,'')},block,{v:v.slice(block.code?b:a).replace(/^\n/,'')},...segs.slice(i+1)]);
  return segs.indexOf(block);
}
function addCode(lang){const given=lang!=null,k=addBlock({code:true,lang:lang||'',v:''},given);at(k);if(!given)pickLang(k)}
function setLang(i,id){
  const x=segs[i],p=$('body').querySelector(`.snip[data-s="${i}"]`),b=p.querySelector('.lang'),o=codeOpt(x.lang);o.word=id;if(o.own){o.own=false;o.diff=false}x.lang=codeInfo(o);const g=langName(x.lang)||'Choose language';
  if(id)try{localStorage.setItem(LASTL,id)}catch{}
  b.firstChild.textContent=g;b.setAttribute('aria-label','Language: '+g);paint(p);changed();
}
function removeBlock(i){const n=notes.get(cur),id=cur,was=n.body,x=segs[i];rebuild(segs.filter((_,k)=>k!==i));at(Math.max(0,i-1));toast(x.img?'Image removed':x.chart?'Chart removed':x.dia?'Diagram removed':x.math?'Formula removed':x.table?'Table removed':'Code block removed',()=>{const y=notes.get(id);if(y){y.body=was;touch(y);draw()}});}

/* a list that filters as you type; used at the cursor and in the language picker */
const optHTML=(a,id,on)=>a.map((m,i)=>`<button type="button" role="option" tabindex="-1" id="${id}${i}" data-i="${i}" aria-selected="${i===on}">${m.i?svg(m.i):''}<span>${esc(m.t)}</span>${m.n?`<small class="note">${esc(m.n)}</small>`:''}</button>`).join('');
const langHits=q=>{const s=q.toLowerCase(),rank=l=>l.ids.includes(s)||l.name.toLowerCase()===s?0:l.name.toLowerCase().startsWith(s)||l.ids.some(x=>x.startsWith(s))?1:l.name.toLowerCase().includes(s)?2:9;return LANGS.map(l=>[rank(l),l]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]).map(x=>x[1])};

/* language picker: type a few letters and press Enter */
let lpI=0,lpS=0,lpHits=[];
function pickLang(i){
  const r=$('body').querySelector(`.snip[data-s="${i}"] .lang`).getBoundingClientRect();lpI=i;$('lpq').value='';lpDraw();place($('lp'),r.left,r.bottom+4);$('lpq').focus();
}
function lpDraw(){
  const q=$('lpq').value.trim(),now=langOf(segs[lpI].lang);let recent;try{recent=langOf(localStorage.getItem(LASTL))}catch{}
  const a=q?langHits(q):[...new Set([now||recent,...LANGS].filter(Boolean))];
  lpHits=a.map(l=>({t:l.name,n:l===now?'Current':!q&&l===recent?'Last used':'',id:l.ids[0]}));if(!q||'plain text'.startsWith(q.toLowerCase()))lpHits.push({t:'Plain text',id:'',n:'No colors'});
  lpS=0;$('lpl').innerHTML=optHTML(lpHits,'lpo',0)||'<p class="none">No language matches</p>';$('lpq').setAttribute('aria-activedescendant','lpo0');
}
const lpMark=()=>[...$('lpl').querySelectorAll('button')].forEach((b,i)=>{b.setAttribute('aria-selected',i===lpS);if(i===lpS){b.scrollIntoView({block:'nearest'});$('lpq').setAttribute('aria-activedescendant',b.id)}});
const lpClose=()=>{$('lp').hidden=true}, lpPick=k=>{const h=lpHits[k];if(!h)return;lpClose();setLang(lpI,h.id);at(lpI)};
$('lpq').oninput=lpDraw;
$('lpq').onkeydown=e=>{if(e.isComposing)return;e.stopPropagation();if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();lpS=(lpS+(e.key==='ArrowDown'?1:-1)+lpHits.length)%(lpHits.length||1);lpMark()}else if(e.key==='Enter'||e.key==='Tab'){e.preventDefault();lpPick(lpS)}else if(e.key==='Escape'){e.preventDefault();lpClose();at(lpI)}};
$('lpl').addEventListener('pointerdown',e=>{e.preventDefault();const b=e.target.closest('[data-i]');if(b)lpPick(+b.dataset.i)});

/* the / menu, and language suggestions after ``` */
const INSERTS=()=>[
  {t:'Code block',i:'snippet',k:'code snippet',go:()=>addCode()},{t:'Code from a repository…',i:'t-git-branch',k:'git link anchor source file function snippet repo',go:()=>linkCode()},{t:'Table',i:'table',k:'grid rows columns',go:()=>addTable()},{t:'Diagram',i:'dia',k:'mermaid flowchart sequence database state class graph timeline gantt',go:()=>addDia()},{t:'Formula',i:'fx',k:'math latex equation katex',go:()=>addMath()},{t:'Chart',i:'bars',k:'graph columns bars line area donut pie histogram scatter box correlation',go:()=>addChart()},{t:'Link to note',i:'nlink',k:'backlink mention reference page',go:()=>put(act().selectionStart,act().selectionEnd,'[[')},{t:'Image',i:'image',k:'picture photo upload',go:()=>$('files').click()},
  {t:'Deadline or event…',i:'flag',k:'due calendar reminder schedule time',go:()=>dueOpen()},{t:'Date…',i:'date',k:'calendar day',go:pickDate},{t:'Today',i:'date',k:'date',n:fmtDate(new Date()),go:()=>put(act().selectionStart,act().selectionEnd,fmtDate(new Date()))},
  {t:'Time now',i:'clock',k:'hour',n:nowTime(),go:()=>put(act().selectionStart,act().selectionEnd,nowTime())},
  {t:'Heading',i:'head',k:'title',go:()=>lines('## ')},{t:'Bulleted list',i:'list',k:'',go:()=>lines('- ')},{t:'Checklist',i:'check',k:'todo task',go:()=>lines('- [ ] ')},{t:'Quote',i:'quote',k:'',go:()=>lines('> ')},
  {t:'Divider',i:'rule',k:'line rule',go:()=>{const t=act(),v=t.value,a=t.selectionStart;put(a,a,(a&&v[a-1]!=='\n'?'\n':'')+'---\n')}}];
let cmd=[],cmdS=0,cmdFrom=0;
const cmdOff=()=>{$('cmd').hidden=true;cmd=[]};
function caretXY(t,p){
  if(t.caretRect)return t.caretRect(p);
  const d=document.createElement('div'),c=getComputedStyle(t),m=document.createElement('span'),r=t.getBoundingClientRect();
  for(const k of['font','letterSpacing','lineHeight','tabSize','fontOpticalSizing'])d.style[k]=c[k];
  Object.assign(d.style,{position:'fixed',visibility:'hidden',left:r.left+'px',top:r.top+'px',width:r.width+'px',whiteSpace:'pre-wrap',overflowWrap:'break-word'});
  d.textContent=t.value.slice(0,p);m.textContent='\u200b';d.append(m);document.body.append(d);const q=m.getBoundingClientRect();d.remove();return q;
}
function cmdShow(t){
  const p=t.selectionStart;if(p!==t.selectionEnd||t.readOnly)return cmdOff();
  const line=t.value.slice(t.value.lastIndexOf('\n',p-1)+1,p);let m;
  if((m=line.match(/\[\[([^\[\]]{0,60})$/))&&(line.slice(0,m.index).split('`').length%2)){
    const q=m[1].toLowerCase().trim(),a=[...notes.values()].filter(n=>n.id!==cur&&!n.trashed&&!isEmpty(n)&&linkTo(linkText(n))===n&&name(n).toLowerCase().includes(q)).sort((x,y)=>name(y).toLowerCase().startsWith(q)-name(x).toLowerCase().startsWith(q)||y.updated-x.updated).slice(0,8),tail=t.value.startsWith(']]',p)?2:0;
    cmd=a.map(n=>({t:name(n),i:'note',n:n.tags[0]||'',tail,text:`[[${linkText(n)}]]`}));const w=m[1].replace(/[|#]/g,' ').trim();if(w&&!linkTo(w))cmd.push({t:w,i:'plus',n:'New note',tail,text:`[[${w}]]`});cmdFrom=p-m[0].length}
  else if(t.matches('.cell'))return cmdOff();
  else if(m=line.match(/^```([\w+#-]*)$/)){cmd=(m[1]?langHits(m[1]):LANGS).map(l=>({t:l.name,i:'snippet',go:()=>addCode(l.ids[0])}));cmdFrom=p-m[0].length}
  else if(m=line.match(/(?:^|\s)\/([\w+#-]{0,20})$/)){
    const q=m[1].toLowerCase(),all=INSERTS(),st=all.filter(x=>x.t.toLowerCase().startsWith(q)),more=all.filter(x=>!st.includes(x)&&q&&(' '+x.t+' '+x.k).toLowerCase().includes(' '+q)),ls=q?langHits(q).map(l=>({t:l.name,i:'snippet',n:'Code block',go:()=>addCode(l.ids[0]),ex:l.ids.includes(q)})):[];
    cmd=[...ls.filter(x=>x.ex),...st,...more,...ls.filter(x=>!x.ex)];cmdFrom=p-m[1].length-1}
  else return cmdOff();
  if(!cmd.length)return cmdOff();
  cmdS=0;$('cmd').innerHTML=optHTML(cmd,'cmd',0);$('cmd').scrollTop=0;
  const r=caretXY(t,cmdFrom);$('cmd').hidden=false;const h=$('cmd').offsetHeight;place($('cmd'),r.left,r.bottom+h+12>innerHeight&&r.top-h-6>0?r.top-h-6:r.bottom+6);
}
function cmdRun(k){const c=cmd[k],t=act();if(!c)return;const from=cmdFrom;cmdOff();if(c.text){put(from,t.selectionStart+c.tail,c.text);cmdOff();return}put(from,t.selectionStart,'');cmdOff();c.go()}
function cmdKey(e){
  if($('cmd').hidden)return false;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){cmdS=(cmdS+(e.key==='ArrowDown'?1:-1)+cmd.length)%cmd.length;[...$('cmd').children].forEach((b,i)=>{b.setAttribute('aria-selected',i===cmdS);if(i===cmdS)b.scrollIntoView({block:'nearest'})})}
  else if(e.key==='Enter'||e.key==='Tab')cmdRun(cmdS);else if(e.key==='Escape')cmdOff();else return false;
  e.preventDefault();e.stopPropagation();return true;
}
$('cmd').addEventListener('pointerdown',e=>{e.preventDefault();const b=e.target.closest('[data-i]');if(b)cmdRun(+b.dataset.i)});
$('body').addEventListener('focusout',()=>cmdOff());
addEventListener('pointerdown',e=>{for(const id of['lp','cal','duep'])if(!$(id).hidden&&!$(id).contains(e.target)&&!$('menu').contains(e.target))$(id).hidden=true},true);
$('scroll').addEventListener('scroll',()=>{cmdOff();lpClose();$('cal').hidden=true;if(!$('duep').hidden)dueAt()});addEventListener('resize',()=>{cmdOff();lpClose();$('cal').hidden=true});

for(const[id,go]of[['lpl',k=>{lpS=k}],['cmd',k=>{cmdS=k}],['sug',k=>pick(k)]]){
  $(id).addEventListener('mousedown',e=>e.preventDefault());
  $(id).addEventListener('pointermove',e=>{const b=e.target.closest('[data-i]');if(!b||b.getAttribute('aria-selected')==='true')return;[...$(id).querySelectorAll('[data-i]')].forEach(x=>x.setAttribute('aria-selected',x===b));go(+b.dataset.i)});
}
$('lpl').addEventListener('focus',()=>$('lpq').focus());

/* pasted code without a language gets a best guess; it can be changed at the top of the block */
const GUESS=[['html',/^\s*<(!doctype|html|head|body|div|svg|\w+[ >])/i],['objc',/@(interface|implementation|protocol)\b|#import\s*[<"]/],['cs',/\busing System|\bnamespace \w+|Console\.Write/],['java',/public static void main|System\.out\.|^import java/m],['cpp',/#include\s*<(iostream|vector|string|memory|map|algorithm)>|\bstd::(?!io|collections|fmt)|template\s*<|\bcout\s*<</],['c',/#include\s*[<"]|\bint main\s*\(|\bprintf\s*\(/],['zig',/@import\("|\[\]const u8|\bpub fn .*!?\w+ \{|\btry std\./],['rust',/\blet mut\b|\bfn \w+.*(->|\{)|println!|\bimpl\b|\buse std::/],['swift',/\bimport (Foundation|SwiftUI|UIKit)|\bguard let\b|\bfunc \w+\(.*\)\s*->/],['go',/^package \w+|\bfunc (\(|\w+\().*\{|\bfmt\.\w+\(/m],['py',/^\s*(def|class) .*:\s*$|^from \w+ import|^import \w+\s*$|^\s*elif /m],['asm',/^\s*(mov|push|pop|lea|syscall|jmp|int 0x|section \.)/mi],['css',/^[.#@:]?[\w-][^{};\n]*\{\s*[\w-]+\s*:[^{}]*\}/m],['ts',/\binterface \w+\s*\{|:\s*(string|number|boolean)\b|^\s*type \w+\s*=/m],['js',/\b(const|let|var) \w+\s*=|=>|\bfunction\b|console\.log/]];
const guess=v=>GUESS.find(([,r])=>r.test(v))?.[0]||'';

/* ---------- tables ---------- */
const rc=t=>t.dataset.c.split(',').map(Number);
const cellsUp=p=>p.querySelectorAll('.cell').forEach(t=>{const x=segs[t.closest('.tbl').dataset.s],[r,c]=rc(t);rich(t,true);t.value=x.rows[r][c];t.readOnly=locked;t.spellcheck=conf.spell});
const tblHTML=(x,i)=>`<div class="tbl" data-s="${i}"><div class="sh"><span>Table</span>${locked?'':`<button type="button" data-t="row">Add row</button><button type="button" data-t="col">Add column</button><button type="button" class="icon" data-t="more" aria-haspopup="menu" aria-label="Table options" data-tip="Table options">${svg('more')}</button><button type="button" class="icon red" data-t="del" aria-label="Remove table" data-tip="Remove table">${svg('trash')}</button>`}</div><div class="ts"><table style="min-width:${x.w.length*96}px;--mw:${Math.round(Math.min(x.w.length*170,9000/Math.min(...x.w)))}px"><colgroup>${x.w.map(w=>`<col style="width:${w}%">`).join('')}</colgroup>${x.rows.map((r,a)=>`<tr>${r.map((c,b)=>{const g=a?'td':'th';return`<${g}><div class="cell" role="textbox" aria-multiline="true" data-c="${a},${b}" style="text-align:${x.al[b]}" aria-label="${a?'Row '+a:'Heading'}, column ${b+1}"></div>${a||locked?'':`<button type="button" class="cm" data-k="${b}" tabindex="-1" aria-haspopup="menu" aria-label="Column ${b+1} options" data-tip="Sort and format">${svg('down')}</button>`}${!a&&b<r.length-1&&!locked?`<div class="cw" data-k="${b}" role="separator" tabindex="0" aria-orientation="vertical" aria-label="Resize column ${b+1}" aria-valuenow="${Math.round(x.w[b])}" aria-valuemin="5" aria-valuemax="95"></div>`:''}</${g}>`}).join('')}</tr>`).join('')}${foot(x,!locked)}</table></div></div>`;
function cellAt(i,r,c,p){const t=$('body').querySelector(`.tbl[data-s="${i}"] [data-c="${r},${c}"]`);if(!t)return;t.focus();const q=p??t.value.length;t.setSelectionRange(q,q)}
function redraw(i,r,c){const p=$('body').querySelector(`.tbl[data-s="${i}"]`),left=p.querySelector('.ts').scrollLeft;p.outerHTML=tblHTML(segs[i],i);const q=$('body').querySelector(`.tbl[data-s="${i}"]`);cellsUp(q);q.querySelector('.ts').scrollLeft=left;changed();grow();cellAt(i,r,c)}
function addTable(rows){rows=rows||[['','',''],['','',''],['','','']];const n=rows[0].length,k=addBlock({table:true,rows,w:rows[0].map(()=>100/n),al:rows[0].map(()=>'left')});cellAt(k,0,0)}
const undoable=(msg,go)=>{const id=cur,was=notes.get(cur).body;go();toast(msg,()=>{const y=notes.get(id);if(y){y.body=was;touch(y);draw()}})};
const addRow=(i,at,c=0)=>{const x=segs[i];x.rows.splice(at,0,x.w.map(()=>''));redraw(i,at,c)};
function addCol(i,at,r=0){const x=segs[i],n=x.w.length;shiftCharts(i,at,1);x.tot?.splice(at,0,'');x.rows.forEach(a=>a.splice(at,0,''));x.w=x.w.map(v=>v*n/(n+1));x.w.splice(at,0,100/(n+1));x.al.splice(at,0,'left');redraw(i,r,at)}
function tableMenu(i,b){
  const x=segs[i],on=last?.isConnected&&last.matches('.cell')&&last.closest('.tbl').dataset.s==i?last:null,[r,c]=on?rc(on):[x.rows.length-1,x.w.length-1],q=b.getBoundingClientRect();
  menu([...sortItems(i,c),{t:'Number format…',i:'hash',go:()=>numMenu(i,c,q.right,q.bottom+4,b)},{t:'Make a chart',i:'bars',go:()=>chartUnder(i)},totItem(i,x),null,{t:'Insert row above',i:'row',go:()=>addRow(i,Math.max(1,r),c)},{t:'Insert row below',i:'row',go:()=>addRow(i,r+1,c)},{t:'Insert column left',i:'colm',go:()=>addCol(i,c,r)},{t:'Insert column right',i:'colm',go:()=>addCol(i,c+1,r)},null,
    ...['left','center','right'].map(a=>({t:'Align '+a,on:x.al[c]===a,go:()=>{x.al[c]=a;redraw(i,r,c)}})),{t:'Equal column widths',i:'table',go:()=>{x.w=x.w.map(()=>100/x.w.length);redraw(i,r,c)}},null,
    ...(r>0?[{t:'Delete row',i:'trash',red:true,go:()=>undoable('Row deleted',()=>{x.rows.splice(r,1);redraw(i,Math.min(r,x.rows.length-1),c)})}]:[]),
    ...(x.w.length>1?[{t:'Delete column',i:'trash',red:true,go:()=>delCol(i,c,r)}]:[])],q.right,q.bottom+4,true,on||b);
}
$('body').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;const i=+b.closest('.tbl').dataset.s,x=segs[i];({row:()=>addRow(i,x.rows.length),col:()=>addCol(i,x.w.length),more:()=>tableMenu(i,b),del:()=>removeBlock(i)})[b.dataset.t]()});
function cellKey(e,t){
  const i=+t.closest('.tbl').dataset.s,x=segs[i],[r,c]=rc(t),n=x.w.length,m=x.rows.length,a=t.selectionStart,one=a===t.selectionEnd,v=t.value,stop=()=>{e.preventDefault();return true};
  if(e.isComposing||t.readOnly||e.altKey)return true;
  if(e.ctrlKey||e.metaKey){if(e.key==='Enter'){at(i+1,0);return stop()}return false}
  if(e.key==='Tab'){const k=r*n+c+(e.shiftKey?-1:1);k<0?at(i-1):k>=m*n?addRow(i,m):cellAt(i,Math.floor(k/n),k%n);return stop()}
  if(e.key==='Enter'&&!e.shiftKey){ // down a row; a new one at the end; an empty last row closes the table
    if(r<m-1)cellAt(i,r+1,c);else if(r>1&&x.rows[r].every(y=>!y)){x.rows.pop();redraw(i,r-1,c);at(i+1,0)}else addRow(i,m,c);return stop()}
  if(e.shiftKey||!one)return true;
  if(e.key==='ArrowUp'&&!v.slice(0,a).includes('\n')){r?cellAt(i,r-1,c):at(i-1);return stop()}
  if(e.key==='ArrowDown'&&!v.slice(a).includes('\n')){r<m-1?cellAt(i,r+1,c):at(i+1,0);return stop()}
  if(e.key==='ArrowLeft'&&!a&&r+c){c?cellAt(i,r,c-1):cellAt(i,r-1,n-1);return stop()}
  if(e.key==='ArrowRight'&&a===v.length&&r*n+c<m*n-1){c<n-1?cellAt(i,r,c+1,0):cellAt(i,r+1,0,0);return stop()}
  return true;
}
/* drag the line between two headings to resize; double-click for equal widths */
let colPull=null;
function setCol(p,k,w){const x=segs[p.dataset.s],sum=x.w[k]+x.w[k+1],v=Math.max(5,Math.min(sum-5,w));if(sum<10)return;x.w[k]=v;x.w[k+1]=sum-v;const c=p.querySelectorAll('col');c[k].style.width=v+'%';c[k+1].style.width=sum-v+'%';p.querySelector(`.cw[data-k="${k}"]`).setAttribute('aria-valuenow',Math.round(v))}
$('body').addEventListener('pointerdown',e=>{const g=e.target.closest('.cw');if(!g||e.button)return;e.preventDefault();const p=g.closest('.tbl'),k=+g.dataset.k;colPull={g,p,k,x:e.clientX,w:segs[p.dataset.s].w[k],full:p.querySelector('table').offsetWidth};g.setPointerCapture(e.pointerId);g.classList.add('drag');document.body.classList.add('sizing')});
$('body').addEventListener('pointermove',e=>{if(colPull){setCol(colPull.p,colPull.k,colPull.w+(e.clientX-colPull.x)/colPull.full*100);grow()}});
for(const ev of['pointerup','pointercancel'])$('body').addEventListener(ev,()=>{if(!colPull)return;colPull.g.classList.remove('drag');document.body.classList.remove('sizing');colPull=null;changed()});
$('body').addEventListener('dblclick',e=>{const g=e.target.closest('.cw');if(!g)return;const i=+g.closest('.tbl').dataset.s,x=segs[i];x.w=x.w.map(()=>100/x.w.length);redraw(i,0,+g.dataset.k)});
$('body').addEventListener('keydown',e=>{const g=e.target.closest('.cw'),k={ArrowLeft:-2,ArrowRight:2}[e.key];if(!g||!k)return;e.preventDefault();const p=g.closest('.tbl');setCol(p,+g.dataset.k,segs[p.dataset.s].w[+g.dataset.k]+k);changed();grow()});
/* cells copied from a spreadsheet arrive as tab-separated lines */
const sheet=v=>{const L=v.replace(/\r/g,'').replace(/\n+$/,'').split('\n').map(l=>l.split('\t'));return L[0].length>1&&L.every(r=>r.length===L[0].length)&&!L.some(r=>!r[0]&&r.length===2&&L.length===1)?L:null};
$('body').addEventListener('paste',e=>{
  const t=e.target,v=e.clipboardData?.getData('text/plain')||'',g=v.includes('\t')&&!locked?sheet(v):null;if(!g)return;
  if(t.matches('.cell')){e.preventDefault();const i=+t.closest('.tbl').dataset.s,[r,c]=rc(t);if(Math.max(segs[i].rows.length,r+g.length)*Math.max(segs[i].w.length,c+g[0].length)>MAXCELLS){toast('That is too much for one table. Paste it outside the table to keep it as text');return}undoable('Cells pasted',()=>{const x=segs[i];while(x.w.length<c+g[0].length){const n=x.w.length;x.rows.forEach(a=>a.push(''));x.w=x.w.map(y=>y*n/(n+1));x.w.push(100/(n+1));x.al.push('left');x.tot?.push('')}while(x.rows.length<r+g.length)x.rows.push(x.w.map(()=>''));g.forEach((a,j)=>a.forEach((y,k)=>{x.rows[r+j][c+k]=y}));redraw(i,r,c)})}
  else if(t.matches('.txt')&&g.length>1&&!g.some(r=>!r[0].trim()&&g[0][0]===r[0])){if(g.length*g[0].length>MAXCELLS){toast('Too large for a table, so it was pasted as text');return}e.preventDefault();addTable(g)}
});

/* ---------- dates ---------- */
const pad=n=>String(n).padStart(2,'0'), MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DF={long:d=>`${MON[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`,dmy:d=>`${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`,iso:d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const fmtDate=d=>DF[conf.date](d), nowTime=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
function readDate(x){let m;const d=(m=x.match(/^([A-Z][a-z]{2}) (\d+), (\d+)$/))?new Date(+m[3],MON.indexOf(m[1]),+m[2]):(m=x.match(/^(\d+)\/(\d+)\/(\d+)$/))?new Date(+m[3],m[2]-1,+m[1]):(m=x.match(/^(\d+)-(\d+)-(\d+)$/))?new Date(+m[1],m[2]-1,+m[3]):null;return d&&!isNaN(d)?d:null}
let calD=null,calA=0,calB=0;
function pickDate(){ // with the cursor on a date already in the text, this changes that date
  const t=act();let a=t.selectionStart,b=t.selectionEnd,d=new Date();
  for(const m of t.value.matchAll(/\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}, \d{4}\b|\b\d{2}\/\d{2}\/\d{4}\b|\b\d{4}-\d{2}-\d{2}\b/g))if(m.index<=a&&m.index+m[0].length>=b){const x=readDate(m[0]);if(x){d=x;a=m.index;b=a+m[0].length}break}
  calA=a;calB=b;calD=new Date(d.getFullYear(),d.getMonth(),d.getDate());calDraw();const r=caretXY(t,a);$('cal').hidden=false;const h=$('cal').offsetHeight;place($('cal'),r.left,r.bottom+h+12>innerHeight&&r.top-h-6>0?r.top-h-6:r.bottom+6);calFocus();
}
const calFocus=()=>$('cal').querySelector('[aria-selected=true]')?.focus({preventScroll:true});
const dowNames=()=>{const a=['Su','Mo','Tu','We','Th','Fr','Sa'];return[...a.slice(conf.week),...a.slice(0,conf.week)]};
const monthStart=(y,m)=>new Date(y,m,1-(new Date(y,m,1).getDay()-conf.week+7)%7);
const monthDays=(y,m)=>{const a=monthStart(y,m),n=Math.ceil(((new Date(y,m,1).getDay()-conf.week+7)%7+new Date(y,m+1,0).getDate())/7)*7;return Array.from({length:n},(_,i)=>new Date(a.getFullYear(),a.getMonth(),a.getDate()+i))};
const pickGrid=(d,on)=>{const y=d.getFullYear(),m=d.getMonth(),now=DF.iso(new Date());return`<div class="top"><b>${d.toLocaleDateString('en',{month:'long',year:'numeric'})}</b><button type="button" data-m="-1" aria-label="Previous month">${svg('left')}</button><button type="button" data-m="1" aria-label="Next month">${svg('right')}</button></div><div class="grid">${dowNames().map(x=>`<small>${x}</small>`).join('')}${monthDays(y,m).map(x=>{const k=DF.iso(x);return`<button type="button" data-d="${k}" tabindex="${k===on?0:-1}" aria-selected="${k===on}" aria-label="${DF.long(x)}" class="${x.getMonth()!==m?'off ':''}${k===now?'now':''}">${x.getDate()}</button>`}).join('')}</div>`};
function calDraw(){$('cal').innerHTML=pickGrid(calD,DF.iso(calD))}
const calMonth=k=>{const y=calD.getFullYear(),m=calD.getMonth()+k;calD=new Date(y,m,Math.min(calD.getDate(),new Date(y,m+1,0).getDate()));calDraw()};
$('cal').onclick=e=>{const m=e.target.closest('[data-m]'),d=e.target.closest('[data-d]');if(m){calMonth(+m.dataset.m);$('cal').querySelector(`[data-m="${m.dataset.m}"]`).focus()}else if(d){$('cal').hidden=true;put(calA,calB,fmtDate(readDate(d.dataset.d)))}};
$('cal').onkeydown=e=>{
  e.stopPropagation();if(e.key==='Escape'){e.preventDefault();$('cal').hidden=true;const t=act();t.focus();t.setSelectionRange(calB,calB);return}
  if(!e.target.dataset.d)return;const k={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];
  if(k){e.preventDefault();calD=new Date(calD.getFullYear(),calD.getMonth(),calD.getDate()+k);calDraw();calFocus()}
  else if(e.key==='PageUp'||e.key==='PageDown'){e.preventDefault();calMonth(e.key==='PageUp'?-1:1);calFocus()}
};

/* ---------- images: files live in the page's file storage, the note keeps the id and width ---------- */
let assets=null;
const picHTML=(x,i)=>`<div class="pic${x.id?'':' busy'}" data-s="${i}" tabindex="0" role="group" aria-label="Image: ${esc(x.alt||'no name')}" style="width:${x.w}%"><img src="${esc(x.id?'/_blob/'+x.id:x.tmp)}" alt="${esc(x.alt)}" draggable="false">${locked||!x.id?'':`<div class="tools"><button type="button" data-w="25">Small</button><button type="button" data-w="50">Medium</button><button type="button" data-w="100">Full</button><output>${x.w}%</output><button type="button" class="icon red" data-delpic aria-label="Remove image">${svg('trash')}</button></div><div class="grab" role="slider" tabindex="0" aria-label="Image width" aria-valuemin="10" aria-valuemax="100" aria-valuenow="${x.w}"></div>`}</div>`;
function sizePic(p,w,done){const x=segs[p.dataset.s];x.w=pct(w);p.style.width=x.w+'%';p.querySelector('output').textContent=x.w+'%';p.querySelector('.grab').setAttribute('aria-valuenow',x.w);if(done)changed()}
async function shrink(file){ // large photos are scaled to 2400 px so storage lasts
  let bmp;try{bmp=await createImageBitmap(file)}catch{return{file,w:0}}
  const big=Math.max(bmp.width,bmp.height),w=bmp.width;if(file.size<2e6||big<=2400&&file.size<8e6||/gif|svg/.test(file.type))return{file,w};
  const k=Math.min(1,2400/big),c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
  const b=await new Promise(r=>c.toBlob(r,'image/webp',.9));return{file:b&&/webp/.test(b.type)&&b.size<file.size?b:file,w};
}
async function addImages(list){
  const all=[...list],pics=all.filter(f=>/^image\/(png|jpeg|gif|webp|svg\+xml)$/.test(f.type));
  if(!pics.length){if(all.length)toast('Use a PNG, JPEG, GIF, WebP or SVG image');return}
  if(!assets){toast('Images can’t be uploaded here. Open the page while signed in, then try again.');return}
  if(!cur||notes.get(cur).trashed)return;if(mode==='read')setMode('write');
  for(const f of pics){
    const id=cur,{file,w}=await shrink(f);if(cur!==id)break;
    const x={img:true,id:'',alt:f.name.replace(/\.[^.]*$/,'').replace(/[\[\]|()\n]/g,' ').trim()||'Image',w:w?pct(w/$('body').clientWidth*100):100,tmp:URL.createObjectURL(file)};
    const k=addBlock(x);at(k+1,0);
    try{
      const r=await assets.upload(file);x.id=r.id;
      if(cur===id&&segs.includes(x)){n_redraw(x);changed()}
      else{const n=notes.get(id);if(n){n.body+=(n.body?'\n':'')+join([x]);touch(n);if(cur===id)editor()}}
    }catch(e){
      if(cur===id&&segs.includes(x)){const i=segs.indexOf(x);rebuild(segs.filter(y=>y!==x));at(Math.max(0,i-1))}
      toast({too_large:'That image is too large. The limit is 32 MB.',quota_or_state:'Image storage is full. Remove some images and try again.',unsupported_type:e.message}[e?.code]||'Couldn’t upload the image. Try again.');
    }finally{setTimeout(()=>URL.revokeObjectURL(x.tmp),3000)}
  }
}
function n_redraw(x){const i=segs.indexOf(x),p=$('body').querySelector(`.pic[data-s="${i}"]`);if(p)p.outerHTML=picHTML(x,i)}
const imageIds=b=>[...b.matchAll(/\(asset:([\w-]+)\)/g)].map(m=>m[1]);
async function freeImages(ids){if(!assets)return;for(const id of new Set(ids))if(![...notes.values()].some(n=>n.body.includes('asset:'+id)))try{await assets.delete(id)}catch{}}
$('files').onchange=e=>{const l=[...e.target.files];e.target.value='';addImages(l)};
$('body').addEventListener('paste',e=>{
  const f=[...(e.clipboardData?.files||[])].filter(x=>x.type.startsWith('image/'));if(f.length&&!locked){e.preventDefault();addImages(f);return}
  const x=segs[e.target.dataset?.s];if(x?.code&&!x.lang)setTimeout(()=>{const i=segs.indexOf(x);if(i>=0&&!x.lang){const g=guess(x.v);if(g)setLang(i,g)}});
});
const hasFiles=e=>[...(e.dataTransfer?.types||[])].includes('Files');
$('scroll').addEventListener('dragover',e=>{if(!hasFiles(e))return;e.preventDefault();$('scroll').classList.add('over')});
$('scroll').addEventListener('dragleave',e=>{if(!$('scroll').contains(e.relatedTarget))$('scroll').classList.remove('over')});
$('scroll').addEventListener('drop',e=>{if(!hasFiles(e))return;e.preventDefault();$('scroll').classList.remove('over');const t=e.target.closest?.('.txt');if(t){t.focus();t.setSelectionRange(t.value.length,t.value.length)}addImages(e.dataTransfer.files)});
for(const ev of['dragover','drop'])addEventListener(ev,e=>{if(hasFiles(e))e.preventDefault()});
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.closest('.pic')?.classList.add('gone')},true);
let pull=null;
$('body').addEventListener('pointerdown',e=>{const g=e.target.closest('.grab');if(!g||e.button)return;e.preventDefault();const p=g.closest('.pic');pull={p,x:e.clientX,w:p.offsetWidth,full:$('body').clientWidth};g.setPointerCapture(e.pointerId);g.focus({preventScroll:true});p.classList.add('sizing');document.body.classList.add('imgsize')});
$('body').addEventListener('pointermove',e=>{if(pull)sizePic(pull.p,(pull.w+e.clientX-pull.x)/pull.full*100)});
for(const ev of['pointerup','pointercancel'])$('body').addEventListener(ev,()=>{if(!pull)return;pull.p.classList.remove('sizing');document.body.classList.remove('imgsize');pull=null;changed()});
$('body').addEventListener('click',e=>{const p=e.target.closest('.pic');if(!p||locked)return;const w=e.target.closest('[data-w]');if(w)sizePic(p,w.dataset.w,true);else if(e.target.closest('[data-delpic]'))removeBlock(+p.dataset.s);else if(!e.target.closest('.grab'))p.focus()});
function picKey(e,p){
  const i=+p.dataset.s,k={ArrowLeft:-5,ArrowRight:5}[e.key];if(e.target.closest('.tools,.sh'))return;
  if(k&&segs[i].id&&!locked)sizePic(p,segs[i].w+k,true);else if(e.key==='ArrowUp')at(i-1);else if(e.key==='ArrowDown'||e.key==='Enter')at(i+1,0);
  else if((e.key==='Backspace'||e.key==='Delete')&&!locked)removeBlock(i);else return;
  e.preventDefault();e.stopPropagation();
}
$('body').addEventListener('click',e=>{const p=e.target.closest('.snip');if(!p)return;if(e.target.closest('[data-lang]'))pickLang(+p.dataset.s);else if(e.target.closest('[data-codeset]'))codeOpen(+p.dataset.s);else if(e.target.closest('[data-delcode]'))removeBlock(+p.dataset.s);else if(e.target.closest('.cs')&&!e.target.matches('textarea'))area(p.dataset.s).focus()});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copycode]');if(!b)return;const p=b.closest('.snip'),x=p.querySelector('textarea');try{await navigator.clipboard.writeText(x?x.value:p.querySelector('code').textContent.replace(/\n$/,''));toast('Code copied')}catch{toast('Couldn’t copy. Try again.')}});
/* keys that differ inside code, or move between blocks; true when handled */
function segKey(e,t){
  const i=+t.dataset.s,x=segs[i],a=t.selectionStart,b=t.selectionEnd,v=t.value,mod=e.metaKey||e.ctrlKey,ls=v.lastIndexOf('\n',a-1)+1,one=a===b;
  const stop=()=>{e.preventDefault();return true};
  if(t.readOnly&&(locked||!/^Arrow/.test(e.key)&&!(e.key==='Enter'&&mod)))return true;
  if(!mod&&!e.shiftKey&&!e.altKey&&one){
    if(e.key==='ArrowUp'&&i>0&&(x.code||x.math?ls===0:caretXY(t,a).top-caretXY(t,visStart(t)).top<8)){at(i-1);return stop()}
    if(e.key==='ArrowDown'&&i<segs.length-1&&(x.code||x.math?v.indexOf('\n',a)<0:caretXY(t,visEnd(t)).top-caretXY(t,a).top<8)){at(i+1,0);return stop()}
  }
  if(!x.code&&!x.math){
    if(e.key==='Enter'&&!e.shiftKey&&one&&(a===v.length||v[a]==='\n')&&v.slice(ls,a).trim()==='$$'){t.setSelectionRange(ls,a);put(ls,a,'');addMath();return stop()}
    const m=e.key==='Enter'&&!e.shiftKey&&one&&(a===v.length||v[a]==='\n')&&v.slice(ls,a).match(/^```\s*([^`]*?)\s*$/);
    if(m){t.setSelectionRange(ls,a);addCode(m[1]);return stop()}
    const pl=lineKind(v.slice(ls,(v+'\n').indexOf('\n',ls))).p.length; // length of a heading, list or quote mark at the start of this line
    if(!mod&&!e.altKey&&one&&pl&&a<=ls+pl){
      if(e.key==='Backspace'&&!e.shiftKey){const ind=v.slice(ls).match(/^ {1,2}/);put(ls,ind?ls+ind[0].length:ls+pl,'');if(ind){const q=ls+pl-ind[0].length;t.setSelectionRange(q,q)}return stop()}
      if(e.key==='ArrowLeft'&&!e.shiftKey){if(ls){t.setSelectionRange(ls-1,ls-1)}else if(i>0)at(i-1);return stop()}
    }
    if(mod&&!e.shiftKey&&e.key.toLowerCase()==='a'){t.setSelectionRange(0,v.length);return stop()}
    if(e.key==='Tab'&&!mod&&!e.altKey&&/^\s*([-*]|\d+\.)\s/.test(v.slice(ls))){
      let z=v.indexOf('\n',b);if(z<0)z=v.length;const old=v.slice(ls,z),L=old.split('\n').map(l=>e.shiftKey?l.replace(/^ {1,2}/,''):'  '+l),r=L.join('\n'),d1=L[0].length-old.split('\n')[0].length;
      if(r!==old){put(ls,z,r);t.setSelectionRange(Math.max(ls,a+d1),Math.max(ls,b+r.length-old.length))}return stop();
    }
    if(e.key==='Backspace'&&one&&a===0&&i>0){at(i-1);return stop()}
    return false;
  }
  if(mod&&e.key==='Enter'){at(i+1,0);return stop()}
  if(e.key==='Backspace'&&!v){removeBlock(i);return stop()}
  const tab=/^(go|asm)$/.test(langOf(x.lang)?.ids[0])?'\t':/^(js|ts|html|css)$/.test(langOf(x.lang)?.ids[0])?'  ':'    ';
  if(e.key==='Tab'&&!mod&&!e.altKey){
    if(one&&!e.shiftKey)put(a,b,tab);
    else{let z=v.indexOf('\n',b>a&&v[b-1]==='\n'?b-1:b);if(z<0)z=v.length;const L=v.slice(ls,z).split('\n').map(l=>e.shiftKey?l.replace(/^(\t| {1,4})/,m=>m.length>tab.length&&m[0]===' '?m.slice(tab.length):''):tab+l),r=L.join('\n');
      if(r!==v.slice(ls,z)){put(ls,z,r);if(one){const p=Math.max(ls,a-(z-ls-r.length));t.setSelectionRange(p,p)}else t.setSelectionRange(ls,ls+r.length)}}
    return stop();
  }
  if(x.math)return e.key!=='Tab'&&!mod;
  if(e.key==='Enter'&&!mod&&!e.shiftKey){
    const ind=v.slice(ls,a).match(/^[ \t]*/)[0],open=/[{(\[:]$/.test(v.slice(ls,a).trimEnd()),shut=/^[})\]]/.test(v.slice(b));
    put(a,b,'\n'+ind+(open?tab:'')+(open&&shut?'\n'+ind:''));if(open&&shut){const p=a+1+ind.length+tab.length;t.setSelectionRange(p,p)}
    return stop();
  }
  return!(mod&&/^[eks]$/i.test(e.key));
}

/* ---------- live formatting: a text box that holds plain Markdown and shows it styled ----------
   The marks stay in the page but are hidden until the cursor touches them. Every edit goes through edit(), so the
   text is always the source and the styled lines are redrawn from it. It answers to value, selectionStart and
   setSelectionRange like a textarea, so the rest of the editor treats both the same way. */
const KIND=l=>lineKind(l), LINE=l=>lineHTML(l);
function lineKind(l){ // p: the mark at the start of the line, k: classes
  let m;
  if(m=l.match(/^(#{1,3})\s+/))return{p:m[0],k:'h'+m[1].length,hid:true};
  if(m=l.match(/^(\s*)(?:[-*]|\d+\.)\s+\[([ xX])\]\s/))return{p:m[0],k:'li tk'+(m[2]===' '?'':' ok'),d:m[1]};
  if(m=l.match(/^(\s*)[-*]\s+/))return{p:m[0],k:'li ul',d:m[1]};
  if(m=l.match(/^(\s*)\d+\.\s+/))return{p:m[0],k:'li ol',d:m[1]};
  if(m=l.match(/^>\s?/))return{p:m[0],k:'q',hid:true};
  return{p:'',k:/^\s*(-{3,}|\*{3,})\s*$/.test(l)?'hr':''};
}
/* bold and italics can hold each other, in either order: ***both***, **bold with *italics***, *italics with **bold***.
   Underscores only count next to asterisks, as in **_both_**, so names like __init__ and file_name stay as typed. */
const MATH=/(?<![\w$])\$(?=\S)[^$\n]*[^\s$]\$(?!\d)/, HID=new RegExp('`[^`]+`|'+MATH.source,'g');
const TOK0='(`[^`]+`)|(\\[[^\\]]+\\]\\(https?:\\/\\/[^\\s)]+\\))|(\\*{3}(?=[^*\\s])[^*]+\\*{3}|(?<!\\w)___(?=[^_\\s])[^_]+___(?!\\w))|(\\*\\*(?=[^*]|\\*[^*\\s])[^*]*(?:\\*[^*\\s][^*]*\\*[^*]*)*\\*\\*|(?<!\\w)__\\*[^*\\s][^*]*\\*__(?!\\w))|(~~[^~]+~~)|(\\*(?:[^*\\s][^*]*|\\*\\*[^*]+\\*\\*[^*]*)(?:\\*\\*[^*]+\\*\\*[^*]*)*\\*|(?<!\\w)_\\*\\*[^*]+\\*\\*_(?!\\w)@)|((?<!\\S)https?:\\/\\/[^\\s<]+)|(\\[\\[[^\\[\\]\\n]+\\]\\])|('+MATH.source+')';
const TOKS={'':new RegExp(TOK0.replace('@','')),b:new RegExp(TOK0.replace('@','|(?<!\\w)_(?=[^_\\s])[^_]+_(?!\\w)')),i:new RegExp(TOK0.replace('@','').replace('\\*__(?!\\w))','\\*__(?!\\w)|(?<!\\w)__(?=[^_\\s])[^_]+__(?!\\w))'))};
/* the first piece of formatting in t; marks inside code and formulas don't count. in1: what t itself sits in, b or i */
const token=(t,in1)=>{const m=t.replace(HID,x=>x.replace(/[*_~[\]]/g,'\0')).match(TOKS[in1]);if(!m)return null;const k=m.findIndex((x,i)=>i&&x!=null);return{k:['','code','link','both','bold','cut','ital','url','note','math'][k],x:t.slice(m.index,m.index+m[0].length),i:m.index}};
/* one paragraph can be a whole book: it is drawn in parts, so only the parts on screen cost anything */
const LONG=6000, parts=t=>{const a=[];while(t.length>LONG){let k=t.lastIndexOf(' ',LONG-1500)+1;if(k<LONG/2)k=LONG-1500;if(/[\ud800-\udbff]/.test(t[k-1]))k--;a.push(t.slice(0,k));t=t.slice(k)}a.push(t);return a};
function spans(t,at,in1=''){ // at: where t starts in its line
  if(t.length>LONG)return parts(t).map(p=>{const h=`<span class="lk">${spans(p,at,in1)}</span>`;at+=p.length;return h}).join('');
  let o='',m;
  while(m=token(t,in1)){
    const x=m.x,a=at+m.i,b=a+x.length;o+=esc(t.slice(0,m.i));
    const box=(n,tag,inner)=>`<span class="tok" data-a="${a}" data-b="${b}"><span class="mk">${esc(x.slice(0,n))}</span>${tag(inner)}<span class="mk">${esc(x.slice(x.length-n))}</span></span>`;
    if(m.k==='code')o+=box(1,v=>`<span class="cd">${esc(v)}</span>`,x.slice(1,-1));
    else if(m.k==='link'){const k=x.indexOf(']('),u=x.slice(k+2,-1);o+=`<span class="tok" data-a="${a}" data-b="${b}"><span class="mk">[</span><a href="${esc(u)}" data-tip="${mac?'Command':'Ctrl'} click to open">${spans(x.slice(1,k),a+1)}</a><span class="mk">${esc(x.slice(k))}</span></span>`}
    else if(m.k==='both')o+=box(3,v=>`<strong><em>${spans(v,a+3)}</em></strong>`,x.slice(3,-3));
    else if(m.k==='bold')o+=box(2,v=>`<strong>${spans(v,a+2,'b')}</strong>`,x.slice(2,-2));
    else if(m.k==='cut')o+=box(2,v=>`<s>${spans(v,a+2,in1)}</s>`,x.slice(2,-2));
    else if(m.k==='ital')o+=box(1,v=>`<em>${spans(v,a+1,'i')}</em>`,x.slice(1,-1));
    else if(m.k==='note'){const v=x.slice(2,-2),p=v.lastIndexOf('|')+1;o+=`<span class="tok" data-a="${a}" data-b="${b}"><span class="mk">[[${esc(v.slice(0,p))}</span><a class="nl${linkTo(v)?'':' miss'}" data-nl="${esc(v)}"${linkTo(v)?'':' data-tip="No note with this name yet. Click to create it"'}>${esc(v.slice(p))}</a><span class="mk">]]</span></span>`}
    else if(m.k==='math'){const v=esc(x.slice(1,-1));o+=`<span class="tok mx" data-a="${a}" data-b="${b}"><span class="mk">$${v}$</span><span class="mxr" contenteditable="false" data-m="${v}"></span></span>`}
    else o+=`<a href="${esc(x)}" data-tip="${mac?'Command':'Ctrl'} click to open">${esc(x)}</a>`;
    t=t.slice(m.i+x.length);at=b;
  }
  return o+esc(t);
}
function lineHTML(l){
  const k=lineKind(l),rest=l.slice(k.p.length),lvl=k.d!=null?Math.min(4,Math.floor(k.d.replace(/\t/g,'  ').length/2)):0;
  return`<div class="ln ${k.k}"${lvl?` style="--in:${lvl}"`:''}>${k.p?`<span class="px${k.hid?' hid':''}">${esc(k.p)}</span>`:''}${rest?(k.k.includes('tk')?`<span class="tt">${spans(rest,k.p.length)}</span>`:spans(rest,k.p.length)):'<br>'}</div>`;
}
function rich(el,cell){
  const lineKind=cell?()=>({p:'',k:''}):KIND,lineHTML=cell?l=>`<div class="ln">${l?spans(l,0):'<br>'}</div>`:LINE;
  let val='',old=[],src=[],lit=[],A=0,B=0,ro=false,comp=false;
  /* where each line starts, so a place in a very long text is found without walking through all of it */
  let ls=[0],lsOf='';const starts=()=>{if(lsOf!==val){lsOf=val;ls=[0];for(let i=val.indexOf('\n');i>=0;i=val.indexOf('\n',i+1))ls.push(i+1)}return ls};
  const lineAt=p=>{const s=starts();let a=0,b=s.length-1;while(a<b){const m=(a+b+1)>>1;if(s[m]<=p)a=m;else b=m-1}return a};
  const lineEnd=i=>i+1<starts().length?ls[i+1]-1:val.length;
  const rows=()=>val.split('\n');
  const draw=all=>{ // only lines that changed are replaced
    const L=rows(),n=L.length,m=src.length;let s=0,e=0;
    if(!all){while(s<n&&s<m&&L[s]===src[s])s++;while(e<n-s&&e<m-s&&L[n-1-e]===src[m-1-e])e++}
    const keep=i=>all||L[i].includes('[[')?null:i<s?old[i]:i>=n-e?old[i-n+m]:null,now=L.map((l,i)=>keep(i)??lineHTML(l));src=L;
    if(!cell)el.classList.toggle('big',val.length>1e5||n>1500);
    if(all){el.innerHTML=now.join('')}else{
      let p=0,q=0;while(p<now.length&&p<old.length&&now[p]===old[p])p++;while(q<now.length-p&&q<old.length-p&&now[now.length-1-q]===old[old.length-1-q])q++;
      for(let x=el.children[p],k=old.length-q-p;k>0;k--){const y=x.nextElementSibling;x.remove();x=y}
      const t=document.createElement('template');t.innerHTML=now.slice(p,now.length-q).join('');el.insertBefore(t.content,el.children[p]||null)}
    old=now;el.classList.toggle('empty',!val);if(!cell&&el.isConnected)foldAll();mathLive(el);
  };
  const offset=(node,o)=>{
    const s=starts(),same=el.children.length===s.length;if(node===el){if(same)return o<s.length?s[o]:val.length;let n=0;for(let i=0;i<Math.min(o,el.children.length);i++)n+=el.children[i].textContent.length+1;return Math.min(n,val.length)}
    let ln=node;while(ln&&ln.parentNode!==el)ln=ln.parentNode;if(!ln)return 0;
    let n=0;if(same){let k=0;for(let x=ln.previousSibling;x;x=x.previousSibling)k++;n=s[k]}else for(let x=ln.previousSibling;x;x=x.previousSibling)n+=x.textContent.length+1;
    const r=document.createRange();r.setStart(ln,0);r.setEnd(node,o);return n+r.toString().length;
  };
  const point=p=>{
    const i=lineAt(p),n=starts()[i];
    const ln=el.children[i];if(!ln)return[el,0];let k=p-n;const px=ln.querySelector(':scope>.px'),w=document.createTreeWalker(ln,4);let t,lastT=null;
    if(px&&k>=px.textContent.length&&lineEnd(i)-n===px.textContent.length)return[ln,1]; // nothing after the mark yet
    while(t=w.nextNode()){const len=t.length;if(k<len||k===len&&!(px&&px.contains(t)))return[t,k];k-=len;lastT=t}
    return lastT?[lastT,lastT.length]:[ln,0];
  };
  const focused=()=>document.activeElement===el;
  const read=()=>{const g=getSelection();if(!g.rangeCount||!el.contains(g.anchorNode)||!el.contains(g.focusNode))return;const a=offset(g.anchorNode,g.anchorOffset),b=offset(g.focusNode,g.focusOffset);A=Math.min(a,b);B=Math.max(a,b)};
  const marks=()=>{
    lit.forEach(x=>x.classList.remove('on'));lit=[];if(!focused()||ro)return;const on=x=>{x.classList.add('on');lit.push(x)};
    const s=starts();for(let i=lineAt(A),ln=el.children[i];ln&&i<s.length&&s[i]<=B;i++,ln=ln.nextElementSibling){on(ln);for(const t of ln.querySelectorAll('.tok'))if(s[i]+ +t.dataset.a<=B&&s[i]+ +t.dataset.b>=A)on(t)}
  };
  const seen=()=>{if(cell||A!==B)return;const l=el.children[lineAt(A)];if(l?.classList.contains('fold'))unfold(l)};
  const place=()=>{marks();if(!focused())return;seen();const g=getSelection(),a=point(A),b=point(B);g.setBaseAndExtent(a[0],a[1],b[0],b[1])};
  const show=again=>{if(!again&&el.classList.contains('big'))requestAnimationFrame(()=>focused()&&show(true));const s=$('scroll').getBoundingClientRect(),r=el.caretRect(B);if(r.bottom>s.bottom-12)$('scroll').scrollTop+=r.bottom-s.bottom+40;else if(r.top<s.top+4)$('scroll').scrollTop-=s.top-r.top+40};
  const tell=kind=>{const e=new Event('input',{bubbles:true});e.kind=kind;el.dispatchEvent(e)};
  Object.defineProperties(el,{
    value:{get:()=>val,set:v=>{val=v;A=Math.min(A,v.length);B=Math.min(B,v.length);draw(true);place()}},
    selectionStart:{get:()=>{if(focused()&&!comp)read();return A}},selectionEnd:{get:()=>{if(focused()&&!comp)read();return B}},
    readOnly:{get:()=>ro,set:v=>{ro=v;el.contentEditable=v?'false':'true';if(v)el.tabIndex=0}},
  });
  el.setSelectionRange=(a,b)=>{A=Math.max(0,Math.min(val.length,a));B=Math.max(A,Math.min(val.length,b));place()};
  el.edit=(a,b,t)=>{if(ro)return;val=val.slice(0,a)+t+val.slice(b);A=B=a+t.length;draw();place();show();tell(t.length<2&&b-a<2&&t!=='\n'?'type':'edit')};
  el.caretRect=p=>{const[n,o]=point(p),r=document.createRange();r.setStart(n,o);r.collapse(true);const q=r.getClientRects()[0];if(q&&q.height)return q;let ln=n;while(ln.parentNode&&ln.parentNode!==el&&ln!==el)ln=ln.parentNode;const b=ln.getBoundingClientRect(),x=ln.querySelector?.('.px:not(.hid)')?.getBoundingClientRect();return new DOMRect(x?x.right:b.left+(ln.classList?.contains('q')?17:0),b.top,0,b.height||24)};
  el.follow=()=>{ // the person moved the cursor
    if(comp)return;read();
    if(A===B&&!ro){const i=lineAt(A),l=starts()[i],p=lineKind(val.slice(l,lineEnd(i))).p.length;if(p&&A<l+p){A=B=l+p;place();return}}
    marks();seen();
  };
  el.addEventListener('focus',()=>setTimeout(()=>{if(focused())el.follow()}));el.addEventListener('blur',marks);
  el.addEventListener('compositionstart',()=>{read();comp=true});
  const native=()=>{val=[...el.childNodes].map(n=>n.textContent).join('\n').replace(/\u00a0/g,' ');read()}; // accents and other input methods write into the page themselves
  el.addEventListener('input',e=>{if(e.isTrusted&&comp){native();el.classList.remove('empty')}});
  el.addEventListener('compositionend',()=>{native();comp=false;draw(true);place();show();tell('type')});
  el.addEventListener('beforeinput',e=>{
    if(comp||e.isComposing||e.inputType==='insertCompositionText')return;e.preventDefault();if(ro)return;read();
    const T=e.inputType,g=e.getTargetRanges?.()[0],text=()=>(e.data??e.dataTransfer?.getData('text/plain')??'').replace(/\r\n?/g,'\n').replace(/\u00a0/g,' ');let a=A,b=B;
    if(T==='historyUndo'||T==='historyRedo')return void timeTravel(T==='historyUndo'?-1:1);
    if(T==='formatBold')return wrap('**');if(T==='formatItalic')return wrap('*');
    if(T==='insertParagraph'||T==='insertLineBreak')return el.edit(a,b,'\n');
    if(T.startsWith('delete')){
      if(a===b){
        if(/Backward$/.test(T)&&val[a-1]==='\n')a--;
        else if(/Forward$/.test(T)&&val[b]==='\n')b+=1+lineKind(val.slice(b+1,lineEnd(lineAt(b+1)))).p.length;
        else if(g){a=offset(g.startContainer,g.startOffset);b=offset(g.endContainer,g.endOffset)}
        const ls=val.lastIndexOf('\n',b-1)+1;if(/Backward$/.test(T)&&a<ls&&val[B-1]!=='\n')a=ls;
      }
      if(a!==b)el.edit(a,b,'');return;
    }
    if(T.startsWith('insert')){if(T==='insertReplacementText'&&g){a=offset(g.startContainer,g.startOffset);b=offset(g.endContainer,g.endOffset)}const t=text();if(t||a!==b)el.edit(a,b,t)}
  });
  const clip=e=>{read();if(A===B)return;e.preventDefault();const t=val.slice(A,B);e.clipboardData.setData('text/plain',t);e.clipboardData.setData('text/html',md(t,true));if(e.type==='cut')el.edit(A,B,'')};
  el.addEventListener('copy',clip);el.addEventListener('cut',clip);el.addEventListener('dragstart',e=>e.preventDefault());
  if(!cell)el.addEventListener('pointerdown',e=>{const h=e.target.closest('.ln:is(.h1,.h2,.h3)');if(h&&!e.button&&e.clientX<h.getBoundingClientRect().left){e.preventDefault();e.stopImmediatePropagation();toggleFold(h)}});
  if(!cell)el.addEventListener('mousedown',e=>{const h=e.target.closest('.ln:is(.h1,.h2,.h3)');if(h&&e.clientX<h.getBoundingClientRect().left)e.preventDefault()});
  el.addEventListener('pointerdown',e=>{ // tick a checklist item
    const x=e.target.closest('.tk>.px');if(!x||ro||e.button)return;e.preventDefault();
    const p=offset(x,0),l=x.textContent,q=p+l.indexOf('[')+1,a=A,b=B;val=val.slice(0,q)+(val[q]===' '?'x':' ')+val.slice(q+1);draw();A=a;B=b;place();tell('edit')});
  el.addEventListener('mousedown',e=>{if(e.target.closest('.tk>.px'))e.preventDefault()});
  el.addEventListener('pointerdown',e=>{const m=e.target.closest('.mxr');if(!m||ro||e.button)return;e.preventDefault();e.stopImmediatePropagation();const p=offset(m.parentNode.firstChild.firstChild,0)+m.dataset.m.length+1;el.focus({preventScroll:true});el.setSelectionRange(p,p)});el.addEventListener('mousedown',e=>{if(e.target.closest('.mxr')&&!ro)e.preventDefault()});
  let shut=null;el.addEventListener('pointerdown',e=>{const x=e.target.closest('.nl');shut=x&&!x.closest('.tok').classList.contains('on')?x.dataset.nl:null},true);
  el.range=(a,b)=>{const[n,o]=point(a),[m,q]=point(b),r=document.createRange();r.setStart(n,o);r.setEnd(m,q);return r};
  el.addEventListener('click',e=>{const x=e.target.closest('a');if(!x)return;e.preventDefault();if(x.dataset.nl!=null){if((shut===x.dataset.nl||e.ctrlKey||e.metaKey||ro)&&getSelection().isCollapsed)goLink(x.dataset.nl);return}if(e.ctrlKey||e.metaKey||ro){const k=document.createElement('a');k.href=x.href;k.target='_blank';k.rel='noopener';document.body.append(k);k.click();k.remove()}});
}
document.addEventListener('selectionchange',()=>{const t=document.activeElement;if(t?.follow)t.follow();keepSel()});

/* ---------- undo and redo: one history per note for the title, text, code, tables and images ---------- */
const past=new Map();
function selNow(){const t=document.activeElement;if(t===$('title'))return{s:'title',a:t.selectionStart,b:t.selectionEnd};if(!$('body').contains(t))return null;const w=t.closest('[data-s]');return w?{s:+w.dataset.s,c:t.dataset.c,a:t.selectionStart??0,b:t.selectionEnd??0}:null}
function story(n){let h=past.get(n.id);if(!h){h={a:[{title:n.title,body:n.body,sel:null}],i:0,k:'',t:0,t0:0};past.set(n.id,h);if(past.size>40)past.delete(past.keys().next().value)}return h}
function keepSel(){const n=notes.get(cur),h=n&&past.get(cur);if(!h)return;const x=h.a[h.i],z=selNow();if(z&&x.title===n.title&&x.body===n.body)x.sel=z}
function snap(kind='edit'){
  const n=notes.get(cur);if(!n)return;const h=story(n),x=h.a[h.i];if(x.title===n.title&&x.body===n.body)return;
  const now=Date.now(),z=selNow(),key=kind+(z?.s??'')+'/'+(z?.c??''),st={title:n.title,body:n.body,sel:z};
  if(kind==='type'&&h.k===key&&h.i>0&&h.i===h.a.length-1&&now-h.t<800&&now-h.t0<4000)h.a[h.i]=st; // one step per burst of typing
  else{h.a.length=h.i+1;h.a.push(st);let size=h.a.reduce((t,x)=>t+x.body.length,0);while(h.a.length>300||size>1e8&&h.a.length>5)size-=h.a.shift().body.length;h.i=h.a.length-1;h.t0=now}
  h.k=key;h.t=now;undoButtons();
}
function undoButtons(){const h=past.get(cur);$('fmt').querySelectorAll('[data-u]').forEach(b=>b.disabled=!h||(b.dataset.u<0?h.i<1:h.i>=h.a.length-1))}
function timeTravel(d){
  const n=notes.get(cur),h=n&&past.get(cur);if(!h||n.trashed||!h.a[h.i+d])return;cmdOff();h.i+=d;h.k='';const x=h.a[h.i];n.title=x.title;n.body=x.body;touch(n);
  const top=$('scroll').scrollTop;buildBody(n);editor();lists();$('scroll').scrollTop=top;const z=x.sel;if(!z||mode==='read')return;
  if(z.s==='title'){$('title').focus();$('title').setSelectionRange(z.a,z.b);return}
  const t=z.c?$('body').querySelector(`.tbl[data-s="${z.s}"] [data-c="${z.c}"]`):$('body').querySelector(`[data-s="${z.s}"]`)&&(area(z.s)||$('body').querySelector(`:is(.pic,.chart)[data-s="${z.s}"]`));
  if(t){t.focus({preventScroll:true});t.setSelectionRange?.(z.a,z.b);t.scrollIntoView&&!t.caretRect&&t.scrollIntoView({block:'nearest'});if(t.caretRect){const s=$('scroll').getBoundingClientRect(),r=t.caretRect(z.b);if(r.bottom>s.bottom||r.top<s.top)$('scroll').scrollTop+=r.top-s.top-s.height/3}}
}
addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();if(!(e.ctrlKey||e.metaKey)||e.altKey||k!=='z'&&!(k==='y'&&!mac)||e.isComposing)return;
  if(document.querySelector('dialog[open]')||!cur)return;const t=document.activeElement;if(typing()&&t!==$('title')&&!$('body').contains(t))return;
  e.preventDefault();e.stopPropagation();timeTravel(k==='y'||e.shiftKey?1:-1);
},true);

/* ---------- markdown (escapes first, then adds a fixed set of tags) ---------- */
function inline(t,in1=''){ // the same rules as spans(), without the marks
  if(typeof in1!=='string')in1='';if(t.length>LONG)return parts(t).map(p=>`<span class="lk">${inline(p,in1)}</span>`).join('');
  let o='',m;
  while(m=token(t,in1)){
    const x=m.x;o+=esc(t.slice(0,m.i));
    if(m.k==='code')o+=`<code>${esc(x.slice(1,-1))}</code>`;
    else if(m.k==='link'){const k=x.indexOf('](');o+=`<a href="${esc(x.slice(k+2,-1))}" target="_blank" rel="noopener">${inline(x.slice(1,k))}</a>`}
    else if(m.k==='both')o+=`<strong><em>${inline(x.slice(3,-3))}</em></strong>`;
    else if(m.k==='bold')o+=`<strong>${inline(x.slice(2,-2),'b')}</strong>`;
    else if(m.k==='cut')o+=`<s>${inline(x.slice(2,-2),in1)}</s>`;
    else if(m.k==='ital')o+=`<em>${inline(x.slice(1,-1),'i')}</em>`;
    else if(m.k==='note'){const v=x.slice(2,-2);o+=`<a class="nl${linkTo(v)?'':' miss'}" data-nl="${esc(v)}" role="link" tabindex="0">${esc(v.slice(v.lastIndexOf('|')+1))}</a>`}
    else if(m.k==='math')o+=`<span class="mxi" data-m="${esc(x.slice(1,-1))}">${esc(x)}</span>`;
    else o+=`<a href="${esc(x)}" target="_blank" rel="noopener">${esc(x)}</a>`;
    t=t.slice(m.i+x.length);
  }
  return o+esc(t);
}
function md(src,locked){
  const L=src.split('\n'), out=[]; let i=0, m, tabl=null;mdCharts=[];
  const LI=/^(\s*)([-*]|\d+\.)\s+(.*)$/, special=/^(```|\s*\$\$|!\[[^\]]*\]\(asset:|#{1,3}\s|>|\s*([-*]|\d+\.)\s|\s*(-{3,}|\*{3,})\s*$)/;
  while(i<L.length){
    const l=L[i];
    if(!l.trim()){i++;continue}
    const tb=tableAt(L,i);if(tb){const x=tabl=tb.x,tr=(r,g)=>`<tr>${r.map((c,k)=>`<${g} style="text-align:${x.al[k]}">${c.split('\n').map(inline).join('<br>')}</${g}>`).join('')}</tr>`;out.push(`<div class="tv" tabindex="0"><table style="min-width:${x.w.length*96}px;--mw:${Math.round(Math.min(x.w.length*170,9000/Math.min(...x.w)))}px"><colgroup>${x.w.map(w=>`<col style="width:${w}%">`).join('')}</colgroup><thead>${tr(x.rows[0],'th')}</thead><tbody>${x.rows.slice(1).map(r=>tr(r,'td')).join('')}</tbody>${foot(x)}</table></div>`);i=tb.next;continue}
    if(m=l.match(IMG)){out.push(`<div class="pic" style="width:${pct(m[2])}%"><img src="/_blob/${m[3]}" alt="${esc(m[1])}"></div>`);i++;continue}
    if(m=l.match(/^\s*\$\$(.*?)(\$\$)?\s*$/)){let v=null;if(m[2]&&m[1].trim())v=m[1].trim();else if(!m[2]&&!m[1].trim()){const e=L.findIndex((l,k)=>k>i&&/^\s*\$\$\s*$/.test(l));if(e>0){v=L.slice(i+1,e).join('\n');i=e}}if(v!=null){i++;if(v.trim())out.push(`<div class="mv" data-m="${esc(v)}"><pre>${esc(v)}</pre></div>`);continue}out.push(`<p>${esc(l)}</p>`);i++;continue}
    if(m=l.match(FENCE)){const c=[],end=closes(m[1]);i++;while(i<L.length&&!end.test(L[i]))c.push(L[i++]);i++;if(m[2].toLowerCase()==='mermaid'){out.push(`<div class="mv dia" data-m="${esc(c.join('\n'))}"><pre>${esc(c.join('\n'))}</pre></div>`);continue}if(m[2].toLowerCase()==='chart'){let t=tabl;for(let k=i;!t&&k<L.length;k++)t=tableAt(L,k)?.x;mdCharts.push({x:readChart(c.join('\n')),t:t||null});out.push(`<div class="chart" data-c="${mdCharts.length-1}"><figure class="cv"></figure></div>`);continue}const g=codeHTML(c.join('\n'),m[2],locked?0:moved({lang:m[2],v:c.join('\n')}));out.push(`<div class="snip"><div class="sh"><span>${esc(langName(m[2])||'Code')}</span><button type="button" class="icon" data-copycode aria-label="Copy code" data-tip="Copy code">${svg('copy')}</button></div>${anHTML(m[2],c.join('\n'),locked)}<pre tabindex="0"><code${g.x?` class="cx" style="--gw:${g.gw}"`:''}>${g.h}</code></pre></div>`);continue}
    if(m=l.match(/^(#{1,3})\s+(.*)/)){out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`);i++;continue}
    if(/^\s*(-{3,}|\*{3,})\s*$/.test(l)){out.push('<hr>');i++;continue}
    if(l[0]==='>'){const c=[];while(i<L.length&&L[i][0]==='>')c.push(inline(L[i++].replace(/^>\s?/,'')));out.push(`<blockquote>${c.join('<br>')}</blockquote>`);continue}
    if(m=l.match(LI)){
      const ol=/\d/.test(m[2]), c=[], start=parseInt(m[2])||1;
      while(i<L.length&&(m=L[i].match(LI))&&/\d/.test(m[2])===ol){
        const pad=Math.min(4,Math.floor(m[1].replace(/\t/g,'  ').length/2))*24, t=m[3].match(/^\[([ xX])\]\s*(.*)$/);
        c.push(t?`<li class="task"${pad?` style="padding-left:${pad}px"`:''}><label><input type="checkbox" data-line="${i}"${t[1]===' '?'':' checked'}${locked?' disabled':''}><span>${inline(t[2])}</span></label></li>`:`<li${pad?` style="margin-left:${pad}px"`:''}>${inline(m[3])}</li>`);i++}
      out.push(ol?`<ol start="${start}">${c.join('')}</ol>`:`<ul>${c.join('')}</ul>`);continue}
    const c=[l];i++;while(i<L.length&&L[i].trim()&&!special.test(L[i])&&!tableAt(L,i))c.push(L[i++]);
    out.push(`<p>${c.map(inline).join('<br>')}</p>`);
  }
  return out.join('');
}

/* ---------- actions ---------- */
const TPL=[['Blank note','plus','','' ],['Checklist','check','Checklist','- [ ] '],['Meeting notes','people','Meeting notes','## Attendees\n\n## Discussion\n\n## Next steps\n\n- [ ] ']];

let asMade=null, dayOn=false, beforeDay=null;
const inDay=()=>dayOn&&view==='all'&&isToday(notes.get(cur));

function leave(){followName();const n=notes.get(cur);if(n&&fresh.has(cur)&&(isEmpty(n)||n.daily&&!n.due&&asMade===n.title+'\0'+n.body)){notes.delete(cur);dirty.delete(cur);fresh.delete(cur)}}
function open(id,focus){dayOn=false;if(id!==cur){flush();leave();if(conf.open!=='last')mode=conf.open}if(full(view))view='all';cur=id;draw();$('scroll').scrollTop=0;if(focus)mode==='read'?$('back').focus():focusBody()}
function create(t=TPL[0],extra={}){
  if(!ready)return;
  flush();leave();mode='write';
  if(view==='trash'||view==='pinned'||view==='stale'||full(view)||isFind(view))view='all';
  const isTpl=view==='tpl'&&t===TPL[0]&&!Object.keys(extra).length;if(view==='tpl'&&!isTpl)view='all';
  const now=Date.now(), id=now.toString(36)+Math.random().toString(36).slice(2,8);
  notes.set(id,{id,title:t[2],body:t[3],tags:view.startsWith('tag:')?[view.slice(4)]:[],folder:'',due:'',time:'',kind:'deadline',done:false,repeat:'',rday:0,remind:conf.remind,tpl:isTpl,daily:'',...extra,pinned:false,trashed:false,trashedAt:0,created:now,updated:now});
  fresh.add(id);cur=id;asMade=t[2]+'\0'+t[3];if(t[2]&&!extra.daily)touch(notes.get(id));draw();$('scroll').scrollTop=0;
  if(t[2]){$('title').focus();$('title').select()}else $('title').focus();
}
function setMode(m){if(!cur)return;mode=m;editor();if(m==='write'&&!notes.get(cur).trashed)focusBody()}
let toastT=0;
function toast(msg,undo){$('toast').firstElementChild.textContent=msg;const b=$('toast').lastElementChild;b.hidden=!undo;b.onclick=()=>{undo();$('toast').hidden=true};$('toast').hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>$('toast').hidden=true,6000)}
async function bin(id=cur){
  const n=notes.get(id);if(!n||n.trashed)return;
  if(conf.askTrash&&!(fresh.has(id)&&isEmpty(n))&&!await ask({h:`Move “${name(n)}” to the trash?`,p:'You can recover it for 7 days.',ok:'Move to trash',red:true}))return;
  toTrash(id);
}
function toTrash(id){
  const n=notes.get(id);if(!n||n.trashed)return;
  if(fresh.has(id)&&isEmpty(n)){if(id===cur){leave();cur=null}draw();return}
  n.trashed=true;n.trashedAt=Date.now();touch(n,false);const was=id===cur;if(was)cur=null;draw();
  toast('Moved to trash',()=>{const x=notes.get(id);if(x){x.trashed=false;x.trashedAt=0;touch(x,false);was?open(id):draw()}});
}
const many=c=>c===1?'1 note':c+' notes';
function recover(ids){for(const id of ids){const n=notes.get(id);if(n){n.trashed=false;n.trashedAt=0;touch(n,false)}picked.delete(id)}picking=false;draw();toast(many(ids.length)+' recovered')}
const going=new Set();
async function destroy(ids,quiet){
  ids=ids.filter(id=>notes.has(id)&&!going.has(id));if(!ids.length)return 0;let bad=0;const pics=ids.flatMap(id=>imageIds(notes.get(id).body));
  for(const id of ids){
    going.add(id);
    try{
      dirty.delete(id);while(saving.has(id))await new Promise(r=>setTimeout(r,50));
      if(col)await col.doc(id).delete();
      notes.delete(id);dirty.delete(id);fresh.delete(id);picked.delete(id);stored.delete(id);if(cur===id)cur=null;
      pics.push(...await dropVersions(id));
    }catch{bad++}finally{going.delete(id)}
  }
  if(!col)try{localStorage.setItem(LOCAL,JSON.stringify([...notes.values()].filter(x=>!isEmpty(x))))}catch{bad=ids.length}
  lists();if(!notes.has(cur))editor();if(pics.length)freeImages(pics);
  if(bad&&!quiet)toast(`Couldn’t delete ${many(bad)}. Try again.`);else if(!quiet)toast(many(ids.length)+' deleted forever');
  return bad;
}
async function wipe(ids){if(ids.length&&await ask({h:`Delete ${many(ids.length)} forever?`,p:'Are you sure? This can’t be undone.',ok:'Delete forever',red:true})){picking=false;destroy(ids)}}
/* Trash clears itself after 7 days: checked on load and every minute while the page is open. */
function sweep(){
  if(!loaded||slow)return;
  for(const n of notes.values())if(n.trashed&&!n.trashedAt){n.trashedAt=Date.now();touch(n,false)}
  destroy([...notes.values()].filter(expired).map(n=>n.id),true);
}

/* one dialog for confirming and naming; resolves to null when cancelled */
function ask({h,p='',value,ok,check,red,look}){
  return new Promise(done=>{
    const d=$('ask'),i=$('askin'),named=value!=null;$('askh').textContent=h;$('askp').textContent=p;$('askp').hidden=!p;$('askok').textContent=ok;$('askok').className='btn '+(red?'danger':'solid');i.hidden=!named;i.value=value||'';$('askerr').hidden=true;$('asktag').hidden=!look;if(look){const b=$('asktag'),drawB=()=>{b.innerHTML=tagSvg(look.icon,look.color)};drawB();b.onclick=()=>{const r=b.getBoundingClientRect();tagPick(look,drawB,r.left,r.bottom+6,false,b)}}
    let out=null;
    const yes=()=>{if(named){const v=i.value.trim(),e=check?check(v):v?'':'Type a name first.';if(e){$('askerr').textContent=e;$('askerr').hidden=false;i.focus();return}out=v}else out=true;d.close()};
    $('askok').onclick=yes;$('askno').onclick=()=>d.close();i.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();yes()}};
    d.onclose=()=>{if($('ask').contains($('tagp')))tagShut();done(out)};d.onclick=e=>{if(e.target===d)d.close()};
    d.showModal();if(named){i.focus();i.select()}else $('askno').focus();
  });
}
const tagTaken=(v,own)=>v!==own&&tree().has('tag:'+v)?'There is already a tag with this name.':'';
const tidy=v=>v.replace(/^#/,'').replace(/,/g,'').trim();
async function addTagNode(parent=''){
  if(closed.delete('@tags')){keepClosed();side()}
  if(!ready)return;
  const look={},v=await ask({look,h:'New tag',p:parent?'Inside '+path(parent):'',value:'',ok:'Create',check:v=>tidy(v)?tagTaken(tidy(v)):'Type a name first.'});
  if(!v)return;
  const id=newId();nodes.set(id,{id,kind:'tag',name:tidy(v),parent,...look});saveNode(id);if(parent){closed.delete(parent);keepClosed()}lists();
}
/* the icon and color picker, used by a tag's menu and the New tag window */
let tagEnd=null;
const tagShut=back=>{const p=$('tagp');if(p.hidden)return;p.hidden=true;const f=tagEnd;tagEnd=null;document.body.append(p);if(back)f?.focus?.()};
function tagPick(o,changed,x,y,right,from){
  closeMenu();$('tip').hidden=true;const p=$('tagp');($('ask').open?$('ask'):document.body).append(p);tagEnd=from;
  const paint=()=>{const f=p.contains(document.activeElement)?document.activeElement.dataset:null,q=f&&(f.c?`[data-c="${f.c}"]`:f.n?`[data-n="${f.n}"]`:null),b=(k,v,t,on,h)=>`<button type="button" data-${k}="${v}" aria-label="${t}" data-tip="${t}" aria-pressed="${on}">${h}</button>`;
    p.innerHTML=`<div class="tcs" role="group" aria-label="Color">${TC.map(([v,t])=>b('c',v,t,o.color===v,`<i class="tk${v}"></i>`)).join('')}<button type="button" class="rs" data-x${o.icon||o.color?'':' disabled'}>Reset</button></div><div class="tis" role="group" aria-label="Icon">${['dot',...Object.keys(TI).filter(k=>k!=='dot')].map(k=>{const t=k==='dot'?'Dot':(k[0].toUpperCase()+k.slice(1)).replace(/-(\d|round|column)$/,'').replace(/-/g,' ');return b('n',k,t,(o.icon||'tag')===k,tagSvg(k,o.color))}).join('')}</div>`;if(q)p.querySelector(q)?.focus({preventScroll:true})};
  p.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.c)o.color=d.c;else if(d.n)d.n==='tag'?delete o.icon:o.icon=d.n;else{delete o.icon;delete o.color}paint();if('x'in d)p.querySelector('[data-n=tag]').focus({preventScroll:true});changed()};
  p.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();tagShut(true);return}
    const a=document.activeElement,s=a.dataset?.n?[...p.querySelectorAll('[data-n]')]:[...p.querySelectorAll('.tcs button:enabled')],i=s.indexOf(a),k={ArrowRight:1,ArrowLeft:-1,ArrowDown:8,ArrowUp:-8}[e.key];if(!k||i<0)return;e.preventDefault();
    const ic=p.querySelectorAll('[data-n]');if(!a.dataset.n&&Math.abs(k)===8){if(k>0)ic[Math.min(i,7)].focus()}else if(a.dataset.n&&i+k<0)p.querySelectorAll('[data-c]')[Math.min(i,4)].focus();else s[Math.min(s.length-1,Math.max(0,i+k))].focus()};
  paint();place(p,x,y,right);p.querySelector('[data-n][aria-pressed=true]').focus({preventScroll:true});
}
/* a save comes back as a new copy of the tag, so each change is written to the copy that is current then */
function tagLook(k,x,y,right,from){const{id,...was}=ensure(k),o={icon:was.icon,color:was.color};tagPick(o,()=>{const{icon,color,...d}=nodes.get(id)||{id,...was};nodes.set(id,{...d,...(o.icon&&{icon:o.icon}),...(o.color&&{color:o.color})});saveNode(id);lists();const n=notes.get(cur);if(n)tags(n);if(view==='graph')gGo()},x,y,right,from)}
addEventListener('pointerdown',e=>{if(!$('tagp').contains(e.target)&&!e.target.closest?.('#asktag'))tagShut()},true);addEventListener('resize',()=>tagShut());
async function renameNode(k){
  const x=tree().get(k),v=await ask({h:'Rename tag',value:x.name,ok:'Rename',check:v=>tidy(v)?tagTaken(tidy(v),x.name):'Type a name first.'}),to=v&&tidy(v);
  if(!to||to===x.name)return;
  const d=ensure(k);d.name=to;saveNode(d.id);
  for(const c of nodes.values())if(c.parent===k){c.parent='tag:'+to;saveNode(c.id)}
  for(const n of notes.values())if(n.tags.includes(x.name)){n.tags=[...new Set(n.tags.map(g=>g===x.name?to:g))];touch(n,false)}
  for(const c of finds())if(c.q.tag===x.name){nodes.set(c.id,{...c,q:{...c.q,tag:to}});saveNode(c.id)}
  if(view===k)view='tag:'+to;
  draw();
}
async function dropNode(k){
  const x=tree().get(k),c=[...notes.values()].filter(n=>n.tags.includes(x.name));
  if(!await ask({h:`Delete the tag “${x.name}”?`,p:(c.length?(c.length===1?'The note':`The ${c.length} notes`)+' with this tag will be kept without it.':'No notes are affected.')+(x.kids.length?' Tags nested inside move up one level.':''),ok:'Delete tag',red:true}))return;
  for(const n of c){n.tags=n.tags.filter(g=>g!==x.name);touch(n,false)}
  for(const d of[...nodes.values()])if(d.parent===k){d.parent=x.up;saveNode(d.id)}
  for(const d of[...nodes.values()])if(nkey(d)===k){nodes.delete(d.id);saveNode(d.id)}
  if(view===k)view='all';draw();
}
/* put a note somewhere, with undo */
function file(id,to){
  const n=notes.get(id);if(!n)return;if(to==='trash')return bin(id);if(to.startsWith('day:'))return toDay(id,to);
  const was={tags:n.tags,pinned:n.pinned,trashed:n.trashed,trashedAt:n.trashedAt},x=tree().get(to);let msg;
  if(to==='pinned'){n.pinned=true;msg='Pinned'}
  else if(to==='all')msg='Note recovered';
  else if(x){if(!n.tags.includes(x.name))n.tags=[...n.tags,x.name];msg='Tagged '+x.name}
  else return;
  n.trashed=false;n.trashedAt=0;
  if(['pinned','trashed'].every(f=>was[f]===n[f])&&was.tags===n.tags)return;
  touch(n,false);draw();toast(msg,()=>{const y=notes.get(id);if(y){Object.assign(y,was);touch(y,false);draw()}});
}
function pin(){const n=notes.get(cur);if(!n||n.trashed)return;n.pinned=!n.pinned;touch(n,false);draw()}
function addTag(){const n=notes.get(cur),t=$('tag')?.value.trim().replace(/^#/,'').replace(/,/g,'').trim();if(!n||!t)return;if(!n.tags.includes(t)){n.tags=[...n.tags,t];touch(n)}tags(n);lists()}
const goto=v=>{if(v==='all'&&inDay()){dayOn=false;const b=notes.get(beforeDay);if(b&&b.id!==cur&&inView(b,'all'))open(b.id);else{flush();leave();cur=null;draw()}return}dayOn=false;flush();if((v==='trash'||view==='trash')&&nloaded){const was=view;view='all';if(unseen()){seenAt=Date.now();saveNode('meta')}view=was}if(v!==view){picked.clear();picking=false}view=v;if(cur&&(full(v)||!inView(notes.get(cur)))){leave();cur=null}draw()};

$('new').onclick=()=>create();
$('starts').onclick=e=>{const b=e.target.closest('button');if(b?.dataset.ut)useTpl(notes.get(b.dataset.ut));else if(b)create(TPL[b.dataset.tpl])};
$('side').onclick=e=>{
  const w=e.target.closest('[data-tw]'),b=e.target.closest('[data-view]'),h=e.target.closest('[data-fs]');
  if(h){const k=h.dataset.fs;closed.has(k)?closed.delete(k):closed.add(k);keepClosed();side();return}
  if(w){const k=w.dataset.tw;closed.has(k)?closed.delete(k):closed.add(k);keepClosed();side()}
  else if(e.target.closest('#addnode'))addTagNode();
  else if(b)b.dataset.view==='@today'?today():goto(b.dataset.view)};
$('side').addEventListener('keydown',e=>{const k=e.target.dataset?.view,x=k&&isNode(k)&&tree().get(k);if(!x||!x.kids.length||!/^Arrow(Left|Right)$/.test(e.key))return;e.preventDefault();e.key==='ArrowLeft'?closed.add(k):closed.delete(k);keepClosed();side()});
function nodeMenu(k,px,py,right,from){
  if(isFind(k))return findMenu(k,px,py,right,from);
  const x=tree().get(k);if(!x)return;
  menu([{t:'New tag inside',i:'plus',go:()=>addTagNode(k)},null,{t:'Icon and color…',i:'look',go:()=>tagLook(k,px,py,right,from)},{t:'Rename',i:'edit',go:()=>renameNode(k)},
    {t:'Move to…',i:'right',go:()=>menu([{t:'Top level',on:!x.up,go:()=>setParent(k,'')},...flat().filter(([y])=>canNest(k,y.key)).map(([y])=>({t:path(y.key),g:y.name,on:x.up===y.key,go:()=>setParent(k,y.key)}))],px,py,right,from)},
    null,{t:'Delete tag',i:'trash',red:true,go:()=>dropNode(k)}],px,py,right,from);
}
$('side').addEventListener('contextmenu',e=>{const b=e.target.closest('[data-view]');if(!b||!isNode(b.dataset.view)&&!isFind(b.dataset.view))return;e.preventDefault();const r=b.getBoundingClientRect();nodeMenu(b.dataset.view,e.clientX||r.left+24,e.clientY||r.bottom,false,b)});
$('nodemore').innerHTML=svg('more');$('nodemore').onclick=()=>{const r=$('nodemore').getBoundingClientRect();nodeMenu(view,r.right,r.bottom+4,true,$('nodemore'))};

/* selecting in the trash */
let lastPick=null;
function pickRow(c,shift){
  const a=[...$('rows').querySelectorAll('[data-pick]')],i=a.indexOf(c),j=shift?a.findIndex(b=>b.dataset.pick===lastPick):-1;
  for(const b of j<0?[c]:a.slice(Math.min(i,j),Math.max(i,j)+1)){b.checked=c.checked;c.checked?picked.add(b.dataset.pick):picked.delete(b.dataset.pick)}
  lastPick=c.dataset.pick;selbar();
}
$('rows').addEventListener('click',e=>{const c=e.target.closest('[data-pick]');if(c)pickRow(c,e.shiftKey)});
$('picker').onclick=()=>setPicking(!picking);
/* act on several notes at once, always with undo */
function bulk(ids,change,msg){
  const was=ids.map(id=>notes.get(id)).filter(Boolean).map(n=>[n.id,{tags:n.tags,pinned:n.pinned,trashed:n.trashed,trashedAt:n.trashedAt}]);if(!was.length)return;
  for(const[id]of was){const n=notes.get(id);change(n);touch(n,false)}picking=false;picked.clear();if(cur&&!inView(notes.get(cur))&&notes.get(cur)?.trashed)cur=null;draw();
  toast(msg,()=>{for(const[id,o]of was){const n=notes.get(id);if(n){Object.assign(n,o);touch(n,false)}}draw()});
}
async function bulkTo(ids,to){
  if(to==='trash'){if(conf.askTrash&&!await ask({h:`Move ${many(ids.length)} to the trash?`,p:'You can recover them for 7 days.',ok:'Move to trash',red:true}))return;bulk(ids,n=>{n.trashed=true;n.trashedAt=Date.now()},many(ids.length)+' moved to trash')}
  else if(to==='pinned')bulk(ids,n=>{n.pinned=true;n.trashed=false;n.trashedAt=0},many(ids.length)+' pinned');
  else if(to==='all')recover(ids);
  else if(isNode(to)){const g=tree().get(to)?.name;if(g)bulk(ids,n=>{if(!n.tags.includes(g))n.tags=[...n.tags,g];n.trashed=false;n.trashedAt=0},`${many(ids.length)} tagged ${g}`)}
}
$('btrash').onclick=()=>bulkTo([...picked],'trash');
$('bpin').onclick=()=>{const a=[...picked],off=a.every(id=>notes.get(id)?.pinned);off?bulk(a,n=>{n.pinned=false},many(a.length)+' unpinned'):bulkTo(a,'pinned')};
$('btag').onclick=()=>{
  const a=[...picked],r=$('btag').getBoundingClientRect(),has=g=>a.every(id=>notes.get(id)?.tags.includes(g)),T=flat().map(([x])=>x);
  menu([...T.map(x=>({t:path(x.key),g:x.name,on:has(x.name),go:()=>has(x.name)?bulk(a,n=>{n.tags=n.tags.filter(g=>g!==x.name)},`Removed ${x.name} from ${many(a.length)}`):bulkTo(a,x.key)})),...(T.length?[null]:[]),{t:'New tag',i:'plus',go:async()=>{const v=await ask({h:'New tag',value:'',ok:'Add to '+many(a.length),check:v=>tidy(v)?'':'Type a name first.'});if(v){const g=tidy(v);bulk(a,n=>{if(!n.tags.includes(g))n.tags=[...n.tags,g]},`${many(a.length)} tagged ${g}`)}}}],r.left,r.bottom+4,false,$('btag'));
};
$('pickall').onchange=e=>{for(const b of $('rows').querySelectorAll('[data-pick]')){b.checked=e.target.checked;e.target.checked?picked.add(b.dataset.pick):picked.delete(b.dataset.pick)}selbar()};
$('recover').onclick=()=>recover([...picked]);$('wipe').onclick=()=>wipe([...picked]);

/* drag and drop: notes onto tags, Pinned or Trash; tags into each other */
let drag=null, noClick=false, openT=0, overKey=null;
const target=(x,y)=>{
  const el=document.elementFromPoint(x,y);if(!el)return null;if(drag.note&&$('calv').contains(el))return calTarget(el,y);if(!$('side').contains(el))return null;
  const b=el.closest('[data-view]')||el.closest('.n')?.querySelector('[data-view]'),k=b?b.dataset.view:'root';
  if(drag.node){if(k==='pinned'||k==='trash'||/^(cal|graph|tasks|tpl|@today)$|^find:/.test(k))return null;const to=isNode(k)?k:'';return canNest(drag.node,to)?{k:to,el:to?b:$('side').querySelector('[data-root]')}:null}
  return k==='root'||/^(cal|graph|tasks|tpl|@today)$|^find:/.test(k)||(k==='all'&&!notes.get(drag.note)?.trashed)?null:{k,el:b};
};
const unmark=()=>document.querySelectorAll('#side .drop,#calv .drop').forEach(b=>b.classList.remove('drop'));
function dragEnd(){drag=null;clearTimeout(openT);overKey=null;$('ghost').hidden=true;document.body.classList.remove('dragging');unmark()}
addEventListener('pointerdown',e=>{
  noClick=false;if(e.button||e.pointerType==='touch')return;
  const r=e.target.closest?.('#rows [data-id],#calv .ev[data-id]'),b=e.target.closest?.('#side [data-view]');
  if(r)drag={note:r.dataset.id};else if(b&&isNode(b.dataset.view))drag={node:b.dataset.view};else return;
  drag.x=e.clientX;drag.y=e.clientY;
});
addEventListener('pointermove',e=>{
  if(!drag)return;if(!e.buttons)return dragEnd();
  if(!drag.on){
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
    const n=drag.note&&notes.get(drag.note),x=drag.node&&tree().get(drag.node);if(!n&&!x)return dragEnd();
    drag.on=true;closeMenu();$('tip').hidden=true;$('ghost').innerHTML=svg(n?'note':x.kind)+`<span>${n&&picking&&picked.has(n.id)&&picked.size>1?many(picked.size):esc(n?name(n):x.name)}</span>`;$('ghost').hidden=false;document.body.classList.add('dragging');
  }
  e.preventDefault();$('ghost').style.transform=`translate(${Math.min(e.clientX+12,innerWidth-$('ghost').offsetWidth-4)}px,${e.clientY+10}px)`;
  const sr=$('side').getBoundingClientRect();if(e.clientX<sr.right){if(e.clientY<sr.top+30)$('side').scrollTop-=10;else if(e.clientY>sr.bottom-30)$('side').scrollTop+=10}
  const t=target(e.clientX,e.clientY);unmark();t?.el?.classList.add('drop');
  if((t?.k||null)!==overKey){overKey=t?.k||null;clearTimeout(openT);if(overKey&&closed.has(overKey)){const k=overKey;openT=setTimeout(()=>{closed.delete(k);keepClosed();side()},600)}}
});
addEventListener('pointerup',e=>{
  if(!drag)return;if(!drag.on){drag=null;return}
  const t=target(e.clientX,e.clientY),d=drag;dragEnd();noClick=true;setTimeout(()=>noClick=false);
  if(t)d.note?(picking&&picked.has(d.note)&&picked.size>1?bulkTo([...picked],t.k):file(d.note,t.k)):setParent(d.node,t.k);
});
addEventListener('pointercancel',dragEnd);
addEventListener('click',e=>{if(noClick){noClick=false;e.stopPropagation();e.preventDefault()}},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&drag?.on){e.stopPropagation();dragEnd()}},true);
$('rows').onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;const c=picking&&b.parentElement.querySelector('[data-pick]');if(c){c.checked=!c.checked;pickRow(c,e.shiftKey)}else if(e.ctrlKey||e.metaKey||e.shiftKey){ // Ctrl or Shift click starts selecting from the open note
    const id=b.dataset.id,a=shown().map(n=>n.id),i=a.indexOf(id),j=cur?a.indexOf(cur):-1;setPicking(true,id);if(j>=0)e.shiftKey?a.slice(Math.min(i,j),Math.max(i,j)+1).forEach(x=>picked.add(x)):picked.add(cur);lastPick=id;rows();
  }else open(b.dataset.id)};
const setSort=v=>{sort=v;$('sort').firstElementChild.textContent=SORTS[v];try{localStorage.setItem('notes-sort',v)}catch{}rows()};

/* ---------- menus: one component for every dropdown and right-click menu ---------- */
let menuFrom=null;
function place(el,x,y,right){el.hidden=false;const w=el.offsetWidth,h=el.offsetHeight;el.style.left=Math.max(8,Math.min(innerWidth-w-8,right?x-w:x))+'px';el.style.top=Math.max(8,Math.min(innerHeight-h-8,y))+'px'}
function closeMenu(back){if($('menu').hidden)return;$('menu').hidden=true;$('sort').setAttribute('aria-expanded','false');$('setmain').querySelector('.dd[aria-expanded=true]')?.setAttribute('aria-expanded','false');if(back)menuFrom?.focus?.()}
function menu(items,x,y,right,from){
  closeMenu();$('tip').hidden=true;menuFrom=from;($('settings').open?$('settings'):$('pal').open?$('pal'):$('pdfd').open?$('pdfd'):$('codel').open?$('codel'):document.body).append($('menu'));
  $('menu').innerHTML=items.map((m,i)=>m?`<button type="button" tabindex="-1" data-i="${i}" ${m.red?'class="red" ':''}role="${'on'in m?'menuitemradio':'menuitem'}"${'on'in m?` aria-checked="${m.on}"`:''}>${m.g?tagIcon(m.g):m.i?svg(m.i):''}<span>${esc(m.t)}</span>${m.on?svg('tick'):''}${m.k?`<kbd>${key(m.k)}</kbd>`:''}</button>`:'<hr>').join('');
  $('menu').onclick=e=>{const b=e.target.closest('[data-i]');if(b){closeMenu(true);items[b.dataset.i].go()}};
  place($('menu'),x,y,right);($('menu').querySelector('[aria-checked=true]')||$('menu').querySelector('button')).focus({preventScroll:true});
}
$('menu').onkeydown=e=>{
  e.stopPropagation();const b=[...$('menu').querySelectorAll('button')],i=b.indexOf(document.activeElement);
  const to={ArrowDown:(i+1)%b.length,ArrowUp:(i-1+b.length)%b.length,Home:0,End:b.length-1}[e.key];
  if(to!=null){e.preventDefault();b[to].focus()}else if(e.key==='Escape'||e.key==='Tab'){e.preventDefault();closeMenu(true)}
};
$('menu').onpointermove=e=>e.target.closest('button')?.focus({preventScroll:true});
addEventListener('pointerdown',e=>{if(!$('menu').contains(e.target)&&!$('sort').contains(e.target))closeMenu()},true);
addEventListener('blur',()=>closeMenu());addEventListener('resize',()=>closeMenu());
$('rows').addEventListener('scroll',()=>closeMenu());
$('sort').onclick=()=>{if(!$('menu').hidden)return closeMenu(true);const r=$('sort').getBoundingClientRect();menu(Object.entries(SORTS).map(([v,t])=>({t,on:v===sort,go:()=>setSort(v)})),r.right,r.bottom+4,true,$('sort'));$('sort').setAttribute('aria-expanded','true')};
$('rows').addEventListener('contextmenu',e=>{
  const b=e.target.closest('[data-id]');if(!b)return;e.preventDefault();
  const id=b.dataset.id,n=notes.get(id),r=b.getBoundingClientRect(),px=e.clientX||r.left+24,py=e.clientY||r.top+24,go=f=>()=>{open(id);f()};
  menu(n.trashed?[{t:'Recover',i:'undo',go:()=>recover([id])},{t:'Select',i:'check',go:()=>setPicking(true,id)},null,{t:'Delete forever',i:'trash',red:true,go:()=>wipe([id])}]
    :[{t:'Open',i:'note',go:go(()=>{})},...(roomy()?[{t:'Open beside',i:'cols',go:()=>beside(id)}]:[]),{t:n.pinned?'Unpin':'Pin',i:'pin',go:()=>{n.pinned=!n.pinned;touch(n,false);draw()}},{t:'Copy as Markdown',i:'copy',go:()=>copy(n)},{t:'Select',i:'check',go:()=>setPicking(true,id)},null,{t:'Move to trash',i:'trash',red:true,go:()=>bin(id)}],
    px,py,false,b);
});

/* resizable panels: drag, arrow keys, or double-click to reset; widths are remembered */
for(const[id,v,el,min,max]of[['g1','--side',$('side'),200,()=>360],['g2','--list',document.querySelector('.list'),innerWidth<=900?180:200,()=>Math.max(200,document.querySelector('.panel').clientWidth-340)]]){
  const g=$(id),r=document.documentElement,store='notes'+v;
  const aria=()=>{g.setAttribute('aria-valuemin',min);g.setAttribute('aria-valuemax',max());g.setAttribute('aria-valuenow',Math.round(el.offsetWidth))};
  const set=w=>{r.style.setProperty(v,Math.round(Math.max(min,Math.min(max(),w)))+'px');aria()};
  const keep=()=>{try{localStorage.setItem(store,parseInt(r.style.getPropertyValue(v))||'')}catch{}};
  try{const w=+localStorage.getItem(store);if(w)r.style.setProperty(v,w+'px')}catch{}
  let from=null;
  g.onpointerdown=e=>{if(e.button)return;from=e.clientX-el.getBoundingClientRect().width;g.setPointerCapture(e.pointerId);g.classList.add('drag');document.body.classList.add('sizing')};
  g.onpointermove=e=>{if(from!=null)set(e.clientX-from)};
  g.onpointerup=g.onpointercancel=()=>{if(from==null)return;from=null;g.classList.remove('drag');document.body.classList.remove('sizing');keep()};
  g.ondblclick=()=>{r.style.removeProperty(v);aria();keep()};
  g.onkeydown=e=>{const d={ArrowLeft:-16,ArrowRight:16}[e.key];if(d){e.preventDefault();e.stopPropagation();set(el.offsetWidth+d);keep()}};
  aria();
}

/* ---------- settings: kept in this browser ---------- */
const conf={weight:'medium',size:16,width:'column',spell:true,words:true,start:'all',open:'last',askTrash:false,date:'long',week:0,remind:0,outline:false,calmode:'month',num:'auto',backup:30,bg:host.background,login:host.login,pdf:{paper:'a4',theme:'light',info:true,brand:true},gtags:true,glone:true};
try{const c=JSON.parse(localStorage.getItem('notes-settings')||'{}');if(c.size>=13&&c.size<=24)conf.size=c.size;if(c.weight==='regular')conf.weight='regular';if(c.width==='full')conf.width='full';if(['long','dmy','iso'].includes(c.date))conf.date=c.date;if(['pinned','cal'].includes(c.start))conf.start=c.start;if(c.week===1)conf.week=1;if([-1,0,10,60,1440].includes(c.remind))conf.remind=c.remind;if(c.calmode==='week')conf.calmode='week';if(c.outline===true)conf.outline=true;if(['write','read'].includes(c.open))conf.open=c.open;if(c.pdf&&typeof c.pdf==='object'){if(c.pdf.paper==='letter')conf.pdf.paper='letter';if(c.pdf.theme==='dark')conf.pdf.theme='dark';for(const k of['info','brand'])if(c.pdf[k]===false)conf.pdf[k]=false}if([0,7,30,90].includes(c.backup))conf.backup=c.backup;if(['point','comma'].includes(c.num))conf.num=c.num;for(const k of['spell','words','askTrash','gtags','glone'])if(typeof c[k]==='boolean')conf[k]=c[k]}catch{}
function applyConf(store){
  const r=document.documentElement.style;document.documentElement.dataset.weight=conf.weight;r.setProperty('--text',conf.size+'px');r.setProperty('--measure',conf.width==='full'?'none':'760px');
  $('title').spellcheck=conf.spell;$('body').querySelectorAll('.txt').forEach(t=>t.spellcheck=conf.spell);$('body').querySelectorAll('.cell').forEach(t=>t.spellcheck=conf.spell);$('count').hidden=!conf.words;
  if(store)try{localStorage.setItem('notes-settings',JSON.stringify(conf))}catch{}
  if(cur)grow();
}
/* rows: opts = dropdown (first entry marked def is the default), sw = switch, btn = button, k = shortcut */
const pickConf=(k,opts,def)=>({opts,def,get:()=>conf[k],set:v=>{conf[k]=v;applyConf(true)}});
const SETS=[
  {group:'Preferences',name:'General',i:'sliders',parts:[{rows:[
    {t:'Default view',d:'Select which list to show when you open your notes',...pickConf('start',[['all','All notes'],['pinned','Pinned'],['cal','Calendar']],'all')},
    {t:'Sort notes by',d:'Pinned notes always stay on top',opts:Object.entries(SORTS),def:'updated',get:()=>sort,set:setSort},
    {t:'Open notes in',d:'Choose what you see first when you open a note',...pickConf('open',[['last','Last used'],['write','Write'],['read','Preview']],'last')},
    {t:'Date format',d:'Used when you add a date to a note',...pickConf('date',Object.keys(DF).map(k=>[k,DF[k](new Date())]),'long')},
    {t:'Number format',d:'Used for numbers in tables and charts',opts:[['auto','Same as your device'],['point','1,234.56'],['comma','1.234,56']],def:'auto',get:()=>conf.num,set:v=>{conf.num=v;applyConf(true);if(cur)editor();charts($('body'))}},
    {t:'Week starts on',d:'Used in the calendar and date pickers',opts:[[0,'Sunday'],[1,'Monday']],def:0,get:()=>conf.week,set:v=>{conf.week=v;applyConf(true);rows()}},
    {t:'Confirm before moving to trash',d:'Ask first each time you delete a note',sw:'askTrash'}]}]},
  {group:'Preferences',name:'Appearance',i:'look',parts:[{rows:[
    {t:'Interface theme',d:'System follows your device',opts:[['system','System'],['light','Light'],['dark','Dark']],def:'system',get:()=>{try{return localStorage.getItem('notes-theme')||'system'}catch{return document.documentElement.dataset.mode}},set:v=>setTheme(v)},
    {t:'Font weight',d:'Medium is slightly bolder than Regular',...pickConf('weight',[['regular','Regular'],['medium','Medium']],'medium')}]},
    {h:'Notes',rows:[
    {t:'Text size',d:'Used for the text and code inside your notes',...pickConf('size',[13,14,15,16,17,18,20,22,24].map(n=>[n,n+' px']),16)},
    {t:'Note width',d:'Keep lines short in a column, or fill the panel',...pickConf('width',[['column','Column'],['full','Full']],'column')}]}]},
  {group:'Preferences',name:'Editor',i:'write',parts:[{rows:[
    {t:'Check spelling',d:'Underline misspelled words while you write. Code is skipped. The dictionary is downloaded once',sw:'spell',did:()=>host.call('setPref','spell',conf.spell)},
    {t:'Show word count',d:'Display it at the end of the formatting bar',sw:'words'}]}]},
  {group:'Preferences',name:'Reminders',i:'bell',parts:[{rows:[
    {t:'Default reminder',d:'Used for new deadlines and events. You can change it on each one',...pickConf('remind',[[-1,'Never'],[0,'At the time'],[10,'10 minutes before'],[60,'1 hour before'],[1440,'1 day before']],0)},
    {t:'Desktop notifications',d:'Shown when a reminder is due, even with the window closed',btn:'Test',go:()=>{settings(false);deskOn()}}]}]},
  {group:'Preferences',name:'Shortcuts',i:'keys',parts:[{rows:[['Search and commands','mK'],['New note','C'],['Today’s note','D'],['Tasks','T'],['Next note','J'],['Previous note','K'],['Toggle preview','mE'],['Find in a note','mF'],...(mac?[]:[['Find and replace','mH']]),['Switch theme',mac?'smL':'msL'],['Settings','m,'],['Show or hide the sidebar','['],...(mac?[]:[['Back','Alt ←'],['Forward','Alt →'],['Full screen','F11'],['Quit','mQ']])].map(([t,k])=>({t,k}))},
    {h:'While writing',rows:[['Add code, a table, a chart, an image or a date','/'],['Link to another note','[['],['Formula in a line','$x^2$'],['Undo','mZ'],['Redo',mac?'smZ':'msZ'],['Bold','mB'],['Italic','mI'],['Collapse or expand a section','m.'],['Leave a code block','mEnter']].map(([t,k])=>({t,k}))}]},
  {group:'Preferences',name:'Desktop app',i:'app',parts:[{rows:[
    ...(host.platform==='darwin'?[]:[{t:'Window buttons',d:'Automatic shows the lights, except on tiling window managers',opts:[['auto','Automatic'],['lights','Lights'],['none','None'],['system','System title bar']],def:'auto',get:()=>host.choice,set:v=>{host.choice=v;host.call('setPref','controls',v).catch(()=>toast('That couldn’t be changed. Try again.'))}}]),
    {t:'Keep running when closed',d:'Reminders only work while Codaro is running. '+(mac?'Quit it with Command Q':'Quit it with Ctrl Q'),sw:'bg',did:()=>host.call('setPref','background',conf.bg)},
    {t:'Open when you sign in',d:'Starts in the background, without a window',sw:'login',did:()=>host.call('setPref','login',conf.login).catch(()=>toast('That couldn’t be changed. Try again.'))}]},
    {h:'About',rows:[{t:'Codaro '+host.version,d:'Free and open source, under the GNU General Public License 3.0',txt:' '}]}]},
  {group:'Data',name:'Code repositories',i:'t-git-branch',parts:[{get rows(){return[...repos.map(r=>({t:esc(r.name),d:esc(r.path)+(r.ok?'':'. This folder isn’t there now'),btn:'Remove',go:()=>dropRepo(r.name)})),{t:'Add a repository',d:'Link notes to its code, and see when that code changes. Codaro only reads it, on this computer',btn:'Choose',go:()=>addRepo()}]}}]},
  {group:'Data',name:'Your notes',i:'data',parts:[{rows:[
    {t:'Notes folder',d:esc(host.folder),btn:'Open',go:()=>host.call('openFolder')},
    {t:'Use another folder',d:'Notes already in it are opened. Your current notes stay where they are',btn:'Choose',go:()=>host.call('pickFolder').catch(e=>toast('That folder can’t be used. Choose another one.'))},
    {t:'Git',get d(){return gitText()},btn:'Set up Git',get txt(){return gitI?.on===false&&gitI.can?'':' '},go:async()=>{try{await host.call('gitInit')}catch{toast('Git couldn’t be started here')}gitLook()}},
    {t:'Copy all notes',d:'Copies every note outside the trash as Markdown',btn:'Copy',go:copyAll,off:()=>![...notes.values()].some(n=>!n.trashed&&!isEmpty(n))},
    {t:'Import notes',d:'Markdown or text files, a backup, or a .zip from Obsidian or Notion',btn:'Import',go:()=>{settings(false);$('imp').click()},off:()=>!ready},
    {t:'Export all notes',get d(){return'A .zip with every note as Markdown, plus your images, tags and templates. '+(backupAt?'Last backup: '+fmtDate(new Date(backupAt)):'No backup yet')},btn:'Export',go:()=>exportAll(),off:()=>!live().length},
    {t:'Backup reminder',d:'A small message when it’s time to export your notes again',...pickConf('backup',[[0,'Off'],[7,'Every week'],[30,'Every month'],[90,'Every 3 months']],30)},
    {t:'Export dates',d:'An .ics file you can add to Google Calendar, Outlook or Apple Calendar',btn:'Export',go:()=>exportDates(),off:()=>!live().some(n=>n.due)},
    {t:'Empty trash',d:'Notes in the trash are deleted on their own after 7 days',btn:'Empty trash',red:true,off:()=>![...notes.values()].some(n=>inView(n,'trash')),go:()=>{settings(false);wipe([...notes.values()].filter(n=>inView(n,'trash')).map(n=>n.id))}}]},
    {h:'Delete everything',rows:[{t:'Delete all notes and tags',d:'Includes the trash and all images. This cannot be undone',btn:'Delete everything',red:true,off:()=>!loaded,go:()=>nuke()}]}]}];
async function copyAll(e){
  const all=live().sort((a,b)=>b.updated-a.updated).map(n=>(n.title?'# '+n.title+'\n\n':'')+n.body).join('\n\n---\n\n');
  try{await navigator.clipboard.writeText(all);e.textContent='Copied'}catch{e.textContent='Couldn’t copy'}
  setTimeout(()=>{e.textContent='Copy'},2000);
}
let setSec=0;
function drawSettings(){
  const q=$('setq').value.trim().toLowerCase(),keep=document.activeElement?.dataset?.r,top=$('setmain').scrollTop;let g='';
  $('setlinks').innerHTML=SETS.map((x,i)=>(x.group!==g?`<h3>${g=x.group}</h3>`:'')+`<button type="button" data-sec="${i}" aria-current="${!q&&i===setSec}">${svg(x.i)}${x.name}</button>`).join('');
  const row=(x,r)=>{
    const end=x.opts?(()=>{const v=x.get(),o=x.opts.find(o=>o[0]===v);return`<button type="button" class="dd" data-r="${r}" aria-haspopup="menu" aria-expanded="false" aria-label="${x.t}: ${o?o[1]:v+' px'}"><span>${o?o[1]:v+' px'}${v===x.def?' <i>(default)</i>':''}</span>${svg('down')}</button>`})()
      :x.sw?`<button type="button" class="sw" role="switch" data-r="${r}" aria-checked="${conf[x.sw]}" aria-label="${x.t}"></button>`
      :x.txt?'':x.k?`<kbd>${x.k==='mEnter'?key('m')+'Enter':key(x.k)}</kbd>`:`<button type="button" class="btn${x.red?' danger':''}" data-r="${r}"${x.off?.()?' disabled':''}>${x.btn}</button>`;
    return`<div class="set${x.k?' key':''}"><div><b>${x.t}</b>${x.d?`<small>${x.d}</small>`:''}</div>${end}</div>`};
  const page=(x,i)=>x.parts.map((p,j)=>{const rows=p.rows.map((y,k)=>[y,[i,j,k].join()]).filter(([y])=>!q||(y.t+' '+(y.d||'')+' '+x.name+' '+(p.h||'')).toLowerCase().includes(q));return rows.length?((q?`<h3>${x.name}${p.h?' · '+p.h:''}</h3>`:p.h?`<h3>${p.h}</h3>`:'')+`<div class="card">${rows.map(([y,r])=>row(y,r)).join('')}</div>`):''}).join('');
  $('setmain').innerHTML=q?`<h2>Results</h2>${SETS.map(page).join('')||'<p class="none">No settings match. Try another word.</p>'}`:`<h2>${SETS[setSec].name}</h2>${page(SETS[setSec],setSec)}`;
  $('setmain').scrollTop=top;if(keep)$('setmain').querySelector(`[data-r="${keep}"]`)?.focus({preventScroll:true});
}
function settings(on){
  if(on===$('settings').open)return;closeMenu();$('tip').hidden=true;$('gear').setAttribute('aria-expanded',on);
  if(!on){$('settings').close();return}
  $('setq').value='';gitLook();drawSettings();$('settings').showModal();$('setmain').scrollTop=0;matchMedia('(pointer:coarse)').matches?$('settings').focus():$('setq').focus();
}
$('gear').onclick=()=>settings(true);$('setx').onclick=()=>settings(false);
$('settings').onclose=()=>{closeMenu();document.body.append($('menu'));$('gear').setAttribute('aria-expanded','false')};
$('settings').onclick=e=>{if(e.target===$('settings'))settings(false)};
$('setq').oninput=()=>{drawSettings();$('setmain').scrollTop=0};
$('setmain').onscroll=()=>closeMenu();
$('setlinks').onclick=e=>{const b=e.target.closest('[data-sec]');if(!b)return;setSec=+b.dataset.sec;$('setq').value='';drawSettings();$('setmain').scrollTop=0;$('setlinks').querySelector('[aria-current=true]').focus()};
$('setmain').onclick=e=>{
  const b=e.target.closest('[data-r]');if(!b)return;const[i,j,k]=b.dataset.r.split(','),x=SETS[i].parts[j].rows[k];
  if(x.sw){conf[x.sw]=!conf[x.sw];b.setAttribute('aria-checked',conf[x.sw]);applyConf(true);x.did?.()}
  else if(x.opts){const r=b.getBoundingClientRect(),again={focus:()=>$('setmain').querySelector(`[data-r="${b.dataset.r}"]`)?.focus()};menu(x.opts.map(([v,t])=>({t:v===x.def?t+' (default)':t,on:v===x.get(),go:()=>{x.set(v);drawSettings();again.focus()}})),r.right,r.bottom+4,true,again);b.setAttribute('aria-expanded','true')}
  else x.go(b);
};
async function nuke(){
  settings(false);const ids=[...notes.keys()],real=[...notes.values()].filter(n=>!isEmpty(n)&&!expired(n)),bins=real.filter(n=>n.trashed).length;
  if(!await ask({h:'Delete everything?',p:`This deletes ${real.length===1?'your only note':`all ${real.length} notes`}${bins?` (${bins} in the trash)`:''} and all your tags and images. It cannot be undone. Type DELETE to confirm.`,value:'',ok:'Delete everything',red:true,check:v=>v.toUpperCase()==='DELETE'?'':'Type DELETE to confirm.'}))return;
  clearTimeout(timer);toast('Deleting everything…');
  const bad=await destroy([...new Set([...ids,...notes.keys()])],true);
  const tags=[...nodes.keys()];nodes.clear();T=LM=null;await Promise.all(tags.map(saveNode));
  if(col&&!bad)try{localStorage.removeItem(LOCAL);localStorage.removeItem(LOCALT)}catch{}
  await dropVersions();
  if(assets&&!bad)try{for(const a of(await assets.list()).assets)await assets.delete(a.id)}catch{}
  view='all';picking=false;if(!notes.has(cur))cur=null;draw();
  toast(bad||tags.some(id=>ndirty.has(id))?'Some items couldn’t be deleted. Try again.':'Everything was deleted');
}

/* tooltips */
let tipT=0;
const tipOff=()=>{clearTimeout(tipT);$('tip').hidden=true};
document.addEventListener('pointerover',e=>{
  if(e.pointerType==='touch')return;const b=e.target.closest?.('[data-tip]');tipOff();if(!b)return;
  tipT=setTimeout(()=>{if(!b.isConnected||!$('menu').hidden)return;const r=b.getBoundingClientRect();$('tip').innerHTML=esc(b.dataset.tip)+(b.dataset.tk?`<kbd>${key(b.dataset.tk)}</kbd>`:'');$('tip').hidden=false;const w=$('tip').offsetWidth,h=$('tip').offsetHeight;place($('tip'),r.left+r.width/2-w/2,r.bottom+h+8>innerHeight?r.top-h-6:r.bottom+6)},400)});
document.addEventListener('pointerdown',tipOff,true);document.addEventListener('keydown',tipOff,true);

/* tag suggestions, in the same menu style */
let sug=[],si=-1;
function suggest(){
  const n=notes.get(cur),t=$('tag');if(!n||!t||document.activeElement!==t){$('sug').hidden=true;sug=[];return}
  const q=t.value.trim().toLowerCase();
  sug=[...tree().values()].filter(x=>x.kind==='tag').map(x=>x.name).filter(x=>!n.tags.includes(x)&&x.toLowerCase().includes(q)).sort((a,b)=>a.localeCompare(b)).slice(0,8);si=-1;
  $('sug').innerHTML=sug.map((x,i)=>`<button type="button" role="option" tabindex="-1" id="sug${i}" data-i="${i}">${tagIcon(x)}<span>${esc(x)}</span></button>`).join('');
  t.setAttribute('aria-expanded',!!sug.length);t.removeAttribute('aria-activedescendant');
  if(!sug.length){$('sug').hidden=true;return}
  const r=t.getBoundingClientRect();place($('sug'),r.left,r.bottom+4);
}
const pick=i=>{si=i;[...$('sug').children].forEach((b,k)=>b.setAttribute('aria-selected',k===i));$('tag').setAttribute('aria-activedescendant','sug'+i)};
$('sug').addEventListener('pointerdown',e=>{e.preventDefault();const b=e.target.closest('[data-i]');if(b){$('tag').value=sug[b.dataset.i];addTag();$('tag').focus()}});
$('tags').addEventListener('focusin',suggest);$('tags').addEventListener('input',suggest);
$('tags').addEventListener('focusout',()=>{$('sug').hidden=true});$('scroll').addEventListener('scroll',()=>{$('sug').hidden=true});
$('back').onclick=()=>{flush();leave();cur=null;draw()};
$('pin').onclick=pin;$('trash').onclick=()=>bin();
$('restore').onclick=()=>{const id=cur;view='all';recover([id])};
$('purge').onclick=()=>wipe([cur]);
const copy=async n=>{try{await navigator.clipboard.writeText((n.title?'# '+n.title+'\n\n':'')+n.body);toast('Copied as Markdown')}catch{toast('Couldn’t copy. Try again.')}};

document.querySelectorAll('[data-mode-btn]').forEach(b=>b.onclick=()=>setMode(b.dataset.modeBtn));
document.querySelectorAll('[data-set-theme]').forEach(b=>b.onclick=()=>setTheme(b.dataset.setTheme));applyTheme();
$('title').addEventListener('input',e=>{const n=notes.get(cur);if(!n)return;if(/\n/.test(e.target.value))e.target.value=e.target.value.replace(/\n+/g,' ');n.title=e.target.value;snap(stepOf(e));touch(n);grow();lists()});
$('title').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();if(mode==='read')setMode('write');focusBody()}});
$('tags').addEventListener('keydown',e=>{if(e.target.id!=='tag'||e.isComposing)return;const n=notes.get(cur);if((e.key==='ArrowDown'||e.key==='ArrowUp')&&sug.length&&!$('sug').hidden){e.preventDefault();const d=e.key==='ArrowDown'?1:-1;pick(si<0?(d>0?0:sug.length-1):(si+d+sug.length)%sug.length)}else if(e.key==='Enter'||e.key===','){if(e.key==='Enter'&&si>=0)e.target.value=sug[si];e.preventDefault();addTag();$('tag').focus()}else if(e.key==='Backspace'&&!e.target.value&&n.tags.length){n.tags=n.tags.slice(0,-1);touch(n);tags(n);lists();$('tag').focus()}});
$('tags').addEventListener('focusout',e=>{if(e.target.id==='tag'&&e.target.value.trim()&&e.target.isConnected)setTimeout(()=>{if($('tag')?.value.trim())addTag()})});
$('tags').addEventListener('click',e=>{const b=e.target.closest('[data-untag]');if(!b)return;const n=notes.get(cur);n.tags=n.tags.filter(t=>t!==b.dataset.untag);touch(n);tags(n);lists();$('tag')?.focus()});
$('view').addEventListener('change',e=>{const i=e.target.dataset.line;if(i==null)return;const n=notes.get(cur),L=n.body.split('\n');L[i]=L[i].replace(/\[[ xX]\]/,e.target.checked?'[x]':'[ ]');n.body=L.join('\n');snap();touch(n);rows()});

/* one way to change text, whatever kind of box the cursor is in */
const put=(a,b,s)=>{const t=act();if(t.edit){t.focus();t.edit(a,b,s);return}t.focus();t.setSelectionRange(a,b);let ok=false;try{ok=s?document.execCommand('insertText',false,s):document.execCommand('delete')}catch{}if(!ok){t.setRangeText(s,a,b,'end');t.dispatchEvent(new Event('input',{bubbles:true}))}};
const wrap=(l,r=l,ph='')=>{const t=act(),a=t.selectionStart,b=t.selectionEnd,V=t.value,n=l.length;
  if(l===r&&V.slice(a-n,a)===l&&V.slice(b,b+n)===r&&!(l==='*'&&(V.slice(a-2,a)==='**')!==(V.slice(a-3,a)==='***'))){put(a-n,b+n,V.slice(a,b));t.setSelectionRange(a-n,b-n);return} // already marked: take it off
  const s=t.value.slice(a,b)||ph;put(a,b,l+s+r);t.setSelectionRange(a+l.length,a+l.length+s.length)};
const lines=pre=>{const t=act(),v=t.value,a=v.lastIndexOf('\n',t.selectionStart-1)+1;let b=v.indexOf('\n',t.selectionEnd);if(b<0)b=v.length;const L=v.slice(a,b).split('\n'),on=L.every(x=>x.startsWith(pre));const s=L.map(x=>on?x.slice(pre.length):pre+x.replace(/^(#{1,3} |> |[-*] (\[[ xX]\] )?|\d+\. )/,'')).join('\n');put(a,b,s);t.setSelectionRange(a+s.length,a+s.length)};
/* one code button: a few selected words become inline code, anything else a code block */
function codeBtn(){const t=act(),v=t.value.slice(t.selectionStart,t.selectionEnd);t.matches('.cell')||v.trim()&&!v.includes('\n')?wrap('`'):addCode()}
const FMT=[['Heading','head',()=>lines('## ')],['Bold','bold',()=>wrap('**')],['Italic','ital',()=>wrap('*')],['Bulleted list','list',()=>lines('- ')],['Checklist','check',()=>lines('- [ ] ')],['Quote','quote',()=>lines('> ')],['Code','code',codeBtn],['Table','table',()=>addTable()],['Image','image',()=>$('files').click()],['Date','date',()=>pickDate()],['Link','link',()=>wrap('[','](https://)','text')],['Link to note','nlink',()=>put(act().selectionStart,act().selectionEnd,'[[')],['Chart','bars',()=>addChart()],['Formula','fx',mathBtn],['Diagram','dia',()=>addDia()]];
$('fmt').innerHTML=`<button class="icon" type="button" data-u="-1" aria-label="Undo" data-tip="Undo" data-tk="mZ" disabled>${svg('undo')}</button><button class="icon" type="button" data-u="1" aria-label="Redo" data-tip="Redo" data-tk="${mac?'smZ':'msZ'}" disabled>${svg('redo')}</button>`+FMT.map((f,i)=>`<button class="icon" type="button" data-f="${i}" aria-label="${f[0]}" data-tip="${f[0]}"${{Bold:' data-tk="mB"',Italic:' data-tk="mI"'}[f[0]]||''}>${svg(f[1])}</button>`).join('')+'<span id="count"></span>';applyConf();
$('fmt').addEventListener('mousedown',e=>e.preventDefault());
$('fmt').onclick=e=>{const u=e.target.closest('[data-u]');if(u){timeTravel(+u.dataset.u);return}const b=e.target.closest('[data-f]');if(!b)return;const f=FMT[b.dataset.f],t=act();if(t.closest('.snip,.mth')||t.matches('.cell')&&!/^(Bold|Italic|Code|Date|Link|Link to note|Formula)$/.test(f[0]))return;f[2]()};
$('body').addEventListener('keydown',e=>{
  if(e.isComposing)return; const t=e.target, k=e.key.toLowerCase();if(t.matches('.cell')){if(cmdKey(e)||cellKey(e,t))return}const pc=t.closest('.pic,.chart');if(pc){picKey(e,pc);return}if(!t.matches('textarea,.txt,.cell')||!t.matches('.cell')&&(cmdKey(e)||segKey(e,t)))return;
  if((e.metaKey||e.ctrlKey)&&!e.shiftKey&&!e.altKey&&(k==='b'||k==='i')){e.preventDefault();wrap(k==='b'?'**':'*');return}
  if(e.key==='Enter'&&!e.shiftKey&&t.selectionStart===t.selectionEnd){ // continue lists
    const p=t.selectionStart,a=t.value.lastIndexOf('\n',p-1)+1,m=t.value.slice(a,p).match(/^(\s*)([-*]|\d+\.|>)( \[[ xX]\])? (.*)$/);
    if(!m)return; e.preventDefault();
    if(!m[4].trim())put(a,p,'');
    else put(p,p,'\n'+m[1]+(/\d/.test(m[2])?parseInt(m[2])+1+'.':m[2])+(m[3]?' [ ]':'')+' ');
  }
});
$('scroll').addEventListener('click',e=>{if(mode==='write'&&(e.target===$('scroll')||e.target===$('body'))){const t=[...$('body').querySelectorAll('.txt')].pop();t?.focus();t?.setSelectionRange(t.value.length,t.value.length)}});

/* ---------- search and commands ---------- */
let hits=[], sel=0;
const cmds=()=>[...TPL.map(t=>({t:'New: '+t[0].toLowerCase(),i:t[1],k:t===TPL[0]?'C':'',go:()=>create(t)})),...tpls().map(t=>({t:'New: '+name(t),i:'tpl',go:()=>useTpl(t)})),{t:'Today’s note',i:'daily',k:'D',go:()=>today()},{t:'New tag',i:'tag',go:()=>addTagNode()},...(cur&&!fixed(notes.get(cur))?[{t:'Link code from a repository',i:'t-git-branch',go:()=>linkCode(null,palAt)}]:[]),{t:'Review linked code',i:'t-git-branch',go:()=>goto('stale')},{t:'Open tasks',i:'tasks',k:'T',go:()=>goto('tasks')},{t:'Open calendar',i:'cal',go:()=>goto('cal')},...(roomy()?[{t:'Open a note beside',i:'cols',go:pickBeside}]:[]),{t:'Open graph',i:'graph',go:()=>goto('graph')},{t:'Open templates',i:'tpl',go:()=>goto('tpl')},{t:'Browse template library',i:'lib',go:()=>openLib()},{t:'Import notes',i:'load',go:()=>$('imp').click()},{t:'Export all notes',i:'save',go:()=>exportAll()},{t:'Settings',i:'gear',k:'m,',go:()=>settings(true)},{t:document.documentElement.dataset.mode==='dark'?'Switch to light theme':'Switch to dark theme',i:'sun',k:mac?'smL':'msL',go:toggleTheme},
  ...(cur&&!notes.get(cur).trashed?[{t:notes.get(cur).pinned?'Unpin this note':'Pin this note',i:'pin',go:pin},{t:'Set a deadline or event',i:'flag',go:()=>dueOpen()},...(hasHeads()?[{t:'Collapse all sections',i:'folds',go:()=>foldEvery(true)},{t:'Expand all sections',i:'unfolds',go:()=>foldEvery(false)}]:[]),...(notes.get(cur).tpl?[]:[{t:'Save this note as a template',i:'tpl',go:()=>saveTpl(cur)}]),{t:'Find in this note',i:'find',k:'mF',go:()=>fOpen(false)},{t:'Find and replace in this note',i:'replace',k:mac?'':'mH',go:()=>fOpen(true)},{t:'Version history',i:'hist',go:()=>openHistory(cur)},{t:'Export this note as PDF',i:'pdf',go:()=>openPdf(cur)},{t:'Export this note as Markdown',i:'save',go:()=>exportNote(cur)},{t:conf.outline?'Hide outline':'Show outline',i:'outline',go:toggleOutline},{t:mode==='read'?'Write':'Preview this note',i:'note',k:'mE',go:()=>setMode(mode==='read'?'write':'read')},{t:'Move this note to trash',i:'trash',go:()=>bin()}]:[])];
const hl=(s,q)=>{const i=q?s.toLowerCase().indexOf(q):-1;return i<0?esc(s):esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+q.length))+'</mark>'+esc(s.slice(i+q.length))};
function search(){
  drawFilters();
  const q=$('q').value.trim().toLowerCase();
  const F=qOn(),found=[...notes.values()].filter(n=>!n.trashed&&!n.tpl&&!isEmpty(n)&&qPass(n)&&(!q||(n.title+'\n'+n.body.replace(/\(asset:[^)]*\)|<!-- totals: .* -->/g,'')+'\n'+n.tags.join(' ')).toLowerCase().includes(q)))
    .sort((a,b)=>(q?name(b).toLowerCase().includes(q)-name(a).toLowerCase().includes(q):0)||b.updated-a.updated).slice(0,F?200:q||palPick?30:5)
    .map(n=>{const p=plain(n),i=q?p.toLowerCase().indexOf(q):-1,from=Math.max(0,i-30);return{t:name(n),s:(from?'…':'')+p.slice(from,from+110),i:n.pinned?'pin':'note',go:()=>{if(palPick){palPick(n.id);return}if(!inView(n))view='all';open(n.id)}}});
  const places=q&&!F&&!palPick?flat().filter(([x])=>x.name.toLowerCase().includes(q)).slice(0,8).map(([x])=>({t:x.name,s:x.up?path(x.key):'',g:x.name,i:x.kind,go:()=>goto(x.key)})):[];
  hits=[...found,...places,...(q&&!F&&!palPick?finds().filter(d=>d.name.toLowerCase().includes(q)).map(d=>({t:d.name,s:'Saved search',i:'filter',go:()=>goto('find:'+d.id)})):[]),...(F||palPick?[]:cmds()).filter(c=>!q||c.t.toLowerCase().includes(q))];sel=0;
  $('hits').innerHTML=hits.map((h,i)=>`<button type="button" role="option" id="hit${i}" tabindex="-1" data-i="${i}">${h.g?tagIcon(h.g):svg(h.i)}<div><b>${hl(h.t,q)}</b>${h.s?`<small>${hl(h.s,q)}</small>`:''}</div>${h.k?`<kbd>${key(h.k)}</kbd>`:''}</button>`).join('')||`<p class="none">${F?'No notes match these filters.':'Nothing matches. Try another word.'}</p>`;
  mark();
}
const mark=()=>{[...$('hits').querySelectorAll('button')].forEach((b,i)=>{b.setAttribute('aria-selected',i===sel);if(i===sel)b.scrollIntoView({block:'nearest'})});$('q').setAttribute('aria-activedescendant',hits.length?'hit'+sel:'')};
const run=i=>{const h=hits[i];if(!h)return;const p=palPick;$('pal').close();palPick=p;h.go();palPick=null};
let palPick=null,palEdit=null;
const typing=()=>/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||document.activeElement.isContentEditable;
let palAt=null;const caret=()=>{const t=cur&&act();return t?{s:t.dataset.s,a:t.selectionStart,b:t.selectionEnd}:null}; // a window that opens and closes can move the cursor, so its place is kept
const palette=o=>{if($('pal').open)return;palAt=caret();settings(false);palPick=o?.go||null;const d=o?.edit&&nodes.get(o.edit);palEdit=d?d.id:null;$('q').value=d?d.q.text:'';$('q').placeholder=o?.h||'Search notes or run a command';qf=d?{...d.q,has:new Set(d.q.has)}:{tag:'',updated:'',created:'',has:new Set()};drawFilters();$('pal').showModal();search();$('q').focus()};
$('find').onclick=()=>palette();$('q').oninput=search;
$('q').onkeydown=e=>{if(e.isComposing)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+hits.length)%(hits.length||1);mark()}else if(e.key==='Enter'){e.preventDefault();run(sel)}};
$('hits').onclick=e=>{const b=e.target.closest('[data-i]');if(b)run(+b.dataset.i)};
$('hits').onpointermove=e=>{const b=e.target.closest('[data-i]');if(b&&+b.dataset.i!==sel){sel=+b.dataset.i;mark()}};
$('pal').onclick=e=>{if(e.target===$('pal'))$('pal').close()};

addEventListener('keydown',e=>{
  if(e.isComposing||$('ask').open)return; const k=e.key.toLowerCase(), mod=e.metaKey||e.ctrlKey;
  if(mod&&k==='k'){e.preventDefault();$('pal').open?$('pal').close():palette();return}
  if($('pal').open)return;
  if(mod&&e.key===','){e.preventDefault();settings(!$('settings').open);return}
  if($('settings').open||$('hist').open||$('pdfd').open||$('lib').open)return;
  if(mod&&cur&&!e.shiftKey&&(k==='f'||k==='h'&&!mac)){e.preventDefault();fOpen(k==='h'||mac&&e.altKey?true:fOn?null:false);return}
  if(mod&&k==='.'&&cur&&mode!=='read'){e.preventDefault();foldHere();return}
  if(mod&&k==='e'){e.preventDefault();setMode(mode==='read'?'write':'read');return}
  if(mod&&e.shiftKey&&k==='l'){e.preventDefault();toggleTheme();return}
  if(mod&&k==='s'){e.preventDefault();flush();return}
  if(e.key==='Escape'&&fOn&&$('cmd').hidden){fClose(true);return}
  if(e.key==='Escape'&&!picking&&typing()){document.activeElement.blur();return}
  if(e.key==='Escape'&&picking){setPicking(false);return}
  if(picking&&!typing()){if(mod&&k==='a'){e.preventDefault();shown().forEach(n=>picked.add(n.id));rows();return}if(e.key==='Delete'&&picked.size){e.preventDefault();view==='trash'?wipe([...picked]):bulkTo([...picked],'trash');return}}
  if(mod||e.altKey||typing())return;
  if(k==='c'){e.preventDefault();create()}
  else if(k==='d'){e.preventDefault();today()}
  else if(k==='t'){e.preventDefault();goto('tasks')}
  else if(k==='/'){e.preventDefault();palette()}
  else if(k==='j'||k==='k'||((e.key==='ArrowDown'||e.key==='ArrowUp')&&$('rows').contains(document.activeElement))){
    const a=shown();if(!a.length)return;e.preventDefault();const i=a.findIndex(n=>n.id===cur),d=k==='j'||e.key==='ArrowDown'?1:-1;
    open(a[i<0?0:Math.max(0,Math.min(a.length-1,i+d))].id);$('rows').querySelector('[aria-current=true]')?.focus()}
});
addEventListener('pointerdown',()=>{document.documentElement.dataset.ptr=''},true);addEventListener('keydown',e=>{if(/^(Tab|Arrow)/.test(e.key))delete document.documentElement.dataset.ptr},true);
addEventListener('pagehide',()=>{followName();flush()});document.addEventListener('visibilitychange',()=>{if(document.hidden){followName();flush()}});
let w=0;const ro=new ResizeObserver(()=>{const x=$('scroll').clientWidth;if(x&&x!==w){w=x;grow()}});ro.observe($('scroll'));
document.fonts?.ready.then(grow);
setInterval(()=>{if(drag?.on)return;rows();sweep()},60000);

/* ---------- deadlines and events: note.due 'YYYY-MM-DD', note.time 'HH:MM' or '', note.kind, note.done ---------- */
const live=()=>[...notes.values()].filter(n=>!n.trashed&&!n.tpl&&!isEmpty(n)), iso=DF.iso, addDays=(d,k)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+k), clock=()=>nowTime();
/* The dates a note falls on, from its own date up to `to`. Monthly and yearly keep the original day where the month is long enough. */
function occs(n,from,to){
  if(!n.repeat)return n.due>=from&&n.due<=to?[n.due]:[];
  const s=readDate(n.due),out=[],day=n.rday||s.getDate();
  for(let k=0,d=s;k<6000;k++){
    const y=s.getFullYear(),m=s.getMonth(),mon=j=>new Date(y,m+j,Math.min(day,new Date(y,m+j+1,0).getDate()));
    if(k)d={daily:()=>addDays(s,k),weekdays:()=>{let x=addDays(d,1);while(x.getDay()%6===0)x=addDays(x,1);return x},weekly:()=>addDays(s,7*k),biweekly:()=>addDays(s,14*k),monthly:()=>mon(k),yearly:()=>mon(12*k)}[n.repeat]();
    const i=iso(d);if(i>to)break;if(i>=from)out.push(i);
  }
  return out;
}
const occFrom=(n,from)=>{for(const span of[40,400,2000]){const a=occs(n,from,iso(addDays(readDate(from),span)));if(a.length)return a[0]}return n.due};
/* the date that counts now: a repeating event is always its next one */
const nowDue=n=>n.repeat&&n.kind==='event'&&n.due<iso(new Date())?occFrom(n,iso(new Date())):n.due;
const setDue=(n,d)=>{n.due=d;n.rday=+d.slice(8)};
function dueKey(n){return n.due?nowDue(n)+(n.time||'00:00'):'9'}
/* red on the day or late, orange within three days */
function dueState(n){
  if(!n.due)return'';if(n.kind==='event')return n.repeat?'':n.due<iso(new Date())||n.due===iso(new Date())&&n.time&&n.time<clock()?'past':'';
  if(n.done)return'done';const t=iso(new Date());
  return n.due<t||n.due===t&&n.time&&n.time<clock()?'over':n.due===t?'today':n.due<=iso(addDays(new Date(),3))?'soon':'';
}
function dueText(n){
  const D=nowDue(n),d=readDate(D),t=new Date(),k=D===iso(t)?'Today':D===iso(addDays(t,1))?'Tomorrow':D===iso(addDays(t,-1))?'Yesterday':MON[d.getMonth()]+' '+d.getDate()+(d.getFullYear()!==t.getFullYear()?', '+d.getFullYear():'');
  return k+(n.time?', '+n.time:'');
}
function when(n){
  const f=$('when').contains(document.activeElement)?document.activeElement.dataset.w:null;
  $('when').innerHTML=!n.due?(n.trashed||n.tpl?'':`<button type="button" class="add" data-w="open" aria-haspopup="dialog">${svg('flag')}Add deadline or event</button>`)
    :`<button type="button" class="${dueState(n)}" data-w="open" aria-haspopup="dialog"${n.trashed?' disabled':''}>${svg(n.kind==='event'?'clock':'flag')}${n.kind==='event'?'':n.done?'Done · ':dueState(n)==='over'?'Overdue · ':'Due '}${dueText(n)}${n.repeat?svg('rep'):''}</button>`+(n.kind==='deadline'&&!n.trashed?`<button type="button" data-w="done" aria-pressed="${n.done}">${svg('done')}${n.done?'Reopen':'Mark done'}</button>`:'');
  if(f)$('when').querySelector(`[data-w="${f}"]`)?.focus({preventScroll:true});
}
$('when').onclick=e=>{const b=e.target.closest('[data-w]'),n=notes.get(cur);if(!b||!n)return;if(b.dataset.w==='done')finish(n);else dueOpen()};
/* a repeating deadline moves on to its next date instead of staying done */
function finish(n){
  if(!n.repeat){n.done=!n.done;dated(n);return}
  const was={due:n.due,rday:n.rday},t=iso(new Date()),next=iso(addDays(readDate(n.due),1)),keep=n.rday||+n.due.slice(8);n.rday=keep;n.due=occFrom(n,next>t?next:t);const id=n.id;dated(n);
  toast('Done. Next: '+dueText(n),()=>{const y=notes.get(id);if(y){Object.assign(y,was);touch(y,false);draw()}});
}
const dated=n=>{hushPast(n);touch(n,false);if(n.id===cur)when(n);lists()};
let dueM=null;
function dueAt(){ // the picker stays with its button while the note scrolls
  const b=$('when').querySelector('[data-w=open]'),r=b?.getBoundingClientRect(),s=$('scroll').getBoundingClientRect();if(!r)return;if(!$('duep').hidden&&performance.now()-dueT>600&&(r.bottom<s.top||r.top>s.bottom)){$('duep').hidden=true;return}place($('duep'),r.left,r.bottom+6)}
let dueT=0;
function dueOpen(){
  const n=notes.get(cur);if(!n||n.trashed)return;const b=$('when').querySelector('[data-w=open]');b.scrollIntoView({block:'nearest'});
  dueT=performance.now();dueM=n.due?readDate(n.due):new Date();dueDraw();dueAt();($('duep').querySelector('[aria-selected=true]')||$('duep').querySelector('.quick button')).focus({preventScroll:true});
}
function dueDraw(){
  const n=notes.get(cur),t=new Date(),q=[['Today',iso(t)],['Tomorrow',iso(addDays(t,1))],['Next week',iso(addDays(t,(8-t.getDay())%7||7))]];
  $('duep').innerHTML=`<div class="tabs" role="group" aria-label="Type"><button type="button" data-k="deadline" aria-pressed="${n.kind!=='event'}">Deadline</button><button type="button" data-k="event" aria-pressed="${n.kind==='event'}">Event</button></div><div class="quick">${q.map(([a,d])=>`<button type="button" data-q="${d}">${a}</button>`).join('')}</div><div id="dueg">${pickGrid(dueM,n.due)}</div><div class="foot"><span>Time</span><div class="tf" role="group" aria-label="Time">${[['h','Hour',n.time.slice(0,2),23],['m','Minute',n.time.slice(3),59]].map(([k,l,v,x])=>`<input id="du${k}" type="text" inputmode="numeric" role="spinbutton" aria-label="${l}" aria-valuemin="0" aria-valuemax="${x}" value="${v}" placeholder="––" autocomplete="off">`).join('<b>:</b>')}<button type="button" class="tx0" data-notime aria-label="Clear time"${n.time?'':' hidden'}>${svg('x')}</button><div class="stp"><button type="button" tabindex="-1" data-step="1" aria-label="Increase">${svg('down')}</button><button type="button" tabindex="-1" data-step="-1" aria-label="Decrease">${svg('down')}</button></div></div><button type="button" data-x${n.due?'':' hidden'}>Remove</button></div><div class="opt"><span>Repeat</span><button type="button" class="dd" data-o="repeat" aria-haspopup="menu"><span>${REPEAT[n.repeat]}</span>${svg('down')}</button></div><div class="opt"><span>Reminder</span><button type="button" class="dd" data-o="remind" aria-haspopup="menu"><span>${remindText(n.remind,n.time)}</span>${svg('down')}</button></div>`;
}
/* 14:30, 9, 9am, 2:15 pm, 14h30 */
function parseTime(v){const m=v.trim().toLowerCase().match(/^(\d{1,2})(?:[:h.](\d{2})?)?\s*(am|pm)?$/);if(!m)return null;let h=+m[1];const k=+(m[2]||0);if(m[3]){if(h<1||h>12)return null;h=h%12+(m[3]==='pm'?12:0)}return h<24&&k<60?pad(h)+':'+pad(k):null}
/* time field in the macOS style: hour and minute are separate parts; typing fills one and moves to the next, arrows and the stepper change the active one */
const tShow=()=>{const n=notes.get(cur);if(!n)return;for(const[i,v]of[['duh',n.time.slice(0,2)],['dum',n.time.slice(3)]])$(i).value=v};
function setTime(t){
  const n=notes.get(cur);if(!n||t===n.time)return;n.time=t;
  if(t&&!n.due){setDue(n,iso(new Date()));dueM=new Date();$('dueg').innerHTML=pickGrid(dueM,n.due);$('duep').querySelector('[data-x]').hidden=false}
  $('duep').querySelector('[data-notime]').hidden=!t;dated(n);
}
const tPart=(h,m)=>setTime(pad(h)+':'+pad(m)), tNow=()=>{const[h,m]=notes.get(cur).time.split(':');return[+h||0,+m||0]};
let tSeg='duh';
const tGo=id=>{$(id).focus();$(id).select()};
function tStep(d){
  if(!notes.get(cur).time){tPart((new Date().getHours()+1)%24,0)}
  else{const[h,m]=tNow();tSeg==='duh'?tPart((h+d+24)%24,m):tPart(h,(m+d+60)%60)}
  tShow();tGo(tSeg);
}
$('duep').addEventListener('focusin',e=>{if(/^du[hm]$/.test(e.target.id)){tSeg=e.target.id;e.target.select()}});
$('duep').addEventListener('mousedown',e=>{if(/^du[hm]$/.test(e.target.id)){e.preventDefault();tShow();tGo(e.target.id)}}); // the whole part is always selected, never a caret inside it
$('duep').addEventListener('focusout',e=>{if(/^du[hm]$/.test(e.target.id)&&!$('duep').hidden)tShow()});
$('duep').addEventListener('input',e=>{
  const i=e.target,hour=i.id==='duh';if(!/^du[hm]$/.test(i.id))return;
  const raw=i.value,[h,m]=tNow(),whole=/[:h.]|am|pm/i.test(raw)||/^\d{3,4}$/.test(raw)?parseTime(raw.replace(/^(\d{1,2})(\d{2})$/,'$1:$2')):null;
  if(whole&&/\d{2}$|m$/i.test(raw)){setTime(whole);tShow();tGo('dum');return}
  const jump=hour&&/^\d{1,2}[:.h ]$/.test(raw),v=raw.replace(/\D/g,'').slice(-2);
  if(!v){if(!raw){setTime('');tShow()}else{tShow();i.select()}return}
  if(hour){
    const x=+v>23?+v[1]:+v;tPart(x,m);if(v.length===2||x>2||jump){tShow();tGo('dum')}else i.value=v;
  }else{const x=+v>59?+v[1]:+v;tPart(h,x);if(v.length===2||x>5){tShow();i.select()}else i.value=v}
});
function timeKey(e){
  const i=e.target,k=e.key;if(!/^du[hm]$/.test(i.id))return false;const stop=()=>{e.preventDefault();return true};
  if(k==='ArrowUp'||k==='ArrowDown'){tStep(k==='ArrowUp'?1:-1);return stop()}
  if(k==='ArrowLeft'||k==='ArrowRight'){tShow();tGo(k==='ArrowLeft'?'duh':'dum');return stop()}
  if(k===':'||k==='.'){tShow();tGo('dum');return stop()}
  if(k==='Backspace'||k==='Delete'){setTime('');tShow();tGo('duh');return stop()}
  return false;
}
let tHold=0;const tStop=()=>{clearTimeout(tHold);tHold=0};
$('duep').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-step]');if(!b||e.button)return;e.preventDefault();const d=+b.dataset.step,go=w=>{tStep(d);tHold=setTimeout(()=>go(70),w)};go(400)}); // hold to keep going
$('duep').addEventListener('mousedown',e=>{if(e.target.closest('[data-step]'))e.preventDefault()});
for(const ev of['pointerup','pointercancel','blur'])addEventListener(ev,tStop);
$('duep').onclick=e=>{
  const n=notes.get(cur),b=e.target.closest('button');if(!b||!n)return;const D=b.dataset;
  if(D.step){if(!e.detail)tStep(+D.step);return} // screen readers click without a pointer
  if(D.o){const r=b.getBoundingClientRect(),again={focus:()=>$('duep').querySelector(`[data-o="${D.o}"]`)?.focus()},opts=D.o==='repeat'?Object.entries(REPEAT):[-1,0,10,60,1440].map(v=>[v,remindText(v,n.time)]);
    menu(opts.map(([v,t])=>({t,on:v===n[D.o],go:()=>{n[D.o]=v;if(!n.due)setDue(n,iso(new Date()));if(v&&D.o==='repeat')n.done=false;dated(n);dueDraw();again.focus()}})),r.right,r.bottom+4,true,again);return}
  if('notime'in D){setTime('');tShow();tGo('duh');return}
  if(D.m){dueM=new Date(dueM.getFullYear(),dueM.getMonth()+ +D.m,1);dueDraw();$('duep').querySelector(`[data-m="${D.m}"]`).focus();return}
  if(D.k){n.kind=D.k;if(n.due)dated(n);dueDraw();$('duep').querySelector(`[data-k="${D.k}"]`).focus();return}
  if('x'in D){n.due=n.time=n.repeat='';n.done=false;dated(n);$('duep').hidden=true;$('when').querySelector('button').focus();return}
  const d=D.d||D.q;if(!d)return;setDue(n,d);n.done=false;dated(n);dueM=readDate(d);dueDraw();$('duep').querySelector('[aria-selected=true]')?.focus();
};
$('duep').onkeydown=e=>{
  e.stopPropagation();if(timeKey(e))return;if(e.key==='Escape'||e.key==='Enter'&&/^du[hm]$/.test(e.target.id)){e.preventDefault();$('duep').hidden=true;$('when').querySelector('button')?.focus();return}
  const k={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key],c=e.target.dataset?.d;if(!k||!c)return;e.preventDefault();
  const x=addDays(readDate(c),k);if(x.getMonth()!==dueM.getMonth()||x.getFullYear()!==dueM.getFullYear()){dueM=x;dueDraw()}$('duep').querySelector(`[data-d="${iso(x)}"]`)?.focus();
};

/* ---------- reminders: while the page is open they show in it, and as system notifications in the installed app ---------- */
const remindText=(v,time)=>v<0?'Never':v===1440?'1 day before':!time?'On the day, 09:00':v===0?'At the time':v===10?'10 minutes before':'1 hour before';
const remindAt=(n,d)=>{const x=readDate(d),[h,m]=(n.time||'09:00').split(':');x.setHours(+h,+m,0,0);return+x-(n.time||n.remind===1440?n.remind*6e4:0)};
let told={},toldAt=Date.now(),ringing=[],desk=null;
try{const x=JSON.parse(localStorage.getItem('notes-reminded')||'null');if(x&&typeof x==='object'){told=x.told||{};toldAt=+x.at||toldAt}}catch{}
const keepTold=()=>{for(const k in told)if(k!=='zzz'&&loaded&&!notes.has(k))delete told[k];try{localStorage.setItem('notes-reminded',JSON.stringify({told,at:Date.now()}))}catch{}};
function hushPast(n){told[n.id]=Date.now();if(told.zzz)delete told.zzz[n.id];ringing=ringing.filter(x=>x!==n.id);drawRing();keepTold()} // setting a date never rings for a moment already gone
function ring(){
  if(!loaded||slow)return;const now=Date.now(),a=iso(addDays(new Date(),-8)),b=iso(addDays(new Date(),2)),fresh=[];
  for(const n of live()){
    if(!n.due||n.remind<0||n.kind!=='event'&&n.done)continue;const from=told[n.id]??toldAt;
    const t=(n.kind==='event'?occs(n,a,b):n.due>=a&&n.due<=b?[n.due]:[]).map(d=>remindAt(n,d)).filter(t=>t<=now&&t>from).pop();
    if(!t)continue;told[n.id]=now;if(!ringing.includes(n.id)){ringing.push(n.id);fresh.push(n)}
  }
  for(const[id,t]of Object.entries(told.zzz||{}))if(t<=now){delete told.zzz[id];const n=notes.get(id);if(n&&!n.trashed&&n.due&&!ringing.includes(id)){ringing.push(id);fresh.push(n)}} // snoozed
  keepTold();if(!fresh.length)return;drawRing();
  desk?.notification?.show({id:fresh[0].id,body:(fresh.length===1?`${name(fresh[0])} · ${dueText(fresh[0])}`:`${fresh.length} reminders: ${fresh.map(name).join(', ')}`).slice(0,290)}).catch(()=>{});
}
function drawRing(){
  ringing=ringing.filter(id=>{const n=notes.get(id);return n&&!n.trashed&&n.due});$('rem').hidden=!ringing.length;
  $('rem').innerHTML=(ringing.length>1?`<header><span>${ringing.length} reminders</span><button type="button" class="btn" data-r2="all">Dismiss all</button></header>`:'')+ringing.map(id=>{const n=notes.get(id);return`<div data-n="${esc(id)}"><b>${svg('bell')}<span>${esc(name(n))}</span><button type="button" class="icon" data-r2="off" aria-label="Dismiss">${svg('x')}</button></b><p>${n.kind==='event'?'':'Due '}${dueText(n)}</p><div class="acts"><button type="button" class="btn" data-r2="open">Open</button>${n.kind==='event'?'':'<button type="button" class="btn" data-r2="done">Mark done</button>'}<button type="button" class="btn" data-r2="snooze">In 10 minutes</button></div></div>`}).join('');
}
$('rem').onclick=e=>{
  const b=e.target.closest('[data-r2]');if(!b)return;if(b.dataset.r2==='all'){ringing=[];drawRing();return}const id=b.closest('[data-n]').dataset.n,n=notes.get(id),k=b.dataset.r2;ringing=ringing.filter(x=>x!==id);
  if(k==='snooze'){(told.zzz??={})[id]=Date.now()+6e5;keepTold()}else if(k==='open'&&n){if(!inView(n)||full(view))view='all';open(id)}else if(k==='done'&&n&&!n.done)finish(n);
  drawRing();
};
setInterval(()=>ring(),15000);
async function deskOn(){ // from a click: ask for notifications in the app, or offer to install it
  if(desk?.notification){const s=await desk.permissions.request(['notifications']).catch(()=>null);if(s?.notifications==='granted'){desk.notification.show({body:'Reminders from Codaro will look like this.'}).catch(()=>{})}else if(s?.notifications==='denied')desk.permissions.manage().catch(()=>{});else toast('Notifications aren’t available in this window');return}
}
function appIcon(){ // the Codaro icon, drawn from its vector source
  const make=()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.scale(.25,.25);x.lineWidth=44;x.lineJoin='round';return[c,x]},[c,x]=make(),[c2,y]=make();
  const fill=(k,a,stops)=>{const g=k.createLinearGradient(...a);stops.forEach(([o,v])=>g.addColorStop(o,v));return g},sheet=(k,d,g)=>{const p=new Path2D(d);k.fillStyle=k.strokeStyle=g;k.fill(p);k.stroke(p)};
  x.fillStyle=fill(x,[200,0,760,1024],[[0,'#3d3d40'],[.45,'#1b1b1d'],[1,'#060607']]);x.fill(new Path2D('M350.1 0 L673.9 0 C774.7 0 825.1 0 879.4 17.2 C938.6 38.7 985.3 85.4 1006.8 144.6 C1024 198.9 1024 249.3 1024 350.1 L1024 673.9 C1024 774.7 1024 825.1 1006.8 879.4 C985.3 938.6 938.6 985.3 879.4 1006.8 C825.1 1024 774.7 1024 673.9 1024 L350.1 1024 C249.3 1024 198.9 1024 144.6 1006.8 C85.4 985.3 38.7 938.6 17.2 879.4 C0 825.1 0 774.7 0 673.9 L0 350.1 C0 249.3 0 198.9 17.2 144.6 C38.7 85.4 85.4 38.7 144.6 17.2 C198.9 0 249.3 0 350.1 0 Z'));
  sheet(y,'M248 296L478 392V728L248 632Z',fill(y,[226,300,500,720],[[0,'#fff'],[.55,'#eceef3'],[1,'#bfc3cf']]));y.globalCompositeOperation='destination-out';y.lineWidth=30;y.lineCap='round';y.stroke(new Path2D('M296 404L430 460M296 484L430 540M296 564L372 596'));
  x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(c2,0,0);x.restore();sheet(x,'M546 392L776 296V632L546 728Z',fill(x,[524,560,798,440],[[0,'#8d92a3'],[.5,'#c3c7d2'],[1,'#f1f2f6']]));
  return c.toDataURL('image/png');
}

/* ---------- calendar ---------- */
let calAt=new Date(), calSel=iso(new Date()), calFresh=true;
function calMode(){const on=view==='cal';document.querySelector('.panel').classList.toggle('calmode',on);$('calv').hidden=!on;if(on)drawCal();else calFresh=true}
const byDay=(from,to)=>{ // day to [{n,d,next}]; next marks later dates of a repeating deadline
  const m=new Map(),a=[];for(const n of live())if(n.due)for(const d of occs(n,from,to))a.push({n,d,next:n.kind!=='event'&&d!==n.due});
  a.sort((x,y)=>(x.n.time||'').localeCompare(y.n.time||'')||name(x.n).localeCompare(name(y.n)));for(const o of a)m.has(o.d)?m.get(o.d).push(o):m.set(o.d,[o]);return m};
const evState=o=>o.next?'':o.n.kind==='event'?(o.d<iso(new Date())||o.d===iso(new Date())&&o.n.time&&o.n.time<clock()?'past':''):dueState(o.n);
const evHTML=(o,css='')=>{const n=o.n;return`<button type="button" class="ev ${evState(o)}${o.next?' next':''}" ${o.next?'data-open':'data-id'}="${esc(n.id)}"${css?` style="${css}"`:''} aria-label="${esc(name(n))}, ${n.kind==='event'?'event':n.done?'done':'deadline'}, ${DF.long(readDate(o.d))}${n.time?', '+n.time:''}${n.repeat?', repeats':''}">${svg(n.repeat?'rep':n.kind==='event'?'clock':n.done?'done':'flag')}<span>${esc(name(n))}</span>${n.time?`<i>${n.time}</i>`:''}</button>`};
const weekOf=d=>addDays(d,-((d.getDay()-conf.week+7)%7));
function drawCal(){
  if(drag?.on)return;const v=$('calv'),small=v.clientWidth<600,now=iso(new Date()),y=calAt.getFullYear(),mo=calAt.getMonth(),week=conf.calmode==='week',span=week?[weekOf(calAt),addDays(weekOf(calAt),6)]:(a=>[a[0],a[a.length-1]])(monthDays(y,mo)),m=byDay(iso(span[0])<calSel?iso(span[0]):calSel,iso(span[1])>calSel?iso(span[1]):calSel),late=live().filter(n=>dueState(n)==='over').length;
  const old=v.querySelector('.wk')?.scrollTop,f=v.contains(document.activeElement)?document.activeElement.dataset:null,fk=f&&(f.c?`[data-c2="${f.c}"]`:f.id?`[data-id="${CSS.escape(f.id)}"]`:f.go?`[data-go="${f.go}"]`:f.cm?`[data-cm="${f.cm}"]`:null);
  const w0=weekOf(calAt),w6=addDays(w0,6),title=week?`${MON[w0.getMonth()]} ${w0.getDate()} – ${w0.getMonth()!==w6.getMonth()?MON[w6.getMonth()]+' ':''}${w6.getDate()}, ${w6.getFullYear()}`:calAt.toLocaleDateString('en',{month:'long',year:'numeric'});
  const names=(week?Array.from({length:7},(_,i)=>addDays(w0,i)):monthDays(y,mo).slice(0,7)).map(d=>d.toLocaleDateString('en',{weekday:'short'}));
  const agenda=days=>`<div class="agenda">${days.map(k=>`<h3><span>${k===now?'Today, ':''}${readDate(k).toLocaleDateString('en',{weekday:'long',month:'short',day:'numeric'})}</span><button type="button" class="icon" data-add="${k}" aria-label="New note on ${DF.long(readDate(k))}">${svg('plus')}</button></h3>${(m.get(k)||[]).map(o=>evHTML(o)).join('')||'<p>Nothing planned</p>'}`).join('')}</div>`;
  let out;
  if(week&&small)out=agenda(Array.from({length:7},(_,i)=>iso(addDays(w0,i))));
  else if(week)out=weekHTML(w0,m,now);
  else{
    const days=monthDays(y,mo),rowsN=days.length/7,fit=small?0:Math.max(1,Math.floor(((v.clientHeight-48-31)/rowsN-30)/24));
    out=`<div class="dow">${names.map(x=>`<span${small?' style="text-align:center;padding:6px 0"':''}>${small?x[0]:x}</span>`).join('')}</div><div class="month${small?' small':''}">${days.map(d=>{const k=iso(d),a=m.get(k)||[],show=a.length>fit?a.slice(0,Math.max(0,fit-1)):a;
      return`<div class="day${d.getMonth()!==mo?' off':''}" data-day="${k}"${small?` role="button" tabindex="0" aria-selected="${k===calSel}" aria-label="${DF.long(d)}, ${a.length} planned"`:''}><span class="num${k===now?' now':''}">${d.getDate()}</span>`+(small?`<div class="dots">${a.slice(0,3).map(o=>`<i class="${evState(o)}"></i>`).join('')}</div>`:`<button type="button" class="plus" data-add="${k}" aria-label="New note on ${DF.long(d)}">${svg('plus')}</button>${show.map(o=>evHTML(o)).join('')}${a.length>show.length?`<button type="button" class="more" data-more="${k}">${a.length-show.length} more</button>`:''}`)+'</div>'}).join('')}</div>${small?agenda([calSel]):''}`;
  }
  v.innerHTML=`<div class="bar"><h2>${title}</h2>${late?`<button type="button" id="late" data-late aria-haspopup="menu">${late} overdue</button>`:''}<button type="button" class="btn" data-go="0">Today</button><button type="button" class="icon" data-go="-1" aria-label="Previous ${week?'week':'month'}">${svg('left')}</button><button type="button" class="icon" data-go="1" aria-label="Next ${week?'week':'month'}">${svg('right')}</button><div class="tabs" role="group" aria-label="View"><button type="button" data-cm="month" aria-pressed="${!week}">Month</button><button type="button" data-cm="week" aria-pressed="${week}">Week</button></div></div>${out}`;
  const wk=v.querySelector('.wk');if(wk)wk.scrollTop=calFresh||old==null?44*7-8:old;calFresh=false;
  if(fk)v.querySelector(fk)?.focus({preventScroll:true});
}
function weekHTML(w0,m,now){
  const H=44,mins=t=>+t.slice(0,2)*60+ +t.slice(3),days=Array.from({length:7},(_,i)=>addDays(w0,i));
  const col=d=>{ // notes less than 36 minutes apart share the width
    const k=iso(d),a=(m.get(k)||[]).filter(o=>o.n.time),g=[];for(const o of a){const l=g[g.length-1];l&&mins(o.n.time)-mins(l[l.length-1].n.time)<36?l.push(o):g.push([o])}
    return`<div class="col" data-day="${k}" data-hours>${g.map(l=>l.map((o,i)=>evHTML(o,`top:${Math.min(1030,mins(o.n.time)/60*H)}px;left:calc(${i/l.length*100}% + 2px);width:calc(${100/l.length}% - 4px)`)).join('')).join('')}${k===now?`<hr style="top:${mins(clock())/60*H}px">`:''}</div>`};
  return`<div class="wk"><div class="wh"><small>All day</small>${days.map(d=>{const k=iso(d);return`<div class="allday" data-day="${k}" data-allday><span class="d">${d.toLocaleDateString('en',{weekday:'short'})}<span class="num${k===now?' now':''}">${d.getDate()}</span></span>${(m.get(k)||[]).filter(o=>!o.n.time).map(o=>evHTML(o)).join('')}</div>`}).join('')}</div><div class="wb"><div class="hrs">${Array.from({length:24},(_,h)=>`<small>${pad(h)}:00</small>`).join('')}</div>${days.map(col).join('')}</div></div>`;
}
const slot=(c,y)=>{const q=Math.max(0,Math.min(95,Math.round((y-c.getBoundingClientRect().top)/11)));return pad(Math.floor(q/4))+':'+pad(q%4*15)};
function calTarget(el,y){const c=el.closest('[data-day]');if(!c)return null;return{k:'day:'+c.dataset.day+('hours'in c.dataset?'@'+slot(c,y-13):'allday'in c.dataset?'@':''),el:c}}
function toDay(id,to){
  const n=notes.get(id),[,d,t]=to.match(/^day:([\d-]+)(?:@(.*))?$/),was={due:n.due,time:n.time,done:n.done,rday:n.rday};setDue(n,d);if(t!=null)n.time=t;hushPast(n);if(n.due===was.due&&n.time===was.time)return;
  touch(n,false);lists();toast('Moved to '+dueText(n),()=>{const y=notes.get(id);if(y){Object.assign(y,was);touch(y,false);draw()}});
}
const newOn=(d,t='')=>{create(TPL[0],{due:d,rday:+d.slice(8),time:t,kind:t?'event':'deadline'});touch(notes.get(cur),false)};
$('calv').onclick=e=>{
  const g=q=>e.target.closest(q);let b;
  if(b=g('.ev'))open(b.dataset.id||b.dataset.open);
  else if(b=g('[data-add]'))newOn(b.dataset.add);
  else if(b=g('[data-more]')){const r=b.getBoundingClientRect();menu(byDay(b.dataset.more,b.dataset.more).get(b.dataset.more).map(({n})=>({t:name(n),i:n.repeat?'rep':n.kind==='event'?'clock':'flag',go:()=>open(n.id)})),r.left,r.bottom+4,false,b)}
  else if(b=g('[data-late]')){const r=b.getBoundingClientRect();menu(live().filter(n=>dueState(n)==='over').sort((a,b)=>dueKey(a).localeCompare(dueKey(b))).map(n=>({t:name(n),i:'flag',go:()=>open(n.id)})),r.right,r.bottom+4,true,b)}
  else if(b=g('[data-go]')){const k=+b.dataset.go;calAt=!k?new Date():conf.calmode==='week'?addDays(calAt,7*k):new Date(calAt.getFullYear(),calAt.getMonth()+k,1);if(!k){calSel=iso(new Date());calFresh=true}else if(conf.calmode!=='week')calSel=calAt.getMonth()===new Date().getMonth()&&calAt.getFullYear()===new Date().getFullYear()?iso(new Date()):iso(calAt);drawCal()}
  else if(b=g('[data-cm]')){if(b.dataset.cm==='week'&&conf.calmode!=='week'){const s=readDate(calSel);if(s.getMonth()===calAt.getMonth()&&s.getFullYear()===calAt.getFullYear())calAt=s}conf.calmode=b.dataset.cm;calFresh=true;applyConf(true);drawCal()}
  else if(b=g('.small .day')){calSel=b.dataset.day;drawCal()}
};
$('calv').ondblclick=e=>{if(e.target.closest('button,.bar,.agenda,.small'))return;const c=e.target.closest('[data-day]');if(c)newOn(c.dataset.day,'hours'in c.dataset?slot(c,e.clientY-11):'')};
$('calv').onkeydown=e=>{const d=e.target.closest('.small .day');if(d&&(e.key==='Enter'||e.key===' ')){e.preventDefault();calSel=d.dataset.day;drawCal();$('calv').querySelector(`[data-day="${calSel}"]`)?.focus()}};
let calSize='';const calRo=new ResizeObserver(()=>{const k=$('calv').clientWidth+'x'+$('calv').clientHeight;if(view==='cal'&&k!==calSize){calSize=k;drawCal()}});calRo.observe($('calv'));

/* ---------- outline ---------- */
function headings(){ // walks the live text boxes so a heading can be found again in Write; Preview has the same headings in the same order
  const out=[];segs.forEach((x,i)=>{if(isBlock(x))return;let p=0;for(const l of x.v.split('\n')){const m=l.match(/^(#{1,3})\s+(.*)/);if(m)out.push({n:m[1].length,t:m[2].replace(/[*`~]/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').trim()||'Untitled',i,p});p+=l.length+1}});return out;
}
function drawOutline(){
  $('outline').hidden=!conf.outline||!cur;$('olbtn').setAttribute('aria-pressed',conf.outline);if($('outline').hidden)return;
  const a=headings(),top=Math.min(...a.map(h=>h.n));$('outline').innerHTML='<h3>Outline</h3>'+(a.map((h,i)=>`<button type="button" data-h="${i}" style="padding-left:${8+(h.n-top)*12}px">${esc(h.t)}</button>`).join('')||'<p>Headings you add show up here. Type / and choose Heading.</p>');
}
function toggleOutline(){conf.outline=!conf.outline;applyConf(true);drawOutline();grow()}
$('olbtn').onclick=toggleOutline;
$('outline').onclick=e=>{
  const b=e.target.closest('[data-h]');if(!b)return;const h=headings()[b.dataset.h],s=$('scroll');if(!h)return;let y;
  if(mode==='read'){const x=$('view').querySelectorAll('h1,h2,h3')[b.dataset.h];if(x?.classList.contains('fold'))unfold(x);y=x?.getBoundingClientRect().top}
  else{const t=area(h.i),l=t.children[t.value.slice(0,h.p).split('\n').length-1];if(l?.classList.contains('fold'))unfold(l);y=caretXY(t,h.p).top;if(!locked){t.focus({preventScroll:true});const z=t.value.indexOf('\n',h.p);t.setSelectionRange(z<0?t.value.length:z,z<0?t.value.length:z)}}
  if(y!=null)s.scrollTo({top:s.scrollTop+y-s.getBoundingClientRect().top-24,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  if(getComputedStyle($('outline')).position==='absolute'){conf.outline=false;applyConf(true);drawOutline()}
};

/* ---------- version history: the text as it was before an editing session, at most every 10 minutes, 50 per note ---------- */
const LOCALV='notes-versions', VMAX=50, verAt=new Map();let vcol=null;
const localV=()=>{try{return JSON.parse(localStorage.getItem(LOCALV)||'[]')}catch{return[]}};
async function versions(id){const a=vcol?(await vcol.where('note','==',id).get()).docs.map(d=>({id:d.id,...d.data()})):col?[]:localV().filter(v=>v.note===id);return a.sort((x,y)=>y.at-x.at)}
async function addVersion(id,v){
  if(!v.title.trim()&&!v.body.trim())return;
  const all=await versions(id);if(all.some(x=>x.title===v.title&&x.body===v.body&&x.at===v.at)||all[0]&&all[0].title===v.title&&all[0].body===v.body)return;
  const doc={note:id,title:v.title,body:v.body,tags:[...v.tags],at:v.at},k=newId();
  if(vcol){await vcol.doc(k).set(doc);for(const x of all.slice(VMAX-1))await vcol.doc(x.id).delete()}
  else if(!col){const drop=new Set(all.slice(19).map(x=>x.id));localStorage.setItem(LOCALV,JSON.stringify([...localV().filter(x=>!drop.has(x.id)),{id:k,...doc}]))}
}
function maybeVersion(id,now){
  const p=stored.get(id);if(!p||p.title===now.title&&p.body===now.body)return;
  const since=Date.now()-(verAt.get(id)||0),cut=p.body.length>200&&now.body.length<p.body.length/2;
  if(since<6e5&&!(cut&&since>5e3))return;verAt.set(id,Date.now());addVersion(id,p).catch(()=>verAt.delete(id));
}
async function dropVersions(id){ // one note's, or all; returns the images they used
  const pics=[];try{
    if(vcol){const a=id?await versions(id):(await vcol.get()).docs.map(d=>({id:d.id,...d.data()}));for(const v of a){pics.push(...imageIds(String(v.body??'')));await vcol.doc(v.id).delete()}}
    else if(!col){const a=localV(),out=a.filter(v=>id&&v.note!==id);a.filter(v=>!out.includes(v)).forEach(v=>pics.push(...imageIds(v.body)));localStorage.setItem(LOCALV,JSON.stringify(out))}
  }catch{}return pics;
}
let hv=[],hi=0,hid=null;
async function openHistory(id){
  const n=notes.get(id);if(!n||n.trashed)return;flush();hid=id;hi=0;hv=[{title:n.title,body:n.body,at:n.updated,now:true}];$('hl').innerHTML='<h2>Version history</h2><p>Loading versions…</p>';showVersion();$('hist').showModal();
  try{const a=await versions(id);if(hid!==id)return;hv=[hv[0],...a.map(v=>({id:v.id,title:String(v.title??''),body:String(v.body??''),tags:v.tags,at:+v.at||0}))]}catch{$('hl').innerHTML='<h2>Version history</h2><p>Versions couldn’t be loaded. Close this and try again.</p>';return}
  drawVersions();
}
const wordsIn=b=>(bare(b).match(/\S+/g)||[]).length, dayName=t=>{const k=iso(new Date(t));return k===iso(new Date())?'Today':k===iso(addDays(new Date(),-1))?'Yesterday':DF.long(new Date(t))};
function drawVersions(){
  let g='';$('hl').innerHTML='<h2>Version history</h2>'+hv.map((v,i)=>{const d=v.now?'':dayName(v.at),h=d!==g?`<h3>${g=d}</h3>`:'',p=hv[i+1],k=p?wordsIn(v.body)-wordsIn(p.body):0,t=new Date(v.at);return h+`<button type="button" data-v="${i}" aria-current="${i===hi}"><span>${v.now?'Current version':pad(t.getHours())+':'+pad(t.getMinutes())}</span>${k?`<small>${k>0?'+':'−'}${Math.abs(k)} ${Math.abs(k)===1?'word':'words'}</small>`:''}</button>`}).join('')+(hv.length<2?'<p>Earlier versions show up here after you edit this note again. One is kept for every 10 minutes of editing.</p>':'');
}
function showVersion(){const v=hv[hi],t=new Date(v.at);$('hw').textContent=v.now?'Current version':`${dayName(v.at)} at ${pad(t.getHours())}:${pad(t.getMinutes())}`;$('hrest').hidden=!!v.now;show($('hp'),`<h1>${esc(v.title||'Untitled')}</h1>${md(v.body,true)||'<p>No text in this version.</p>'}`);$('hp').scrollTop=0}
$('hl').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;hi=+b.dataset.v;drawVersions();showVersion();$('hl').querySelector('[aria-current=true]').focus()};
$('hx').onclick=()=>$('hist').close();$('hist').onclick=e=>{if(e.target===$('hist'))$('hist').close()};$('hist').onclose=()=>{hid=null};
$('hrest').onclick=async()=>{
  const id=hid,v=hv[hi],n=notes.get(id);if(!n)return;const was={title:n.title,body:n.body,tags:[...n.tags],at:n.updated};$('hist').close();
  try{await addVersion(id,was)}catch{toast('Couldn’t keep the current version, so nothing was changed. Try again.');return} // the text being replaced must be safe first
  verAt.set(id,Date.now());n.title=v.title;n.body=v.body;touch(n);draw();toast('Version restored',()=>{const y=notes.get(id);if(y){y.title=was.title;y.body=was.body;touch(y);draw()}});
};
$('more').onclick=()=>{const n=notes.get(cur),r=$('more').getBoundingClientRect();menu([{t:'Find in note',i:'find',k:'mF',go:()=>fOpen(false)},...(n.trashed?[]:[{t:'Find and replace',i:'replace',k:mac?'':'mH',go:()=>fOpen(true)},...(hasHeads()?[{t:'Collapse all sections',i:'folds',go:()=>foldEvery(true)},{t:'Expand all sections',i:'unfolds',go:()=>foldEvery(false)}]:[]),null,...(n.tpl||isEmpty(n)?[]:[{t:'Save as template',i:'tpl',go:()=>saveTpl(n.id)}]),{t:'Version history',i:'hist',go:()=>openHistory(n.id)},{t:'Show file in folder',i:'data',go:async()=>{flush();setTimeout(async()=>{if(!await host.call('showNote',n.id))toast('This note isn’t saved yet')},300)}},...(roomy()?[{t:'Open a note beside…',i:'cols',go:pickBeside}]:[])]),{t:'Export as PDF',i:'pdf',go:()=>openPdf(n.id)},{t:'Export as Markdown',i:'save',go:()=>exportNote(n.id)},{t:'Copy as Markdown',i:'copy',go:()=>copy(n)}],r.right,r.bottom+4,true,$('more'))};

/* ---------- export ---------- */
let downloads=null;
async function saveFile(filename,data){
  if(downloads){try{await downloads.save({filename,data});toast('Exported '+filename);return true}catch(e){if(e?.code!=='declined')toast(e?.code==='rate_limited'?'A download is already waiting. Finish it, then try again.':'Couldn’t export the file. Try again.');return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data]));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('Exported '+filename);return true;
}
const fileName=t=>t.replace(/[\\/:*?"<>|#^[\]\x00-\x1f]/g,' ').replace(/\s+/g,' ').replace(/^\.+|[. ]+$/g,'').trim().slice(0,80)||'Untitled';
const yaml=v=>'"'+v.replace(/\\/g,'\\\\').replace(/"/g,'\\"').replace(/\n/g,' ')+'"';
const noteFile=(n,ext)=>`---\ntitle: ${yaml(name(n))}\n${n.tags.length?`tags: [${n.tags.map(yaml).join(', ')}]\n`:''}${n.due?`due: ${n.due}\n${n.time?`time: "${n.time}"\n`:''}kind: ${n.kind}\n${n.done?'done: true\n':''}${n.repeat?`repeat: ${n.repeat}\n`:''}remind: ${n.remind}\n`:''}created: ${new Date(n.created).toISOString()}\nupdated: ${new Date(n.updated).toISOString()}\n---\n\n${n.body.replace(/\]\(asset:([\w-]+)\)/g,(m,id)=>ext.has(id)?`](images/${id}.${ext.get(id)})`:m)}\n`;
async function getImages(list){ // id to extension, plus the files
  const ext=new Map(),files=[];let missing=0;
  for(const id of new Set(list.flatMap(n=>imageIds(n.body))))try{const r=await fetch('/_blob/'+id);if(!r.ok)throw 0;const b=await r.blob(),x={'image/png':'png','image/jpeg':'jpg','image/gif':'gif','image/webp':'webp','image/svg+xml':'svg'}[b.type.split(';')[0]]||'png';ext.set(id,x);files.push({name:`images/${id}.${x}`,data:new Uint8Array(await b.arrayBuffer())})}catch{missing++}
  return{ext,files,missing};
}
const enc=t=>new TextEncoder().encode(t);
async function exportNote(id){
  const n=notes.get(id);if(!n)return;const{ext,files,missing}=await getImages([n]),b=fileName(name(n)),t=noteFile(n,ext);
  if(files.length)await saveFile(b+'.zip',zip([{name:b+'.md',data:enc(t)},...files]));else await saveFile(b+'.md',t);
  if(missing)toast(`Exported, but ${missing} ${missing===1?'image':'images'} couldn’t be included`);
}
async function exportAll(){
  const a=live();if(!a.length){toast('There are no notes to export yet');return}settings(false);toast('Preparing your export…');
  const{ext,files,missing}=await getImages([...a,...tpls()]),used=new Set(),out=[];
  for(const n of a){const b=fileName(name(n));let k=b,i=2;while(used.has(k.toLowerCase()))k=b+' '+i++;used.add(k.toLowerCase());out.push({name:k+'.md',data:enc(noteFile(n,ext))})}
  const back={app:'my-notes',version:1,notes:[...a,...tpls()].map(n=>({...n})),tags:[...tree().values()].map(x=>({name:x.name,parent:x.up,icon:x.icon,color:x.color})),searches:finds().map(({name,q})=>({name,q}))};
  const done=await saveFile(`Notes ${iso(new Date())}.zip`,zip([...out,...files,{name:'backup.json',data:enc(JSON.stringify(back))}]));if(done){backupAt=Date.now();saveNode('meta');$('bk').hidden=true}
  if(missing)toast(`Exported, but ${missing} ${missing===1?'image':'images'} couldn’t be included`);
}
function exportDates(){
  const E=t=>t.replace(/\\/g,'\\\\').replace(/([;,])/g,'\\$1').replace(/\r?\n/g,'\\n'),fold=l=>{let o='',b=0;for(const c of l){const k=enc(c).length;if(b+k>73){o+='\r\n ';b=1}o+=c;b+=k}return o},st=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
  const ev=live().filter(n=>n.due).flatMap(n=>{const d=n.due.replace(/-/g,'');return['BEGIN:VEVENT',`UID:${n.id}@my-notes`,`DTSTAMP:${st}`,...(n.time?[`DTSTART:${d}T${n.time.replace(':','')}00`,'DURATION:PT30M']:[`DTSTART;VALUE=DATE:${d}`,`DTEND;VALUE=DATE:${iso(addDays(readDate(n.due),1)).replace(/-/g,'')}`]),fold('SUMMARY:'+E((n.kind==='event'?'':n.done?'Done: ':'Due: ')+name(n))),...(n.repeat?['RRULE:'+{daily:'FREQ=DAILY',weekdays:'FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR',weekly:'FREQ=WEEKLY',biweekly:'FREQ=WEEKLY;INTERVAL=2',monthly:'FREQ=MONTHLY',yearly:'FREQ=YEARLY'}[n.repeat]]:[]),...(n.remind>=0&&!n.done?['BEGIN:VALARM','ACTION:DISPLAY',fold('DESCRIPTION:'+E(name(n))),'TRIGGER:'+(n.time?n.remind?`-PT${n.remind}M`:'PT0M':n.remind===1440?'-PT15H':'PT9H'),'END:VALARM']:[]),...(plain(n)?[fold('DESCRIPTION:'+E(plain(n).slice(0,500)))]:[]),'END:VEVENT']});
  settings(false);saveFile('Notes calendar.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Codaro//EN','CALSCALE:GREGORIAN',...ev,'END:VCALENDAR',''].join('\r\n'));
}
/* a small .zip writer (files stored as they are) and reader */
const CRC=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0});
const crc=b=>{let c=~0;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return~c>>>0};
function zip(files){
  const out=[],dir=[];let at=0;const d=new Date(),tm=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,dt=d.getFullYear()-1980<<9|d.getMonth()+1<<5|d.getDate();
  for(const f of files){
    const nm=enc(f.name),c=crc(f.data),h=new DataView(new ArrayBuffer(30)),e=new DataView(new ArrayBuffer(46));
    h.setUint32(0,0x04034b50,true);e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);
    [[h,4],[e,6]].forEach(([v,o])=>{v.setUint16(o,20,true);v.setUint16(o+2,0x800,true);v.setUint16(o+6,tm,true);v.setUint16(o+8,dt,true);v.setUint32(o+10,c,true);v.setUint32(o+14,f.data.length,true);v.setUint32(o+18,f.data.length,true);v.setUint16(o+22,nm.length,true)});
    e.setUint32(42,at,true);out.push(h.buffer,nm,f.data);dir.push(e.buffer,nm);at+=30+nm.length+f.data.length;
  }
  const size=dir.reduce((a,b)=>a+(b.byteLength??b.length),0),z=new DataView(new ArrayBuffer(22));z.setUint32(0,0x06054b50,true);z.setUint16(8,files.length,true);z.setUint16(10,files.length,true);z.setUint32(12,size,true);z.setUint32(16,at,true);
  return new Blob([...out,...dir,z.buffer],{type:'application/zip'});
}
async function unzip(buf){
  const v=new DataView(buf),u=new Uint8Array(buf);let e=buf.byteLength-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw Error('zip');
  const files=[];let p=v.getUint32(e+16,true),total=0;
  for(let n=v.getUint16(e+10,true);n--;){
    if(v.getUint32(p,true)!==0x02014b50)throw Error('zip');
    const m=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),us=v.getUint32(p+24,true),a=v.getUint16(p+28,true),x=v.getUint16(p+30,true),c=v.getUint16(p+32,true),o=v.getUint32(p+42,true),nm=new TextDecoder().decode(u.subarray(p+46,p+46+a));p+=46+a+x+c;
    if(nm.endsWith('/')||/(^|\/)(__MACOSX|\.)/.test(nm)||!/\.(md|markdown|txt|json|zip|png|jpe?g|gif|webp|svg)$/i.test(nm))continue;
    if((total+=us)>3e8)throw Error('big');
    const s=o+30+v.getUint16(o+26,true)+v.getUint16(o+28,true),d=u.subarray(s,s+cs);
    if(m===0)files.push({name:nm,data:d.slice()});else if(m===8)files.push({name:nm,data:new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())});
  }
  return files;
}

/* ---------- import ---------- */
const base=p=>p.split('/').pop();
function readFront(t){ // the simple front matter this page, Obsidian and most Markdown tools write
  const m=t.replace(/^\ufeff/,'').replace(/\r\n?/g,'\n').match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)([\s\S]*)$/);if(!m)return[{},t.replace(/^\ufeff/,'').replace(/\r\n?/g,'\n')];
  const un=v=>{v=v.trim();return/^".*"$/.test(v)?v.slice(1,-1).replace(/\\(["\\])/g,'$1'):/^'.*'$/.test(v)?v.slice(1,-1).replace(/''/g,"'"):v},o={};let k='';
  for(const l of m[1].split('\n')){let q;if(q=l.match(/^\s+-\s+(.*)$|^-\s+(.*)$/)){if(k)(Array.isArray(o[k])?o[k]:o[k]=[]).push(un(q[1]??q[2]))}else if(q=l.match(/^([\w-]+):\s*(.*)$/)){k=q[1].toLowerCase();o[k]=/^\[.*\]$/.test(q[2])?(q[2].slice(1,-1).match(/"(?:[^"\\]|\\.)*"|'[^']*'|[^,]+/g)||[]).map(un).filter(Boolean):un(q[2])}}
  return[o,m[2].replace(/^\n+/,'')];
}
async function importFiles(list){
  if(!ready){toast('Wait for your notes to load, then import');return}
  let files=[],bad=0;toast('Reading your files…');
  for(const f of list)try{const b=await f.arrayBuffer();if(/\.zip$/i.test(f.name)){for(const x of await unzip(b))/\.zip$/i.test(x.name)?files.push(...await unzip(x.data.slice().buffer)):files.push(x)}else files.push({name:f.name,data:new Uint8Array(b),date:f.lastModified})}catch{bad++}
  const text=d=>new TextDecoder().decode(d),pics=new Map(files.filter(f=>/\.(png|jpe?g|gif|webp|svg)$/i.test(f.name)).map(f=>[base(f.name).toLowerCase(),f])),done=new Map();
  let had=new Set();if(assets&&pics.size)try{had=new Set((await assets.list()).assets.map(a=>a.id))}catch{}
  const upload=async nm=>{ // file name to a stored image id
    const f=pics.get(base(nm).toLowerCase());if(!f||!assets)return null;if(done.has(f))return done.get(f);let id=null;
    const x=f.name.split('.').pop().toLowerCase(),type={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp',svg:'image/svg+xml'}[x];
    try{id=(await assets.upload(new Blob([f.data],{type}))).id}catch{lost++}done.set(f,id);return id};
  let lost=0,added=0,same=0;const make=[],tagsIn=[],findsIn=[];
  for(const f of files){
    if(/\.json$/i.test(f.name)){let j;try{j=JSON.parse(text(f.data))}catch{bad++;continue}if(j?.app==='my-notes'&&Array.isArray(j.notes)){make.backup=true;for(const d of j.notes)if(d&&typeof d==='object')make.push({d,backup:true});if(Array.isArray(j.tags))tagsIn.push(...j.tags);if(Array.isArray(j.searches))findsIn.push(...j.searches)}else if(!files.some(x=>/\.md$/i.test(x.name)))bad++}
  }
  if(!make.backup)for(const f of files.filter(f=>/\.(md|markdown|txt)$/i.test(f.name))){
    let[o,b]=/\.txt$/i.test(f.name)?[{},text(f.data).replace(/\r\n?/g,'\n')]:readFront(text(f.data));const stem=base(f.name).replace(/\.[^.]*$/,'').replace(/\s+[0-9a-f]{32}$/,''),h=b.match(/^\s*#\s+(.*)\n*/);let title=typeof o.title==='string'&&o.title||stem;
    if(h&&h[1].trim()===title.trim())b=b.slice(h[0].length);
    const tg=[].concat(o.tags??o.tag??[]).flatMap(t=>String(t).split(',')).map(tidy).filter(Boolean),t=x=>{const v=Date.parse(x);return isNaN(v)?0:v},due=String(o.due??o.deadline??'').slice(0,10);
    make.push({d:{title,body:b.trimEnd(),tags:[...new Set(tg)],due,time:String(o.time??''),kind:o.kind==='event'?'event':'deadline',done:o.done==='true',repeat:o.repeat,remind:o.remind==null?conf.remind:+o.remind,created:t(o.created)||f.date||Date.now(),updated:t(o.updated)||f.date||Date.now()}});
  }
  for(const m of make){
    let id=m.backup&&/^[\w-]{1,80}$/.test(m.d.id)?m.d.id:newId();const n=clean(id,m.d);n.trashed=false;n.trashedAt=0;
    if([...notes.values()].some(x=>!x.trashed&&x.title===n.title&&(x.body===n.body||x.id===n.id&&x.body.replace(/asset:[\w-]+/g,'')===n.body.replace(/asset:[\w-]+/g,'')))){same++;continue}
    if(notes.has(id))id=n.id=newId();
    if(m.backup)for(const a of new Set(imageIds(n.body))){if(had.has(a))continue;const f=[...pics.keys()].find(k=>k.replace(/\.[^.]*$/,'')===a.toLowerCase()),k=f&&await upload(f);if(k)n.body=n.body.replaceAll('asset:'+a+')','asset:'+k+')')}
    else{
      const parts=[];let at=0;for(const q of n.body.matchAll(/!\[([^\]]*)\]\(<?([^)>\s]+(?: [^)>"]+)?)>?(?:\s+"[^"]*")?\)|!\[\[([^\]|]+)(?:\|(\d+))?\]\]/g)){let nm=q[2]??q[3];try{nm=decodeURIComponent(nm)}catch{}if(/^(https?|asset|data):/.test(nm))continue;const k=await upload(nm);if(!k)continue;const w=(q[1]||'').match(/\|(\d{1,3})$/);parts.push(n.body.slice(at,q.index).replace(/[ \t]+$/,'').replace(/([^\n])$/,'$1\n'),`![${(q[1]||base(nm).replace(/\.[^.]*$/,'')).replace(/\|\d+$/,'').replace(/[[\]|()]/g,' ')}|${w?pct(w[1]):100}](asset:${k})`);at=q.index+q[0].length;if(n.body[at]&&n.body[at]!=='\n')parts.push('\n')}
      if(parts.length)n.body=parts.join('')+n.body.slice(at);
    }
    if(isEmpty(n)){continue}if(enc(n.body).length>24e4){bad++;continue}
    notes.set(id,n);dirty.add(id);await save(id); // one at a time, so a large import stays within the storage limits
    if(dirty.has(id)){toast(`Import stopped: storage didn’t accept more notes. ${added} were added.`);draw();return}
    if(++added%10===0)toast(`Importing ${added} of ${make.length}…`);
  }
  T=LM=null;for(const x of tagsIn){const nm=typeof x?.name==='string'&&tidy(x.name);if(!nm||nodes.size&&[...nodes.values()].some(d=>d.kind==='tag'&&d.name===nm))continue;const k=newId();nodes.set(k,cleanNode(k,{...x,kind:'tag',name:nm,parent:typeof x.parent==='string'&&x.parent.startsWith('tag:')?x.parent:''}));await saveNode(k)}
  for(const x of findsIn){if(!x||typeof x!=='object')continue;const k=newId(),d=cleanNode(k,{...x,kind:'search'});if(finds().some(f=>f.name===d.name&&JSON.stringify(f.q)===JSON.stringify(d.q)))continue;nodes.set(k,d);await saveNode(k)}
  if(view==='trash')view='all';draw();
  toast([added||!same?many(added)+' imported':'',same?`${same} already here`:'',lost?`${lost} ${lost===1?'image':'images'} couldn’t be added`:'',bad?`${bad} ${bad===1?'file':'files'} couldn’t be read`:''].filter(Boolean).join(', '));
}
$('imp').onchange=e=>{const l=[...e.target.files];e.target.value='';if(l.length)importFiles(l)};

/* ---------- links between notes: [[Title]] ---------- */
const lk=t=>t.replace(/[\[\]|#]/g,' ').replace(/\s+/g,' ').trim().toLowerCase(), linkText=n=>name(n).replace(/[\[\]|#]/g,' ').replace(/\s+/g,' ').trim();
/* with two notes of the same name, the older one is meant */
function byName(){if(LM)return LM;LM=new Map();for(const n of[...notes.values()].filter(n=>!n.trashed&&!n.tpl&&!isEmpty(n)).sort((a,b)=>a.created-b.created||(a.id<b.id?-1:1))){const k=lk(name(n));if(k&&!LM.has(k))LM.set(k,n)}return LM}
const linkKey=t=>lk(t.split(/[|#]/)[0]), linkTo=t=>byName().get(linkKey(t));
const outSeen=new WeakMap(), CODEISH=/^(`{3,})[^\n]*\n[\s\S]*?^\1`*[ \t]*$|`[^`\n]+`/gm, NL=/\[\[([^\[\]\n]+)\]\]/g;
function outLinks(n){const o=outSeen.get(n);if(o?.b===n.body)return o.l;const l=new Set();if(n.body.includes('[['))for(const m of n.body.replace(CODEISH,'').replace(/\\\|/g,'|').matchAll(NL)){const k=linkKey(m[1]);if(k)l.add(k)}outSeen.set(n,{b:n.body,l});return l}
const linkedFrom=n=>{const k=lk(name(n));return byName().get(k)?.id!==n.id?[]:[...notes.values()].filter(o=>o.id!==n.id&&!o.trashed&&!o.tpl&&outLinks(o).has(k)).sort((a,b)=>b.updated-a.updated)};
function drawLinked(){
  const n=notes.get(cur),a=n&&!n.trashed?linkedFrom(n):[],k=n&&lk(name(n));$('linked').hidden=!a.length;if(!a.length)return;
  const line=o=>{const l=o.body.replace(CODEISH,'').split('\n').find(l=>[...l.replace(/\\\|/g,'|').matchAll(NL)].some(m=>linkKey(m[1])===k))||'';return bald(bare(l).replace(/^\s*(#{1,6}|>|[-*]( \[[ xX]\])?|\d+\.)\s+/,''))};
  $('linked').innerHTML=`<h3>Linked from <span>${a.length}</span></h3>`+a.map(o=>`<button type="button" data-go="${esc(o.id)}">${svg('note')}<div><b>${esc(name(o))}</b><small>${esc(line(o))}</small></div></button>`).join('');
}
const show1=id=>{if(!inView(notes.get(id)))view='all';open(id)};
$('linked').onclick=e=>{const b=e.target.closest('[data-go]');if(b&&notes.has(b.dataset.go))show1(b.dataset.go)};
function goLink(t){
  const n=linkTo(t),title=t.split(/[|#]/)[0].trim();if(n){if(n.id!==cur)show1(n.id);return}
  if(!title)return;if([...notes.values()].some(x=>x.trashed&&lk(name(x))===lk(title))){toast(`“${title}” is in the trash`);return}
  create([title,'plus',title,'']);
}
$('view').addEventListener('click',e=>{const a=e.target.closest('.nl');if(a){e.preventDefault();goLink(a.dataset.nl)}});
$('view').addEventListener('keydown',e=>{const a=e.key==='Enter'&&e.target.closest('.nl');if(a){e.preventDefault();goLink(a.dataset.nl)}});
/* when a note gets a new title, links to it follow */
const known=new Map();
function followName(id=cur){
  const n=notes.get(id);if(!n||n.trashed||n.tpl||isEmpty(n))return;const was=known.get(id),now=name(n);known.set(id,now);const a=was&&lk(was),b=lk(now);
  if(!a||!b||a===b||[...notes.values()].some(o=>o.id!==id&&!o.trashed&&!o.tpl&&lk(name(o))===a))return;
  const to=linkText(n);let c=0;
  for(const o of notes.values()){if(o.trashed||!outLinks(o).has(a))continue;
    const parts=[];let at=0;for(const m of o.body.matchAll(CODEISH)){parts.push(o.body.slice(at,m.index),m[0]);at=m.index+m[0].length}parts.push(o.body.slice(at));
    o.body=parts.map((p,i)=>i%2?p:p.replace(NL,(m,t)=>linkKey(t.replace(/\\\|/g,'|'))===a?`[[${to}${t.match(/\\?[|#].*$/)?.[0]||''}]]`:m)).join('');touch(o,false);c++;
    if(o.id===cur&&o.id!==id)editor()}
  if(c){drawLinked();if(notes.get(cur)&&bodyText!==notes.get(cur).body)editor();toast(c===1?'Link updated in 1 note':`Links updated in ${c} notes`)}
}
$('title').addEventListener('blur',()=>followName());

/* ---------- numbers in tables ---------- */
const comma=()=>conf.num==='comma'||conf.num==='auto'&&/^\D/.test(new Intl.NumberFormat(navigator.language).format(1.5).slice(1))&&new Intl.NumberFormat(navigator.language).format(1.5)[1]===',';
const bald=t=>t.replace(/\[\[(?:[^\[\]\n|]*\|)?([^\[\]\n]+)\]\]/g,'$1').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*|~~|`|(?<!\d\s?)\*/g,'').replace(/\s+/g,' ').trim();
const NUMRE=/^(\()?\s*([-−+])?\s*(US\$|R\$|[$€£¥]|USD|EUR|BRL|GBP)?\s*([-−])?\s*(\d[\d.,'\s]*|[.,]\d+)\s*(%|[$€£¥]|USD|EUR|BRL|GBP|kgs?|g|t|lbs?|m³|m3|cbm|km|cm|mm|m|h|hrs?|hours?|min|days?|d|pcs|x|k)?\s*(\))?$/i;
function num(s){ // the number a cell holds, or NaN
  const m=bald(String(s)).replace(/\u00a0/g,' ').match(NUMRE);if(!m)return NaN;let v=m[5].trim().replace(/['\s]/g,'');
  const c=v.split(',').length-1,d=v.split('.').length-1,three=/^\d{1,3}([.,]\d{3})+$/.test(v);let dec='';
  if(c&&d)dec=v.lastIndexOf(',')>v.lastIndexOf('.')?',':'.';else if(c===1)dec=three&&!comma()?'':',';else if(d===1)dec=three&&comma()?'':'.';else if((c>1||d>1)&&!three)return NaN;
  if(dec&&v.split(dec).length>2)return NaN;
  v=dec===','?v.replace(/\./g,'').replace(',','.'):v.replace(/,/g,'');if(!dec)v=v.replace(/\./g,'');
  const x=parseFloat(v);return isNaN(x)?NaN:(m[1]&&m[7]||m[2]&&m[2]!=='+'||m[4]?-x:x);
}
const CUR={usd:'US dollar',eur:'Euro',brl:'Brazilian real',gbp:'Pound'}, SIGN={usd:['$','US$ '],eur:['€','€ '],brl:['R$','R$ '],gbp:['£','£ ']};
const plainNum=(v,d,group=true)=>{let[a,b]=Math.abs(v).toFixed(d).split('.');if(group)a=a.replace(/\B(?=(\d{3})+$)/g,comma()?'.':',');return a+(b?(comma()?',':'.')+b:'')};
const places=v=>Math.min(4,(String(+v.toFixed(4)).split('.')[1]||'').length);
function fmtNum(v,kind,d=places(v)){const neg=v<0&&+v.toFixed(CUR[kind]?2:d)!==0?'-':'';return CUR[kind]?neg+SIGN[kind][+comma()]+plainNum(v,2):kind==='pct'?neg+plainNum(v,d)+'%':neg+plainNum(v,d,kind!=='raw')}
const colVals=(x,c,skip)=>x.rows.slice(1).map((r,i)=>i+1===skip?'':r[c].trim()).filter(Boolean);
function colKind(x,c,skip){ // the format every number in a column already has
  const a=colVals(x,c,skip).filter(s=>!isNaN(num(s)));if(!a.length)return'';const d=Math.max(...a.map(s=>places(num(s))));
  const same=s=>(/[-−]/.test(s)?'-':'')+s.replace(/[\s−-]/g,'');
  return[...Object.keys(CUR),'pct','num','raw'].find(k=>a.every(s=>same(bald(s))===same(fmtNum(num(s),k,d)))&&(k!=='num'||a.some(s=>Math.abs(num(s))>=1000)))||'';
}
/* the currency or % that every number in a column carries, with or without cents */
function unitOf(x,c){
  const a=colVals(x,c).map(bald).filter(s=>!isNaN(num(s)));if(!a.length)return'';if(a.every(s=>/%$/.test(s)))return'pct';
  const k=a.map(s=>{const m=s.match(NUMRE),u=(m?.[3]||m?.[6]||'').toUpperCase();return{'$':'usd','US$':'usd',USD:'usd','€':'eur',EUR:'eur','R$':'brl',BRL:'brl','£':'gbp',GBP:'gbp'}[u]||''});return k[0]&&k.every(v=>v===k[0])?k[0]:'';
}
function formatCol(i,c,kind){
  const x=segs[i],a=x.rows.slice(1).map(r=>num(r[c])),d=Math.max(0,...a.filter(v=>!isNaN(v)).map(places));if(a.every(isNaN)){toast('There are no numbers in this column');return}
  undoable('Numbers formatted',()=>{x.rows.slice(1).forEach((r,k)=>{if(!isNaN(a[k])){const w=r[c].trim().match(/^(\*\*|\*|~~)(.*)\1$/)?.[1]||'';r[c]=w+fmtNum(a[k],kind,d)+w}});if(x.al[c]==='left')x.al[c]='right';redraw(i,0,c)});
}
/* rows: numbers by size, dates in order, words by the alphabet; blanks and a total row stay at the end */
const TOTAL=/^(grand |sub)?totals?\b|^(sum|soma)$/i;
function sortCol(i,c,dir){
  const x=segs[i],rows=x.rows.slice(1),tail=rows.length>1&&rows[rows.length-1].some(v=>TOTAL.test(bald(v)))?[rows.pop()]:[];
  const v=rows.map(r=>bald(r[c])),full=v.filter(Boolean),half=f=>full.length&&full.filter(f).length>=full.length/2;
  const val=half(s=>readDate(s))?s=>+readDate(s)||NaN:half(s=>!isNaN(num(s)))?num:null;
  const ord=rows.map((_,k)=>k).sort((a,b)=>{if(!v[a]||!v[b])return!v[a]-!v[b]||a-b;if(val){const p=val(v[a]),q=val(v[b]);if(isNaN(p)||isNaN(q)){if(isNaN(p)!==isNaN(q))return isNaN(p)-isNaN(q)}else return(p-q)*dir||a-b}return v[a].localeCompare(v[b],undefined,{numeric:true,sensitivity:'base'})*dir||a-b});
  undoable(`Sorted by ${bald(x.rows[0][c])||'column '+(c+1)}`,()=>{x.rows=[x.rows[0],...ord.map(k=>rows[k]),...tail];redraw(i,0,c)});
}
const sortItems=(i,c)=>{const a=colVals(segs[i],c),n=a.length&&a.filter(s=>!isNaN(num(s))).length>=a.length/2,d=a.length&&a.filter(s=>readDate(bald(s))).length>=a.length/2;return[{t:d?'Sort oldest first':n?'Sort smallest first':'Sort A to Z',i:'asc',go:()=>sortCol(i,c,1)},{t:d?'Sort newest first':n?'Sort largest first':'Sort Z to A',i:'desc',go:()=>sortCol(i,c,-1)}]};
function numMenu(i,c,px,py,from){
  const k=colKind(segs[i],c);menu([['raw','Plain, '],['num','Number, '],...Object.entries(CUR).map(([a,b])=>[a,b+', ']),['pct','Percent, ']].map(([a,t])=>({t:t+fmtNum(a==='pct'?12.5:1234.5,a),on:k===a,go:()=>formatCol(i,c,a)})),px,py,true,from);
}
function colMenu(i,c,b){
  const x=segs[i],q=b.getBoundingClientRect(),px=q.right,py=q.bottom+4;
  menu([...sortItems(i,c),null,{t:'Number format…',i:'hash',go:()=>numMenu(i,c,px,py,b)},...['left','center','right'].map(a=>({t:'Align '+a,on:x.al[c]===a,go:()=>{x.al[c]=a;redraw(i,0,c)}})),null,
    {t:'Insert column left',i:'colm',go:()=>addCol(i,c)},{t:'Insert column right',i:'colm',go:()=>addCol(i,c+1)},...(x.w.length>1?[{t:'Delete column',i:'trash',red:true,go:()=>delCol(i,c,0)}]:[])],px,py,true,b);
}
function delCol(i,c,r){const x=segs[i];undoable('Column deleted',()=>{shiftCharts(i,c,-1);x.tot?.splice(c,1);x.rows.forEach(a=>a.splice(c,1));x.w.splice(c,1);x.al.splice(c,1);const z=x.w.reduce((a,b)=>a+b,0);x.w=x.w.map(v=>v/z*100);redraw(i,r,Math.max(0,c-1))})}
$('body').addEventListener('click',e=>{const b=e.target.closest('.cm');if(b)colMenu(+b.closest('.tbl').dataset.s,+b.dataset.k,b)});
/* a number typed into a column where every other number has one format takes that format */
let cellWas=null;
$('body').addEventListener('focusin',e=>{if(e.target.matches('.cell'))cellWas=e.target.value});
$('body').addEventListener('focusout',e=>{
  const t=e.target;if(!t.matches('.cell')||locked||!t.isConnected||cellWas===null||t.value===cellWas)return;cellWas=null;const x=segs[t.closest('.tbl').dataset.s],[r,c]=rc(t);if(!r||!x)return;
  const v=num(t.value),k=colKind(x,c,r);if(isNaN(v)||!k||k==='raw'||!/^[-−]?[\d.,\s]+$/.test(t.value.trim())||colVals(x,c,r).filter(s=>!isNaN(num(s))).length<2)return;
  const d=Math.max(places(v),...colVals(x,c,r).map(num).filter(n=>!isNaN(n)).map(places)),s=fmtNum(v,k,d);if(s!==t.value){t.value=x.rows[r][c]=s;changed()}
});

/* ---------- charts: drawn from the table above them; ```chart in the Markdown ---------- */
const KINDS={columns:['Columns','bars'],bars:['Bars','hbars'],line:['Line','line'],donut:['Donut','donut'],stack:['Stacked columns','stack'],area:['Area','area'],hist:['Histogram','histo'],scatter:['Scatter','scatter'],box:['Box plot','box'],corr:['Correlation','corr']}, KORD=['columns','stack','bars','line','area','donut','hist','box','scatter','corr'], COMB={'':'Keep every row',sum:'Add up same labels',average:'Average same labels'};
function readChart(v){const o={};for(const l of v.split('\n')){const m=l.match(/^\s*(\w+)\s*:\s*(.*?)\s*$/);if(m)o[m[1].toLowerCase()]=m[2]}return{chart:true,type:Object.hasOwn(KINDS,o.type)?o.type:'columns',x:Math.max(0,(parseInt(o.labels)||1)-1),y:[...new Set((o.values||'').split(',').map(n=>parseInt(n)-1).filter(n=>n>=0))].slice(0,8),agg:Object.hasOwn(COMB,o.combine)?o.combine:''}}
const chartMD=x=>'```chart\n'+`type: ${x.type}\nlabels: ${x.x+1}\nvalues: ${x.y.map(n=>n+1).join(', ')}\n${x.agg?`combine: ${x.agg}\n`:''}`+'```';
const tableOf=(a,i)=>{for(let k=i-1;k>=0;k--)if(a[k].table)return a[k];return a.slice(i+1).find(x=>x.table)||null};
const numCols=t=>t.w.map((_,c)=>c).filter(c=>{const a=colVals(t,c),n=a.filter(s=>!isNaN(num(s))&&!readDate(bald(s))).length;return n&&n>=a.length*.6});
function chartFor(t){ // a sensible first chart: words or dates as labels, columns of a similar size together
  const N=numCols(t),x=Math.max(0,t.w.findIndex((_,c)=>!N.includes(c))),top=c=>Math.max(...colVals(t,c).map(s=>Math.abs(num(s))).filter(v=>!isNaN(v))),y0=N.find(c=>c!==x),y=y0==null?[]:N.filter(c=>c!==x&&top(c)<=top(y0)*8&&top(c)>=top(y0)/8&&/%\s*$/.test(colVals(t,c)[0])===/%\s*$/.test(colVals(t,y0)[0])).slice(0,4);
  const L=colVals(t,x);return{chart:true,type:L.length>2&&L.filter(s=>readDate(bald(s))).length>=L.length*.8?'line':'columns',x,y,agg:''};
}
function chartsOf(i){const out=[];let first=true;for(let k=0;k<i;k++)if(segs[k].table)first=false;segs.forEach((x,k)=>{if(x.chart&&tableOf(segs,k)===segs[i])out.push(x)});return out}
function shiftCharts(i,at,d){for(const x of chartsOf(i)){const m=c=>d>0?c>=at?c+1:c:c===at?-1:c>at?c-1:c;x.x=Math.max(0,m(x.x));x.y=x.y.map(m).filter(c=>c>=0)}}
function chartUnder(i){const x=chartFor(segs[i]);if(!x.y.length){toast('Add some numbers to the table first');return}undoable('Chart added',()=>{rebuild([...segs.slice(0,i+1),x,...segs.slice(i+1)]);$('body').querySelector(`.chart[data-s="${segs.indexOf(x)}"]`)?.scrollIntoView({block:'nearest'})})}
function addChart(){
  const here=+act().closest('[data-s]').dataset.s,t=tableOf(segs,here);let x;
  if(t){x=chartFor(t);addBlock(x,true)}else{x={chart:true,type:'columns',x:0,y:[1],agg:''};addTable([['Month','Amount'],['January','40'],['February','65'],['March','52']]);const i=segs.findLastIndex(s=>s.table&&s.rows[0][0]==='Month');rebuild([...segs.slice(0,i+1),x,...segs.slice(i+1)]);const h=past.get(cur);if(h?.i>1){h.a.splice(h.i-1,1);h.i--}toast('Edit the table and the chart follows')}
  const k=segs.indexOf(x);at(k+1,0);$('body').querySelector(`.chart[data-s="${k}"]`)?.scrollIntoView({block:'nearest'});
}
const head=(t,c)=>bald(t.rows[0][c]||'')||'Column '+(c+1);
const dd=(k,t)=>`<button type="button" data-ch="${k}" aria-haspopup="menu"><span>${esc(t)}</span>${svg('down')}</button>`;
function chartBar(x,i){
  const t=tableOf(segs,i),y=t?x.y.filter(c=>c<t.w.length).slice(0,ONE[x.type]?1:8):[],T=x.type,vs=y.length===1?head(t,y[0]):y.length?y.length+' columns':'none',h=t&&head(t,Math.min(x.x,t.w.length-1));
  return dd('type',KINDS[T][0])+(t?(T==='hist'||T==='corr'||T==='box'&&y.length!==1?'':dd('x',({scatter:'Across: ',box:'Group by: '}[T]||'Labels: ')+h))+dd('y',({scatter:'Up: ',corr:'Compare: '}[T]||'Values: ')+vs)+(x.agg&&!STAT[T]?dd('agg',COMB[x.agg]):''):'')+`<button type="button" class="icon red" data-ch="del" aria-label="Remove chart" data-tip="Remove chart">${svg('trash')}</button>`}
const chartHTML=(x,i)=>`<div class="chart" data-s="${i}" tabindex="0" role="group" aria-label="Chart">${locked?'':`<div class="sh">${chartBar(x,i)}</div>`}<figure class="cv"></figure></div>`;
function chartMenu(i,k,b){
  const x=segs[i],t=tableOf(segs,i),q=b.getBoundingClientRect(),set=(f,again)=>{f();const p=$('body').querySelector(`.chart[data-s="${i}"]`);p.querySelector('.sh').innerHTML=chartBar(x,i);changed();const n=p.querySelector(`[data-ch="${k}"]`)||p.querySelector('[data-ch=type]');n.focus();if(again)chartMenu(i,k,n)};
  if(k==='del')return removeBlock(i);
  if(k==='type')menu([...KORD.map(a=>({t:KINDS[a][0],i:KINDS[a][1],on:x.type===a,go:()=>set(()=>{x.type=a;suit(x,t)})})),...(STAT[x.type]?[]:[null]),...(STAT[x.type]?[]:Object.entries(COMB)).map(([a,n])=>({t:n,on:x.agg===a,go:()=>set(()=>{x.agg=a})}))],q.left,q.bottom+4,false,b);
  else if(k==='agg')menu(Object.entries(COMB).map(([a,n])=>({t:n,on:x.agg===a,go:()=>set(()=>{x.agg=a})})),q.left,q.bottom+4,false,b);
  else if(k==='x')menu(t.w.map((_,c)=>c).filter(c=>x.type!=='scatter'||numCols(t).includes(c)).map(c=>({t:head(t,c),on:x.x===c,go:()=>set(()=>{x.x=c;if(x.type==='scatter')suit(x,t)})})),q.left,q.bottom+4,false,b);
  else{const N=numCols(t).filter(c=>x.type!=='scatter'||c!==x.x),mx=x.type==='scatter'?3:x.type==='corr'?8:6;menu(N.length?N.map(c=>({t:head(t,c),on:ONE[x.type]?x.y[0]===c:x.y.includes(c),go:()=>set(()=>{x.y=ONE[x.type]?[c]:x.y.includes(c)?x.y.filter(y=>y!==c):x.y.length<mx?[...x.y,c].sort((a,b)=>a-b):x.y},!ONE[x.type])})):[{t:'No column has numbers yet',go:()=>{}}],q.left,q.bottom+4,false,b)}
}
$('body').addEventListener('click',e=>{const b=e.target.closest('[data-ch]');if(b)chartMenu(+b.closest('.chart').dataset.s,b.dataset.ch,b)});
/* data for drawing */
function chartData(x,t){
  if(!t)return{err:'This chart reads the table above it. Add a table to see it.'};
  const N=numCols(t),xi=Math.min(x.x,t.w.length-1),y=x.y.filter(c=>N.includes(c)).slice(0,x.type==='donut'?1:6);if(!y.length)return{err:x.y.length?'The chosen columns have no numbers yet.':'Choose a column of numbers to see a chart.'};
  let rows=t.rows.slice(1).filter(r=>!TOTAL.test(bald(r[xi]))&&(r[xi].trim()||y.some(c=>!isNaN(num(r[c]))))).map(r=>({l:bald(r[xi])||'No label',v:y.map(c=>num(r[c])),s:y.map(c=>bald(r[c]))}));
  if(x.agg){const m=new Map();for(const r of rows){const k=r.l.toLowerCase(),g=m.get(k)||{l:r.l,a:y.map(()=>[])};r.v.forEach((v,j)=>{if(!isNaN(v))g.a[j].push(v)});m.set(k,g)}rows=[...m.values()].map(g=>({l:g.l,v:g.a.map(a=>a.length?a.reduce((p,q)=>p+q,0)/(x.agg==='sum'?1:a.length):NaN)}))}
  const kinds=y.map(c=>unitOf(t,c)),kind=kinds.every(k=>k===kinds[0])&&(CUR[kinds[0]]||kinds[0]==='pct')?kinds[0]:'',clash=y.some(c=>N.indexOf(c)>5),color=y.map((c,j)=>`var(--d${(clash?j:N.indexOf(c))+1})`);
  return{rows,names:y.map(c=>head(t,c)),color,kind,xn:head(t,xi),say:(v,s)=>s||fmtNum(v,kind||'num',Math.min(2,places(v)))};
}
const ruler=document.createElement('canvas').getContext('2d'), wide=(t,w=500)=>{ruler.font=w+' 12px '+getComputedStyle(document.body).fontFamily;return ruler.measureText(t).width};
const cutTo=(t,w)=>{if(wide(t)<=w)return t;let a=0,b=t.length;while(a<b){const m=a+b+1>>1;wide(t.slice(0,m)+'…')<=w?a=m:b=m-1}return a?t.slice(0,a).trimEnd()+'…':''};
const short=(v,k)=>{const a=Math.abs(v),[q,u]=a>=1e9?[1e9,'B']:a>=1e6?[1e6,'M']:a>=1e4?[1e3,'K']:[1,''],d=v/q;return u?(v<0?'-':'')+(CUR[k]?SIGN[k][+comma()]:'')+plainNum(d,places(+d.toFixed(1)))+u:CUR[k]&&Number.isInteger(v)?(v<0?'-':'')+SIGN[k][+comma()]+plainNum(v,0):fmtNum(v,k||'num',Math.min(2,places(v)))};
function scale(vals,zero,count){let lo=Math.min(...vals),hi=Math.max(...vals);if(zero||zero!==null&&lo>0&&lo<hi*.6||lo===hi){lo=Math.min(0,lo);hi=Math.max(0,hi)}if(lo===hi)hi=lo+1;const raw=(hi-lo)/count,p=10**Math.floor(Math.log10(raw)),s=[1,2,2.5,5,10].find(m=>m*p>=raw-1e-12)*p;lo=Math.floor(lo/s+1e-9)*s;hi=Math.ceil(hi/s-1e-9)*s;const t=[];for(let k=0;lo+k*s<=hi+s/2;k++)t.push(+(lo+k*s).toPrecision(12));return{lo,hi,t}}
const barPath=(x,y,w,h,dir)=>{const r=Math.min(4,w/2,h);if(h<.5||w<.5)return'';const v={up:`M${x} ${y+h}V${y+r}q0-${r} ${r}-${r}h${w-2*r}q${r} 0 ${r} ${r}V${y+h}Z`,down:`M${x} ${y}V${y+h-r}q0 ${r} ${r} ${r}h${w-2*r}q${r} 0 ${r}-${r}V${y}Z`}[dir];if(v)return v;const q=Math.min(4,h/2,w);return dir==='right'?`M${x} ${y}h${w-q}q${q} 0 ${q} ${q}v${h-2*q}q0 ${q}-${q} ${q}h${q-w}Z`:`M${x+w} ${y}h${q-w}q-${q} 0-${q} ${q}v${h-2*q}q0 ${q} ${q} ${q}h${w-q}Z`};
function drawChart(f,x,t){
  const W=Math.floor(f.clientWidth-32);if(W<60)return;f._d=null;if(STAT[x.type])return drawStat(f,x,t,W);const D=chartData(x,t);if(D.err||!D.rows.length){f.innerHTML=`<p>${esc(D.err||'Fill in some rows to see a chart.')}</p>`;return}
  const{rows,names,color,kind,xn,say}=D,n=rows.length,S=names.length,vals=rows.flatMap(r=>r.v).filter(v=>!isNaN(v)),f1=v=>v.toFixed(1),key=S>1?`<div class="key">${names.map((a,j)=>`<span><i class="sq" style="background:${color[j]}"></i>${esc(a)}</span>`).join('')}</div>`:`<div class="cap">${esc(names[0])} by ${esc(xn.toLowerCase()===xn.toUpperCase()?xn:xn)}</div>`;
  const label=`${KINDS[x.type][0]} chart. ${names.join(', ')} by ${xn}. `+rows.slice(0,12).map(r=>r.l+': '+r.v.map((v,j)=>isNaN(v)?'none':say(v,r.s?.[j])).join(', ')).join('. ')+(n>12?`. And ${n-12} more.`:''),open=(w,h)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">`;
  if(!vals.length){f.innerHTML='<p>Fill in some numbers to see a chart.</p>';return}
  if(x.type==='donut'){
    let a=rows.map(r=>({l:r.l,v:r.v[0],s:r.s?.[0]})).filter(r=>r.v>0).sort((p,q)=>q.v-p.v);const lost=rows.filter(r=>r.v[0]<0).length;if(!a.length){f.innerHTML='<p>A donut needs numbers above zero.</p>';return}
    if(a.length>6){const o=a.slice(5);a=[...a.slice(0,5),{l:`Other (${o.length})`,v:o.reduce((s,r)=>s+r.v,0),other:true}]}
    const sum=a.reduce((s,r)=>s+r.v,0),R=92,q=60;let at=-Math.PI/2;
    const arcs=a.map((r,j)=>{const w=r.v/sum*2*Math.PI,c=r.other?'var(--p0)':`var(--p${j+1})`,g=a.length>1?1:0;r.c=c;const P=(R,g,A)=>`${f1(95+R*Math.cos(A))} ${f1(95+R*Math.sin(A))}`;let d;
      if(a.length===1)d=`M95 3a92 92 0 1 1-.01 0ZM95 35a60 60 0 1 0 .01 0Z`;else{const go=Math.min(w/2.2,g/R),gi=Math.min(w/2.2,g/q),big=w-2*go>Math.PI?1:0;d=`M${P(R,0,at+go)}A${R} ${R} 0 ${big} 1 ${P(R,0,at+w-go)}L${P(q,0,at+w-gi)}A${q} ${q} 0 ${big} 0 ${P(q,0,at+gi)}Z`}at+=w;return`<path d="${d}" fill="${c}" fill-rule="evenodd" data-k="${j}"/>`}).join('');
    const pc=v=>{const p=v/sum*100;return p<1?'<1%':Math.round(p)+'%'};
    f.innerHTML=`<div class="cap">${esc(names[0])} by ${esc(xn)}</div><div class="donut${W<440?' tight':''}">${open(190,190)}${arcs}<text class="v" x="95" y="96" text-anchor="middle" style="font-size:18px;font-weight:600;letter-spacing:-.1px">${esc(short(sum,kind))}</text><text x="95" y="113" text-anchor="middle">Total</text></svg><ul>${a.map((r,j)=>`<li data-k="${j}"><i class="sq" style="background:${r.c}"></i><span>${esc(r.l)}</span><b>${esc(say(r.v,r.s))}</b><i>${pc(r.v)}</i></li>`).join('')}</ul></div>${lost?`<p class="foot">${lost===1?'1 row below zero is':lost+' rows below zero are'} left out.</p>`:''}`;
    f._d={donut:true};return;
  }
  const horiz=x.type==='bars',area=x.type==='area',line=x.type==='line'||area,stack=x.type==='stack'&&S>1;let o='',H,g;
  if(horiz){
    const L=Math.min(W*.36,Math.max(...rows.map(r=>wide(r.l)))+2),b=S>1?Math.max(6,Math.min(14,40/S)):16,slot=S*b+(S-1)*2+14,sc=S===1?{lo:Math.min(0,...vals),hi:Math.max(0,...vals)||1,t:[0]}:scale(vals,true,Math.max(2,Math.floor(W/130))),tip=S===1?Math.max(...rows.map(r=>isNaN(r.v[0])?0:wide(short(r.v[0],kind))))+8:8,x0=L+12+(sc.lo<0&&S===1?tip:0),w=W-x0-tip,X=v=>x0+(v-sc.lo)/(sc.hi-sc.lo)*w;H=n*slot+(S>1?22:0);const skip=S>1?Math.ceil((Math.max(...sc.t.map(v=>wide(short(v,kind))))+14)/(w/Math.max(1,sc.t.length-1))):1;
    o+=sc.t.map((v,k)=>`<path d="M${f1(X(v))} 0V${n*slot}" stroke="${v?'var(--line)':'var(--line2)'}"/>${S>1&&k%skip===0?`<text x="${f1(X(v))}" y="${H-4}" text-anchor="middle">${esc(short(v,kind))}</text>`:''}`).join('');
    rows.forEach((r,k)=>{const y=k*slot+7;o+=`<text x="${f1(L)}" y="${f1(y+(slot-14)/2+4)}" text-anchor="end">${esc(cutTo(r.l,L))}</text>`;r.v.forEach((v,j)=>{if(isNaN(v))return;const a=X(Math.min(0,v)),c=X(Math.max(0,v));o+=`<path d="${barPath(+f1(a),+f1(y+j*(b+2)),+f1(c-a),b,v<0?'left':'right')}" fill="${color[j]}"/>`;if(S===1)o+=`<text class="v" x="${f1(v<0?a-6:c+6)}" y="${f1(y+b/2+4)}" text-anchor="${v<0?'end':'start'}">${esc(short(v,kind))}</text>`})});
    g={at:(px,py)=>Math.floor(py/slot),band:k=>`<rect x="0" y="${k*slot}" width="${W}" height="${slot}" rx="6"/>`,pt:k=>[W/2,(k+.5)*slot]};
  }else{
    const top=18,plot=200,tot=stack?rows.flatMap(r=>[r.v.filter(v=>v>0).reduce((a,b)=>a+b,0),r.v.filter(v=>v<0).reduce((a,b)=>a+b,0)]):vals,sc=scale(tot,!line||area,4),L=Math.max(...sc.t.map(v=>wide(short(v,kind))))+10,w=W-L-(line?10:0),slot=w/(line?Math.max(1,n-1):n),Y=v=>top+(sc.hi-v)/(sc.hi-sc.lo)*plot,X=k=>n===1&&line?L+w/2:L+(line?k*slot:(k+.5)*slot);H=top+plot+26;
    o+=sc.t.map(v=>`<path d="M${f1(L)} ${f1(Y(v))}H${W}" stroke="${v?'var(--line)':'var(--line2)'}"/><text x="${f1(L-10)}" y="${f1(Y(v)+4)}" text-anchor="end">${esc(short(v,kind))}</text>`).join('');
    const lw=Math.max(...rows.map(r=>wide(r.l))),fits=lw+8<=slot,room=Math.max(slot-6,0),every=fits||!line&&room>=48?1:Math.ceil((Math.min(lw,90)+12)/slot);
    rows.forEach((r,k)=>{if(k%every)return;const s=cutTo(r.l,every===1&&!line?room:every===1?slot:90),half=wide(s)/2,cx=Math.max(half,Math.min(W-half,X(k)));o+=`<text x="${f1(cx)}" y="${H-6}" text-anchor="middle">${esc(s)}</text>`});
    if(line){names.forEach((_,j)=>{let d='',pen=false,lone=[],end=null;rows.forEach((r,k)=>{const v=r.v[j];if(isNaN(v)){pen=false;return}d+=`${pen?'L':'M'}${f1(X(k))} ${f1(Y(v))}`;if(!pen&&isNaN(rows[k+1]?.v[j]??NaN)&&k<n-1)lone.push(k);pen=true;end=k});if(area){let g=[],fl=()=>{if(g.length)o+=`<path d="M${f1(X(g[0]))} ${f1(Y(0))}${g.map(k=>`L${f1(X(k))} ${f1(Y(rows[k].v[j]))}`).join('')}L${f1(X(g[g.length-1]))} ${f1(Y(0))}Z" fill="${color[j]}" fill-opacity=".12"/>`;g=[]};rows.forEach((r,k)=>isNaN(r.v[j])?fl():g.push(k));fl()}
        const dot=k=>`<circle cx="${f1(X(k))}" cy="${f1(Y(rows[k].v[j]))}" r="4" fill="${color[j]}" stroke="var(--card)" stroke-width="2"/>`;o+=`<path d="${d}" fill="none" stroke="${color[j]}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`+lone.map(dot).join('')+(end!=null?dot(end):'')});
      if(S===1){const k=rows.findLastIndex(r=>!isNaN(r.v[0])),s=short(rows[k].v[0],kind),half=wide(s)/2;o+=`<text class="v" x="${f1(Math.min(W-half,X(k)))}" y="${f1(Y(rows[k].v[0])-10)}" text-anchor="middle">${esc(s)}</text>`}}
    else if(stack){const b=Math.max(2,Math.min(32,slot*.6)),cap=rows.every(r=>wide(short(r.v.filter(v=>!isNaN(v)).reduce((p,q)=>p+q,0),kind))+6<=slot);
      rows.forEach((r,k)=>{let up=0,dn=0;const ps=r.v.map((v,j)=>[v,j]).filter(([v])=>v),lu=ps.findLast(p=>p[0]>0),ld=ps.findLast(p=>p[0]<0);for(const p of ps){const[v,j]=p,a=v>0?up:dn,z=a+v;v>0?up=z:dn=z;const y0=Y(Math.max(a,z)),h=Math.max(.6,Math.abs(Y(a)-Y(z))-(p===lu||p===ld?0:2)),bx=+f1(X(k)-b/2),y1=p===lu||v<0?y0:y0+2;o+=p===lu||p===ld?`<path d="${barPath(bx,+f1(y1),+f1(b),+f1(h),v<0?'down':'up')}" fill="${color[j]}"/>`:`<rect x="${bx}" y="${f1(y1)}" width="${f1(b)}" height="${f1(h)}" fill="${color[j]}"/>`}
        if(cap&&up&&!dn)o+=`<text class="v" x="${f1(X(k))}" y="${f1(Y(up)-6)}" text-anchor="middle">${esc(short(up,kind))}</text>`})}
    else{const b=Math.max(2,Math.min(24,(slot*.72-(S-1)*2)/S)),gw=S*b+(S-1)*2,cap=S===1&&rows.every(r=>isNaN(r.v[0])||wide(short(r.v[0],kind))+6<=slot);
      rows.forEach((r,k)=>r.v.forEach((v,j)=>{if(isNaN(v))return;const a=Y(Math.max(0,v)),c=Y(Math.min(0,v)),bx=X(k)-gw/2+j*(b+2);o+=`<path d="${barPath(+f1(bx),+f1(a),+f1(b),+f1(c-a),v<0?'down':'up')}" fill="${color[j]}"/>`;if(cap)o+=`<text class="v" x="${f1(X(k))}" y="${f1(v<0?c+14:a-6)}" text-anchor="middle">${esc(short(v,kind))}</text>`}))}
    g={at:px=>line?Math.round((px-L)/slot):Math.floor((px-L)/slot),band:k=>line?`<path d="M${f1(X(k))} ${top}V${top+plot}" stroke="var(--ink-tertiary)"/>`+rows[k].v.map((v,j)=>isNaN(v)?'':`<circle cx="${f1(X(k))}" cy="${f1(Y(v))}" r="5" fill="${color[j]}" stroke="var(--card)" stroke-width="2"/>`).join(''):`<rect x="${f1(L+k*slot)}" y="${top}" width="${f1(slot)}" height="${plot}" rx="6"/>`,pt:k=>[X(k),Math.min(...rows[k].v.filter(v=>!isNaN(v)).map(Y),top+plot)]};
  }
  f.innerHTML=key+open(W,H)+(line?'':'<g class="hv" fill="var(--s3)" fill-opacity=".6"></g>')+o+(line?'<g class="hv"></g>':'')+'</svg>';
  f._d={g,rows,names,color,say,W,H};
}
/* every chart inside root; redrawn only when its table, settings or width changed */
const chartRo=new ResizeObserver(a=>{for(const{target:f}of a){if(!f.isConnected)chartRo.unobserve(f);else if(f._x&&Math.abs(f.clientWidth-(f._w||0))>1){f._w=f.clientWidth;drawChart(f,f._x,f._t)}}});
function charts(root){
  const A=root.id==='body'?segs:null;tipHide();
  root.querySelectorAll('.chart').forEach(p=>{const f=p.querySelector('.cv'),x=A?A[p.dataset.s]:root._c[p.dataset.c].x,t=A?tableOf(A,+p.dataset.s):root._c[p.dataset.c].t,k=JSON.stringify([x,t?.rows,conf.num]);if(f._k===k&&f._w===f.clientWidth)return;if(A&&f._k&&f._k!==k&&!locked){const s=p.querySelector('.sh'),h=chartBar(x,+p.dataset.s);if(!s.contains(document.activeElement))s.innerHTML=h}f._k=k;f._x=structuredClone(x);f._t=t&&structuredClone(t);f._w=f.clientWidth;drawChart(f,f._x,f._t);chartRo.observe(f)});
}
/* Markdown for Preview and Version history, with its charts */
let mdCharts=[];
function show(el,html){el.classList.toggle('big',html.length>2e5);el._c=mdCharts;el.innerHTML=html;charts(el);mathAll(el)}
const tipHide=()=>{const t=$('ctip');if(!t.hidden)t.hidden=true;document.querySelectorAll('.cv .hv').forEach(g=>{if(g.firstChild)g.innerHTML=''});document.querySelectorAll('.donut li.on').forEach(l=>l.classList.remove('on'))};
function chartTip(e){
  const f=e.target.closest?.('.cv');if(!f?._d){tipHide();return}const d=f._d;
  if(d.donut){const k=e.target.closest('[data-k]')?.dataset.k;tipHide();if(k!=null)f.querySelector(`li[data-k="${k}"]`).classList.add('on');return}
  const s=f.querySelector('.cv svg,svg'),r=s.getBoundingClientRect(),q=r.width/d.W,px=(e.clientX-r.left)/q,py=(e.clientY-r.top)/q;if(py<0||py>d.H||px<0){tipHide();return}
  if(d.pick){const h=d.pick(px,py);if(!h){tipHide();return}f.querySelector('.hv').innerHTML=h.mark;const t=$('ctip');t.innerHTML=`<b>${esc(h.t)}</b>`+h.r.map(([c,a,v])=>`<div>${c&&c!=='transparent'?`<i class="sq" style="background:${c.replace(/var\((.*)\)/,(_,c)=>getComputedStyle(f).getPropertyValue(c))}"></i>`:''}<span>${esc(a)}</span><strong>${esc(v)}</strong></div>`).join('');const home=$('hist').open?$('hist'):document.body;if(t.parentNode!==home)home.append(t);t.hidden=false;const x=r.left+h.at[0]*q,w=t.offsetWidth;place(t,x+w+24>innerWidth?x-w-14:x+14,r.top+h.at[1]*q-t.offsetHeight/2);return}
  const k=Math.max(0,Math.min(d.rows.length-1,d.g.at(px,py))),row=d.rows[k];if(f._hk!==k||!f.querySelector('.hv').firstChild){f.querySelector('.hv').innerHTML=d.g.band(k);f._hk=k}
  const t=$('ctip');t.innerHTML=`<b>${esc(row.l)}</b>`+row.v.map((v,j)=>`<div><i class="sq" style="background:${d.color[j].replace(/var\((.*)\)/,(_,c)=>getComputedStyle(f).getPropertyValue(c))}"></i><span>${esc(d.names[j])}</span><strong>${isNaN(v)?'–':esc(d.say(v,row.s?.[j]))}</strong></div>`).join('');
  const home=$('hist').open?$('hist'):document.body;if(t.parentNode!==home)home.append(t);t.hidden=false;const[cx]=d.g.pt(k),x=r.left+cx*q,w=t.offsetWidth;place(t,x+w+24>innerWidth?x-w-14:x+14,e.clientY-t.offsetHeight/2);
}
document.addEventListener('pointermove',e=>{if(!$('ctip').hidden||e.target.closest?.('.cv'))chartTip(e)});document.addEventListener('pointerdown',e=>{if(!$('ctip').hidden||e.target.closest?.('.cv'))chartTip(e)});$('scroll').addEventListener('scroll',tipHide);document.addEventListener('pointerleave',tipHide);

/* ---------- find and replace ---------- */
let fOn=false,fHits=[],fI=0,fCase=false;
const canMark=!!(window.CSS?.highlights&&window.Highlight);
const textRange=(root,a,b)=>{const w=document.createTreeWalker(root,4),r=document.createRange();let n=0,t,s=false;while(t=w.nextNode()){if(!s&&a<n+t.length){r.setStart(t,a-n);s=true}if(s&&b<=n+t.length){r.setEnd(t,b-n);return r}n+=t.length}return null};
function fScan(){
  const q=$('fq').value,out=[];if(!q||!cur)return out;const low=s=>{if(fCase)return s;const l=s.toLowerCase();return l.length===s.length?l:s},Q=fCase?q:q.toLowerCase(),each=(v,go)=>{const V=low(v);for(let a=V.indexOf(Q);a>=0&&out.length<5000;a=V.indexOf(Q,a+Q.length))go(a,a+Q.length)};
  if(mode==='read'){const w=document.createTreeWalker($('view'),4);let s='',t,p=null;const at=[];while(t=w.nextNode()){if(t.parentElement.closest('svg,.sh,.katex'))continue;const b=t.parentElement.closest('p,li,h1,h2,h3,td,th,blockquote,pre,div');if(p&&b!==p)s+='\n';p=b;at.push([s.length,t]);s+=t.data}
    each(s,(a,b)=>{const f=p=>at.findLast(x=>x[0]<=p),x=f(a),y=f(b-1),r=document.createRange();r.setStart(x[1],a-x[0]);r.setEnd(y[1],b-y[0]);out.push({r})});return out}
  segs.forEach((x,i)=>{if(x.table)x.rows.forEach((r,j)=>r.forEach((v,k)=>each(v,(a,b)=>out.push({i,c:[j,k],a,b}))));else if(!isBlock(x)||x.code)each(x.v,(a,b)=>out.push({i,a,b}))});return out;
}
const fEl=h=>h.c?$('body').querySelector(`.tbl[data-s="${h.i}"] [data-c="${h.c}"]`):area(h.i);
const fRange=h=>{if(h.r)return h.r;const t=fEl(h);if(!t)return null;return t.range?t.range(h.a,h.b):textRange(t.parentNode.querySelector('pre'),h.a,h.b)};
function fDraw(go){
  if(!fOn)return;fHits=fScan();fI=Math.max(0,Math.min(fI,fHits.length-1));const q=$('fq').value,n=fHits.length;
  $('fn').textContent=q?n?`${fI+1} of ${n}${n>=5000?'+':''}`:'No matches':'';for(const k of['fprev','fnext','fone','fall'])$(k).disabled=!n;
  if(canMark){CSS.highlights.delete('find');CSS.highlights.delete('findnow');if(n){const rs=fHits.slice(0,2000).map(fRange),now=fHits[fI]&&fRange(fHits[fI]);CSS.highlights.set('find',new Highlight(...rs.filter((r,i)=>r&&i!==fI)));if(now){const h=new Highlight(now);h.priority=1;CSS.highlights.set('findnow',h)}}}
  if(go&&n){const r=fRange(fHits[fI]),hid=r&&(r.startContainer.parentElement||r.startContainer).closest('.fold');if(hid){let e=r.startContainer.parentElement;e=e.closest('.txt>.ln')||e.closest('#body>*,#view>*');if(e)unfold(e)}let b=r?.getBoundingClientRect();if(b&&!b.height)b=(r.startContainer.nodeType===3?r.startContainer.parentElement.closest('.ln,.cg'):r.startContainer)?.getBoundingClientRect();const s=$('scroll').getBoundingClientRect();if(b&&(b.top<s.top+24||b.bottom>s.bottom-24))$('scroll').scrollTop+=b.top-s.top-s.height/3;
    const sc=(r?.startContainer.parentElement)?.closest('.cs,.ts,.tv,pre');if(sc&&b){const c=sc.getBoundingClientRect();if(b.right>c.right-12)sc.scrollLeft+=b.right-c.right+60;else if(b.left<c.left)sc.scrollLeft-=c.left-b.left+60}}
}
const fStep=d=>{if(!fHits.length)return;fI=(fI+d+fHits.length)%fHits.length;fDraw(true)};
function fOpen(rep){
  if(!cur)return;const t=document.activeElement,sel=mode==='read'?String(getSelection()):$('body').contains(t)&&t.value!=null?t.value.slice(t.selectionStart,t.selectionEnd):'';fOn=true;$('fbar').hidden=false;
  if(rep&&mode==='read'&&!locked)setMode('write');if(rep!=null)fRep(rep&&!locked);if(sel&&sel.length<200&&!sel.includes('\n'))$('fq').value=sel;fI=0;
  if(sel&&mode!=='read'){const w=t.closest('[data-s]'),a=t.selectionStart;fHits=fScan();fI=Math.max(0,fHits.findIndex(h=>h.i===+w.dataset.s&&(!h.c||h.c.join()===t.dataset.c)&&h.a>=a))}
  fDraw(true);$('fq').focus();$('fq').select();
}
function fRep(on){$('frow').hidden=$('fbtns').hidden=!on;$('frepbtn').setAttribute('aria-pressed',on)}
function fClose(stay){
  if(!fOn)return;const h=fHits[fI];fOn=false;$('fbar').hidden=true;if(canMark){CSS.highlights.delete('find');CSS.highlights.delete('findnow')}
  if(stay||!h||h.r||locked)return;const t=fEl(h);if(t){const s=$('scroll').scrollTop;t.focus({preventScroll:true});t.setSelectionRange(h.a,h.b);$('scroll').scrollTop=s}
}
function fReplace(all){
  if(mode==='read'||locked||!fHits.length)return;const w=$('frq').value,L=all?fScan():[fHits[fI]],c=L.length,h0=L[0],top=$('scroll').scrollTop;
  for(const h of L.slice().reverse()){const x=segs[h.i],f=v=>v.slice(0,h.a)+w+v.slice(h.b);if(h.c)x.rows[h.c[0]][h.c[1]]=f(x.rows[h.c[0]][h.c[1]]);else x.v=f(x.v)}
  const go=()=>{rebuild(split(join(segs)));editor()};all?undoable(c===1?'1 match replaced':c+' matches replaced',go):go();$('scroll').scrollTop=top;
  if(!all){const N=fScan(),pos=h=>[h.i,h.c?.[0]??0,h.c?.[1]??0,h.a],end=[h0.i,h0.c?.[0]??0,h0.c?.[1]??0,h0.a+w.length],ge=(a,b)=>{for(let k=0;k<4;k++)if(a[k]!==b[k])return a[k]>b[k];return true},k=N.findIndex(h=>ge(pos(h),end));fI=k<0?0:k}
  fDraw(true);
}
$('fq').oninput=()=>{fI=0;fDraw(true)};$('fnext').onclick=()=>fStep(1);$('fprev').onclick=()=>fStep(-1);$('fx').onclick=()=>fClose();
$('fcase').onclick=()=>{fCase=!fCase;$('fcase').setAttribute('aria-pressed',fCase);fI=0;fDraw(true)};
$('frepbtn').onclick=()=>{const on=$('frow').hidden;if(on&&mode==='read')setMode('write');fRep(on);(on?$('frq'):$('fq')).focus();fDraw()};$('fone').onclick=()=>fReplace();$('fall').onclick=()=>fReplace(true);
$('fbar').addEventListener('keydown',e=>{
  if(e.isComposing)return;const mod=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();if(e.key==='Escape'){e.preventDefault();e.stopPropagation();fClose()}
  else if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();e.stopPropagation();if(e.target.id==='frq')fReplace(mod);else fStep(e.shiftKey?-1:1)}
  else if(mod&&k==='z'&&!e.target.value){e.preventDefault();e.stopPropagation();timeTravel(e.shiftKey?1:-1);fDraw()}
});

/* ---------- graph: notes are dots, links are lines ---------- */
let G2={n:[],e:[],m:new Map(),key:''},gv={x:0,y:0,k:1},gHot=null,gHeat=0,gRaf=0,gFit=true,gFocus=null;
const still=matchMedia('(prefers-reduced-motion: reduce)');
function graphMode(){const on=view==='graph';document.querySelector('.panel').classList.toggle('graphmode',on);$('graphv').hidden=!on;if(on)graphData();else{cancelAnimationFrame(gRaf);gRaf=0;gFit=true;gHot=gFocus=null}}
function graphData(){
  for(const[k,v]of[['gtags','gtags'],['glone','glone']])$(k).setAttribute('aria-pressed',conf[v]);
  const A=live(),E=[],deg=new Map(),add=(a,b,t)=>{if(a===b)return;E.push([a,b,t]);deg.set(a,(deg.get(a)||0)+1);deg.set(b,(deg.get(b)||0)+1)},seen=new Set();let links=0;
  for(const n of A)for(const k of outLinks(n)){const o=byName().get(k);if(!o||o.id===n.id)continue;const q=n.id<o.id?n.id+'|'+o.id:o.id+'|'+n.id;if(seen.has(q))continue;seen.add(q);links++;add(n.id,o.id)}
  const tg=[];if(conf.gtags){const t=tree(),use=new Set();for(const n of A)for(const g of n.tags)if(t.has('tag:'+g)){add(n.id,'tag:'+g,true);for(let x=t.get('tag:'+g);x&&!use.has(x.key);x=t.get(x.up)){use.add(x.key);if(x.up)add(x.key,x.up,true)}}for(const k of use)tg.push({id:k,l:t.get(k).name,tag:true,c:t.get(k).color})}
  const N=[...A.filter(n=>conf.glone||deg.get(n.id)).map(n=>({id:n.id,l:name(n)})),...tg],key=JSON.stringify([N.map(n=>n.id),E]);
  $('gnote').innerHTML=!N.length?'Nothing to show yet':links?`<span><i></i>Note</span>${tg.length?'<span><i class="t"></i>Tag</span>':''}`:'Type [[ in a note to link it to another one. The links show up here as lines.';
  if(key!==G2.key){
    const old=G2.m,m=new Map();N.forEach((n,i)=>{const o=old.get(n.id),near=!o&&E.find(e=>e[0]===n.id&&old.has(e[1])||e[1]===n.id&&old.has(e[0])),c=near&&old.get(near[0]===n.id?near[1]:near[0]),r=14*Math.sqrt(i+1),a=i*2.4;Object.assign(n,{x:o?.x??(c?c.x+30*Math.cos(a):r*Math.cos(a)),y:o?.y??(c?c.y+30*Math.sin(a):r*Math.sin(a)),vx:0,vy:0,d:deg.get(n.id)||0});n.r=Math.min(15,4.5+Math.sqrt(n.d)*1.9);m.set(n.id,n)});
    const e=E.map(([a,b,t])=>[m.get(a),m.get(b),t]).filter(x=>x[0]&&x[1]);G2={n:N,e,m,key};gHot=gHot&&m.get(gHot.id)||null;gFocus=gFocus&&m.get(gFocus.id)||null;gHeat=1;const t0=performance.now();for(let k=0;k<260&&performance.now()-t0<140;k++)gTick();if(still.matches){while(gHeat>.02&&performance.now()-t0<900)gTick();gHeat=0}
  }else for(const n of N)G2.m.get(n.id).l=n.l;
  gGo();
}
function gTick(){
  const{n:N,e:E}=G2,h=gHeat;for(let i=0;i<N.length;i++){const a=N[i];for(let j=i+1;j<N.length;j++){const b=N[j];let dx=a.x-b.x,dy=a.y-b.y,q=dx*dx+dy*dy;if(q>160000)continue;if(q<1){dx=.5-(i%2);dy=.3;q=1}const f=1500*h/Math.max(q,60),d=Math.sqrt(q);dx*=f/d*1.6;dy*=f/d*1.6;a.vx+=dx;a.vy+=dy;b.vx-=dx;b.vy-=dy}a.vx-=a.x*.012*h;a.vy-=a.y*.012*h}
  for(const[a,b]of E){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,f=(d-78)/d*.09*h,wa=1/Math.max(1,a.d*.45),wb=1/Math.max(1,b.d*.45);a.vx+=dx*f*wa;a.vy+=dy*f*wa;b.vx-=dx*f*wb;b.vy-=dy*f*wb}
  for(const a of N){if(a===gDrag?.n){a.vx=a.vy=0;continue}a.vx*=.62;a.vy*=.62;a.x+=a.vx;a.y+=a.vy}gHeat*=.985;
}
function gFrame(){gRaf=0;if(view!=='graph')return;if(gHeat>.015){gTick();if(gHeat<=.015)gHeat=0}gDraw();if(gHeat)gGo()}
const gGo=()=>{if(!gRaf)gRaf=requestAnimationFrame(gFrame)};
function gFitNow(W,H){const N=G2.n;if(!N.length)return;const a=Math.min(...N.map(n=>n.x)),b=Math.max(...N.map(n=>n.x)),c=Math.min(...N.map(n=>n.y)),d=Math.max(...N.map(n=>n.y));gv.k=Math.max(.15,Math.min(1.6,(W-130)/(b-a+1),(H-120)/(d-c+1)));gv.x=W/2-(a+b)/2*gv.k;gv.y=H/2-(c+d)/2*gv.k-6}
function gDraw(){
  const c=$('gc'),wr=$('gwrap').getBoundingClientRect(),q=devicePixelRatio||1,cw=Math.round(wr.width*q),ch=Math.round(wr.height*q),W=cw/q,H=ch/q;if(!cw||!ch)return;if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch;c.style.width=W+'px';c.style.height=H+'px'} // one canvas pixel per screen pixel, also at 125% or 150% zoom
  if(gFit)gFitNow(W,H);
  const x=c.getContext('2d'),s=getComputedStyle(document.documentElement),C=k=>s.getPropertyValue('--'+k).trim(),sub=C('ink-subtle'),line=C('line2'),pri=C('primary'),pane=C('pane'),hot=gHot||gFocus,near=new Set();if(hot){near.add(hot);for(const[a,b]of G2.e){if(a===hot)near.add(b);if(b===hot)near.add(a)}}
  x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,W,H);const X=n=>n.x*gv.k+gv.x,Y=n=>n.y*gv.k+gv.y,z=Math.max(.55,Math.min(1.5,Math.sqrt(gv.k)));
  for(const[a,b,t]of G2.e){const on=hot&&(a===hot||b===hot);x.globalAlpha=hot&&!on?.25:1;x.strokeStyle=on?pri:t?line:sub;x.lineWidth=on?1.75:t?1:1.4;x.beginPath();x.moveTo(X(a),Y(a));x.lineTo(X(b),Y(b));x.stroke()}
  for(const n of G2.n){x.globalAlpha=hot&&!near.has(n)?.25:1;x.beginPath();x.arc(X(n),Y(n),n.r*z,0,7);if(n.tag){x.fillStyle=pane;x.fill();x.lineWidth=2;x.strokeStyle=n===hot?pri:n.c?getComputedStyle(document.documentElement).getPropertyValue('--t'+n.c):sub;x.stroke()}else{x.fillStyle=n===hot?pri:sub;x.fill();x.lineWidth=2;x.strokeStyle=pane;x.stroke()}}
  x.globalAlpha=1;
  /* labels are ordinary page text, placed on whole screen pixels */
  const box=[],show=[];
  for(const n of[...G2.n].sort((a,b)=>(b===hot)-(a===hot)||near.has(b)-near.has(a)||b.d-a.d)){const on=near.has(n);if(!on&&(hot||gv.k<.45))continue;const px=X(n),py=Y(n)+n.r*z+2;if(px<-100||py<-24||px>W+100||py>H+20)continue;const t=n.l.length>28?n.l.slice(0,27).trimEnd()+'…':n.l,L=gLabel(n,t),r=[px-L.w/2-4,py,px+L.w/2+4,py+18];if(n!==hot&&box.some(b=>r[0]<b[2]&&r[2]>b[0]&&r[1]<b[3]&&r[3]>b[1]))continue;if(!on&&G2.n.some(m=>{if(m===n)return false;const mx=X(m),my=Y(m),k=m.r*z;return mx+k>r[0]&&mx-k<r[2]&&my+k>r[1]&&my-k<r[3]}))continue;box.push(r);show.push([L,px-L.w/2,py,n===hot||on&&!n.tag])}
  const keep=new Set(show.map(a=>a[0]));for(const[id,L]of gLab)if(!keep.has(L)){if(!G2.m.has(id)){L.el.remove();gLab.delete(id)}else if(L.on){L.on=false;L.el.style.visibility='hidden'}}
  for(const[L,lx,ly,strong]of show){L.el.style.transform=`translate(${Math.round(lx*q)/q}px,${Math.round(ly*q)/q}px)`;if(!L.on){L.on=true;L.el.style.visibility='visible'}if(L.s!==strong){L.s=strong;L.el.classList.toggle('on',strong)}}
}
const gLab=new Map();
function gLabel(n,t){let L=gLab.get(n.id);if(!L){const el=document.createElement('span');el.style.visibility='hidden';$('glab').append(el);L={el,t:null,on:false,s:false,w:0};gLab.set(n.id,L)}if(L.t!==t){L.t=t;L.el.textContent=t;L.w=L.el.offsetWidth}return L}
document.fonts?.addEventListener?.('loadingdone',()=>{for(const L of gLab.values())L.t=null;if(view==='graph')gGo()});
let gDrag=null;const gPts=new Map();
const gAt=(e,pad=6)=>{const r=$('gc').getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,z=Math.max(.55,Math.min(1.5,Math.sqrt(gv.k)));let best=null,bd=1e9;for(const n of G2.n){const d=Math.hypot(n.x*gv.k+gv.x-px,n.y*gv.k+gv.y-py);if(d<n.r*z+pad&&d<bd){bd=d;best=n}}return best};
function gZoom(f,px,py){const c=$('gc');px??=c.clientWidth/2;py??=c.clientHeight/2;const k=Math.max(.15,Math.min(5,gv.k*f));gv.x=px-(px-gv.x)*k/gv.k;gv.y=py-(py-gv.y)*k/gv.k;gv.k=k;gFit=false;gGo()}
const gOpen=n=>n.tag?goto(n.id):show1(n.id);
$('gc').addEventListener('pointerdown',e=>{if(e.button)return;$('gc').setPointerCapture(e.pointerId);gPts.set(e.pointerId,e);if(gPts.size===2){gDrag=null;return}gDrag={n:gAt(e,e.pointerType==='touch'?14:6),x:e.clientX,y:e.clientY,vx:gv.x,vy:gv.y,moved:false}});
$('gc').addEventListener('pointermove',e=>{
  if(gPts.has(e.pointerId)&&gPts.size===2){const r=$('gc').getBoundingClientRect(),[a,b]=[...gPts.values()],d0=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),m0=[(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2];gPts.set(e.pointerId,e);const[c,d]=[...gPts.values()],m=[(c.clientX+d.clientX)/2,(c.clientY+d.clientY)/2];gv.x+=m[0]-m0[0];gv.y+=m[1]-m0[1];gZoom(Math.hypot(c.clientX-d.clientX,c.clientY-d.clientY)/(d0||1),m[0]-r.left,m[1]-r.top);return}
  if(!gDrag){const n=gAt(e);if(n!==gHot){gHot=n;$('gc').classList.toggle('hit',!!n);gGo()}return}
  const dx=e.clientX-gDrag.x,dy=e.clientY-gDrag.y;if(!gDrag.moved&&Math.hypot(dx,dy)<5)return;gDrag.moved=true;gFit=false;$('gc').classList.add('grabbing');
  if(gDrag.n){const r=$('gc').getBoundingClientRect();gDrag.n.x=(e.clientX-r.left-gv.x)/gv.k;gDrag.n.y=(e.clientY-r.top-gv.y)/gv.k;gHot=gDrag.n;gHeat=Math.max(gHeat,.35)}else{gv.x=gDrag.vx+dx;gv.y=gDrag.vy+dy}gGo();
});
for(const t of['pointerup','pointercancel'])$('gc').addEventListener(t,e=>{gPts.delete(e.pointerId);$('gc').classList.remove('grabbing');const d=gDrag;gDrag=null;if(d&&!d.moved&&d.n&&t==='pointerup')gOpen(d.n);else if(e.pointerType==='touch'){gHot=null;gGo()}});
$('gc').addEventListener('pointerleave',()=>{if(gHot&&!gDrag){gHot=null;gGo()}});
$('gc').addEventListener('wheel',e=>{e.preventDefault();const r=$('gc').getBoundingClientRect();gZoom(Math.exp(-Math.max(-60,Math.min(60,e.deltaMode?e.deltaY*20:e.deltaY))*(e.ctrlKey?.012:.004)),e.clientX-r.left,e.clientY-r.top)},{passive:false});
$('gc').addEventListener('keydown',e=>{
  const N=[...G2.n].sort((a,b)=>b.d-a.d||a.l.localeCompare(b.l)),d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d&&N.length){const i=N.indexOf(gFocus);gFocus=N[i<0?0:(i+d+N.length)%N.length];gHot=null;$('gsay').textContent=`${gFocus.l}, ${gFocus.tag?'tag':'note'}, ${gFocus.d} ${gFocus.d===1?'line':'lines'}`;gGo()}
  else if(e.key==='Enter'&&gFocus)gOpen(gFocus);else if(e.key==='+'||e.key==='=')gZoom(1.25);else if(e.key==='-')gZoom(.8);else if(e.key==='0'){gFit=true;gGo()}else return;e.preventDefault();e.stopPropagation();
});
$('gc').addEventListener('focus',()=>{if($('gc').matches(':focus-visible')&&G2.n.length){gFocus=[...G2.n].sort((a,b)=>b.d-a.d||a.l.localeCompare(b.l))[0];gGo()}});
$('gc').addEventListener('blur',()=>{gFocus=null;gGo()});
$('gin').onclick=()=>gZoom(1.3);$('gout').onclick=()=>gZoom(1/1.3);$('gfit').onclick=()=>{gFit=true;gGo()};
for(const k of['gtags','glone'])$(k).onclick=()=>{conf[k]=!conf[k];applyConf(true);gFit=true;graphData()};
new ResizeObserver(()=>{if(view==='graph')gGo()}).observe($('gwrap'));new MutationObserver(()=>{if(view==='graph')gGo()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-mode','data-weight']});new MutationObserver(()=>{for(const L of gLab.values())L.t=null}).observe(document.documentElement,{attributes:true,attributeFilter:['data-weight']});

/* ---------- collapsible sections: which headings are closed is kept in this browser ---------- */
const FOLDS='notes-folds';let folds={};try{folds=JSON.parse(localStorage.getItem(FOLDS)||'{}')||{}}catch{}
const shutOf=()=>new Set(Array.isArray(folds[cur])?folds[cur]:[]);
function keepFolds(S){if(S.size)folds[cur]=[...S];else delete folds[cur];if(loaded)for(const id in folds)if(!notes.has(id))delete folds[id];try{localStorage.setItem(FOLDS,JSON.stringify(folds))}catch{}}
/* every line and block in order; headings carry a level and a key (their text, plus a count when it repeats) */
function foldRows(root){
  const out=[],seen=new Map(),add=(e,l,t)=>{let key;if(l){const n=(seen.get(t)||0)+1;seen.set(t,n);key=n>1?t+' '+n:t}out.push({e,l,key})};
  if(root.id==='body'){for(const b of root.children)if(b.matches('.txt'))for(const ln of b.children){const m=ln.className.match(/\bh([123])\b/);add(ln,m?+m[1]:0,ln.textContent)}else add(b,0)}
  else{const raw=notes.get(cur)?split(notes.get(cur).body).filter(x=>!isBlock(x)).flatMap(x=>x.v.split('\n')).filter(l=>/^#{1,3}\s+(.*)/.test(l)):[];let i=0;for(const b of root.children){const m=b.tagName.match(/^H([123])$/);add(b,m?+m[1]:0,m?raw[i++]||'':'')}}
  return out;
}
function foldAll(root=$('body')){
  const S=shutOf();if(!S.size&&!root._f)return;root._f=S.size>0;let hide=0;
  for(const r of foldRows(root)){let gone=hide>0;if(r.l&&(!hide||r.l<=hide)){gone=false;hide=S.has(r.key)?r.l:0}r.e.classList.toggle('fold',gone);if(r.l){const on=S.has(r.key);r.e.classList.toggle('shut',on);r.e.querySelector(':scope>.fd')?.setAttribute('aria-expanded',!on)}}
  if(root.id==='body')for(const t of root.querySelectorAll(':scope>.txt'))t.classList.toggle('fold',t.children.length>0&&[...t.children].every(l=>l.classList.contains('fold')));
}
function toggleFold(e,root=$('body')){const r=foldRows(root).find(r=>r.e===e);if(!r?.l)return;const S=shutOf();S.has(r.key)?S.delete(r.key):S.add(r.key);keepFolds(S);foldAll(root)}
function unfold(e){ // open every closed heading this line sits under
  const root=$('view').contains(e)?$('view'):$('body'),R=foldRows(root),S=shutOf();let i=R.findIndex(r=>r.e===e||r.e.contains(e));if(i<0)return;let l=R[i].l||9;for(i--;i>=0;i--)if(R[i].l&&R[i].l<l){l=R[i].l;S.delete(R[i].key)}keepFolds(S);foldAll(root);
}
function foldEvery(on){const root=mode==='read'?$('view'):$('body');keepFolds(on?new Set(foldRows(root).filter(r=>r.l).map(r=>r.key)):new Set());if(on)document.activeElement?.blur();foldAll(root)}
function foldHere(){ // the section the cursor is in
  const t=act();if(!t.matches('.txt'))return;const i=t.value.slice(0,t.selectionStart).split('\n').length-1,R=foldRows($('body'));let k=R.findIndex(r=>r.e===t.children[i]);while(k>=0&&!R[k].l)k--;if(k<0)return;
  const h=R[k].e,b=h.parentNode;toggleFold(h);if(h.classList.contains('shut')){let p=0;for(const l of b.children){p+=l.textContent.length;if(l===h)break;p++}b.focus({preventScroll:true});b.setSelectionRange(p,p)}
}
const visEnd=t=>{if(!t.querySelector?.(':scope>.ln.fold'))return t.value.length;let n=t.children.length-1;while(n>0&&t.children[n].classList.contains('fold'))n--;return t.value.split('\n').slice(0,n+1).join('\n').length};
const visStart=t=>{if(!t.children[0]?.classList.contains('fold'))return 0;const n=[...t.children].findIndex(l=>!l.classList.contains('fold'));return n<1?0:t.value.split('\n').slice(0,n).join('\n').length+1};
const gone=i=>!!$('body').querySelector(`:scope>[data-s="${i}"]`)?.classList.contains('fold');
$('view').addEventListener('click',e=>{const b=e.target.closest('.fd');if(b)toggleFold(b.parentNode,$('view'))});
const hasHeads=()=>segs.some(x=>!isBlock(x)&&/^#{1,3}\s/m.test(x.v));

/* ---------- totals under a table; kept in the Markdown as a last row and a comment that names the sums ---------- */
const FN={sum:'Sum',avg:'Average',min:'Smallest',max:'Largest',count:'Count'};
function calc(x,c){
  const f=x.tot?.[c];if(!f)return'';let rows=x.rows.slice(1);if(rows.length&&rows[rows.length-1].some(v=>TOTAL.test(bald(v))))rows=rows.slice(0,-1);
  const vals=rows.map(r=>r[c].trim()).filter(Boolean);if(f==='count')return String(vals.length);const a=vals.map(num).filter(v=>!isNaN(v));if(!a.length)return'–';
  const s=a.reduce((p,q)=>p+q,0),v={sum:s,avg:s/a.length,min:Math.min(...a),max:Math.max(...a)}[f],pc=vals.every(s=>isNaN(num(s))||/%\s*$/.test(bald(s))),raw=a.some(v=>Math.abs(v)>=1000)&&colKind(x,c)==='raw',cur1=unitOf(x,c),d=Math.max(...a.map(places)),k=CUR[cur1]?cur1:pc?'pct':raw?'raw':'num';
  return fmtNum(v,k,f==='avg'?Math.max(d,Math.min(2,places(v))):d);
}
const sameFn=x=>{const s=new Set(x.tot.filter(Boolean));return s.size===1?[...s][0]:''};
const totRow=x=>{const f=sameFn(x),name={sum:'Total',avg:'Average'}[f];let named=false;return x.w.map((_,c)=>{const g=x.tot[c];if(!g){if(name&&!named){named=true;return name}return''}const v=calc(x,c);return g===f&&name?v:FN[g]+' '+v})};
const footHTML=(x,edit)=>{const row=totRow(x);return`<tr>${x.w.map((_,c)=>{const g=x.tot[c],in1=g?`${sameFn(x)===g&&/sum|avg/.test(g)&&x.tot.includes('')?'':`<small>${FN[g]}</small>`}<b>${esc(calc(x,c))}</b>`:row[c]?`<b>${row[c]}</b>`:edit?'<small class="ph">Calculate</small>':'',al=x.al[c];return`<td>${edit?`<button type="button" class="tc ${al}" data-k="${c}" aria-haspopup="menu" aria-label="Column ${c+1}, ${g?FN[g]+' '+esc(calc(x,c)):'no calculation'}">${in1}</button>`:`<div class="tc ${al}">${in1}</div>`}</td>`}).join('')}</tr>`};
const foot=(x,edit)=>x.tot?`<tfoot>${footHTML(x,edit)}</tfoot>`:'';
function totUp(){$('body').querySelectorAll('.tbl').forEach(p=>{const x=segs[p.dataset.s],f=p.querySelector('tfoot');if(!x?.tot||!f)return;const h=footHTML(x,!locked);if(f._h!==h&&!f.contains(document.activeElement)){f.innerHTML=h;f._h=h}})}
function addTotals(i){const x=segs[i],N=numCols(x);undoable('Total row added',()=>{x.tot=x.w.map((_,c)=>!N.includes(c)?'':/%\s*$/.test(bald(colVals(x,c)[0]||''))?'avg':'sum');redraw(i,-1,-1)});if(!N.length)toast('Choose what to calculate under each column')}
const totItem=(i,x)=>x.tot?{t:'Remove total row',i:'sigma',go:()=>undoable('Total row removed',()=>{x.tot=null;redraw(i,-1,-1)})}:{t:'Add total row',i:'sigma',go:()=>addTotals(i)};
$('body').addEventListener('click',e=>{
  const b=e.target.closest('button.tc');if(!b)return;const i=+b.closest('.tbl').dataset.s,x=segs[i],c=+b.dataset.k,q=b.getBoundingClientRect(),again={focus:()=>$('body').querySelector(`.tbl[data-s="${i}"] .tc[data-k="${c}"]`)?.focus({preventScroll:true})};
  menu([['','None'],...Object.entries(FN)].map(([k,t])=>({t,on:x.tot[c]===k,go:()=>{x.tot[c]=k;document.activeElement?.blur();totUp();changed();again.focus()}})),q.left,q.bottom+4,false,again);
});

/* ---------- templates: notes kept apart from the others; a copy starts a new note ---------- */
const tpls=()=>[...notes.values()].filter(n=>n.tpl&&!n.trashed&&!isEmpty(n)).sort((a,b)=>b.pinned-a.pinned||name(a).localeCompare(name(b)));
const fillIn=s=>s.replace(/\{\{\s*(date|time|weekday)\s*\}\}/gi,(_,k)=>({date:fmtDate(new Date()),time:nowTime(),weekday:new Date().toLocaleDateString('en',{weekday:'long'})})[k.toLowerCase()]);
function useTpl(t){create([name(t),'tpl',fillIn(t.title),fillIn(t.body)],{tags:[...t.tags]});if(!t.title)touch(notes.get(cur))}
function saveTpl(id){const n=notes.get(id),now=Date.now(),t=clean(newId(),{title:n.title||name(n),body:n.body,tags:[...n.tags],tpl:true,created:now,updated:now});notes.set(t.id,t);touch(t);lists();toast('Saved in Templates',()=>{destroy([t.id],true)})}
function drawStarts(){$('starts').innerHTML=TPL.map((t,i)=>`<button type="button" data-tpl="${i}">${svg(t[1])}<span>${t[0]}</span>${i?'':'<kbd>C</kbd>'}</button>`).join('')+tpls().slice(0,6).map(t=>`<button type="button" data-ut="${esc(t.id)}">${svg('tpl')}<span>${esc(name(t))}</span></button>`).join('')}
function tplRow(){
  const n=notes.get(cur),on=n&&!n.trashed&&!n.tpl&&mode!=='read'&&!n.body&&segs.length===1&&ready;$('tplrow').hidden=!on;if(!on)return;
  $('tplrow').innerHTML='<span>Start with</span>'+TPL.slice(1).map((t,i)=>`<button type="button" data-tpl="${i+1}">${svg(t[1])}<b>${t[0]}</b></button>`).join('')+tpls().slice(0,6).map(t=>`<button type="button" data-ut="${esc(t.id)}">${svg('tpl')}<b>${esc(name(t))}</b></button>`).join('')+`<button type="button" data-lib>${svg('lib')}<b>Library</b></button>`;$('tplrow').style.top=$('body').offsetTop+($('body').clientWidth<520?70:44)+'px';
}
$('tplrow').onclick=e=>{
  const b=e.target.closest('button'),n=notes.get(cur);if(!b||!n)return;if('lib'in b.dataset){openLib();return}const u=b.dataset.ut&&notes.get(b.dataset.ut),t=u?{title:u.title,body:u.body,tags:u.tags}:{title:TPL[b.dataset.tpl][2],body:TPL[b.dataset.tpl][3],tags:[]};
  if(!n.title)n.title=fillIn(t.title);n.body=fillIn(t.body);n.tags=[...new Set([...n.tags,...t.tags])];touch(n);draw();const a=area(segs.length-1);a?.focus({preventScroll:true});a?.setSelectionRange(a.value.length,a.value.length);
};
function tplBar(n){$('tplbar').hidden=!n.tpl||n.trashed;if(n.tpl)$('tpldaily').setAttribute('aria-checked',n.daily==='*')}
$('tpluse').onclick=()=>useTpl(notes.get(cur));
$('tpldaily').onclick=()=>{const n=notes.get(cur),on=n.daily!=='*';for(const t of notes.values())if(t.tpl&&t.daily==='*'){t.daily='';touch(t,false)}if(on){n.daily='*';touch(n,false)}tplBar(n)};

/* ---------- the daily note ---------- */
const isToday=n=>!!n&&n.daily===iso(new Date())&&!n.tpl&&!n.trashed;
function today(){
  if(!ready||!loaded||inDay())return;beforeDay=cur;view='all';picking=false;picked.clear();const n=[...notes.values()].find(isToday);if(n){open(n.id);dayOn=true;side();return}
  const t=tpls().find(t=>t.daily==='*'),d=fmtDate(new Date()),title=t?.title&&/\{\{/.test(t.title)?fillIn(t.title):d;if(view==='tpl')view='all';
  create([title,'date',title,t?fillIn(t.body):''],{daily:iso(new Date()),tags:t?[...t.tags]:[]});const a=area(segs.length-1);if(a){a.focus({preventScroll:true});a.setSelectionRange(a.value.length,a.value.length)}dayOn=true;lists();
}

/* ---------- backup reminder ---------- */
const BKL='notes-backup-later';
function backupCheck(){
  if(!ready||!loaded||!nloaded||slow)return;if(!since){since=Date.now();saveNode('meta')}
  let later=0;try{later=+localStorage.getItem(BKL)||0}catch{}const from=Math.max(backupAt,since),on=conf.backup>0&&live().length>0&&Date.now()-from>=conf.backup*DAY&&Date.now()>later&&$('rem').hidden;
  $('bk').hidden=!on;if(on)$('bkp').textContent=backupAt?`Your last backup was ${Math.floor((Date.now()-backupAt)/DAY)} days ago. Your notes are in one folder on this computer.`:'You haven’t made a backup yet. Your notes are in one folder on this computer.';
}
$('bkgo').onclick=()=>{$('bk').hidden=true;exportAll()};$('bkno').onclick=()=>{try{localStorage.setItem(BKL,Date.now()+3*DAY)}catch{}$('bk').hidden=true};
setInterval(backupCheck,60000);setTimeout(backupCheck,6000);

/* ---------- search filters ---------- */
const HAS={deadline:['Deadline',n=>n.due&&n.kind!=='event'],event:['Event',n=>n.due&&n.kind==='event'],late:['Overdue deadline',n=>dueState(n)==='over'],todo:['Unfinished checklist',n=>/^\s*[-*] \[ \]/m.test(n.body)],link:['Link to a note',n=>outLinks(n).size>0],table:['Table',n=>split(n.body).some(x=>x.table)],dia:['Diagram',n=>split(n.body).some(x=>x.dia)],math:['Formula',n=>split(n.body).some(x=>x.math&&!x.dia)||/(?<![\w$])\$(?=\S)[^$\n]*[^\s$]\$(?!\d)/.test(n.body)],chart:['Chart',n=>split(n.body).some(x=>x.chart)],image:['Image',n=>/\]\(asset:/.test(n.body)],code:['Code block',n=>split(n.body).some(x=>x.code)],linked:['Linked code',n=>linksIn(n).length>0]};
const SPAN={'':'Any time',today:'Today',week:'Last 7 days',month:'Last 30 days',year:'This year'};
const spanFrom=k=>{const d=new Date(),z=new Date(d.getFullYear(),d.getMonth(),d.getDate());return{today:+z,week:+addDays(z,-6),month:+addDays(z,-29),year:+new Date(d.getFullYear(),0,1)}[k]};
let qf={tag:'',updated:'',created:'',has:new Set()};
const qOn=()=>!!(qf.tag||qf.updated||qf.created||qf.has.size);
function qPass(n,q=qf){
  if(q.tag){const x=tree().get('tag:'+q.tag);if(!n.tags.some(g=>x?x.g.has(g):g===q.tag))return false}
  for(const k of['updated','created'])if(q[k]&&n[k]<spanFrom(q[k]))return false;
  for(const h of q.has)if(!hasIt(h,n))return false;return true;
}
function drawFilters(){
  const b=(k,t,on)=>`<button type="button" data-q="${k}" class="${on?'on':''}" aria-haspopup="menu"><span>${esc(t)}</span>${svg('down')}</button>`,has=[...qf.has].map(h=>HAS[h][0].toLowerCase());
  $('qf').innerHTML=b('tag',qf.tag?'Tag: '+qf.tag:'Tag',qf.tag)+b('updated',qf.updated?'Edited: '+SPAN[qf.updated].toLowerCase():'Edited',qf.updated)+b('created',qf.created?'Created: '+SPAN[qf.created].toLowerCase():'Created',qf.created)+b('has',has.length?'Has: '+has.join(', '):'Has',has.length)+(qOn()?'<button type="button" class="clr" data-q="clear">Clear</button>':'')+(!palPick&&(palEdit||qOn()||$('q').value.trim())?`<button type="button" class="clr sv" data-q="save">${palEdit?'Save changes':'Save search'}</button>`:'');
}
$('qf').onclick=e=>{
  const b=e.target.closest('[data-q]');if(!b)return;const k=b.dataset.q,r=b.getBoundingClientRect(),back={focus:()=>$('q').focus()},done=()=>{drawFilters();search();$('q').focus()};
  if(k==='save'){saveFind();return}
  if(k==='clear'){qf={tag:'',updated:'',created:'',has:new Set()};done();return}
  menu(k==='tag'?[{t:'Any tag',on:!qf.tag,go:()=>{qf.tag='';done()}},...flat().map(([x])=>({t:path(x.key),g:x.name,on:qf.tag===x.name,go:()=>{qf.tag=x.name;done()}}))]
    :k==='has'?Object.entries(HAS).map(([h,[t]])=>({t,on:qf.has.has(h),go:()=>{qf.has.has(h)?qf.has.delete(h):qf.has.add(h);done()}}))
    :Object.entries(SPAN).map(([v,t])=>({t,on:qf[k]===v,go:()=>{qf[k]=v;done()}})),r.left,r.bottom+4,false,back);
};
$('pal').addEventListener('close',()=>{palPick=null;palEdit=null;closeMenu();document.body.append($('menu'))});

/* ---------- more charts ---------- */
const STAT={hist:1,scatter:1,box:1,corr:1}, ONE={donut:1,hist:1};
const quant=(a,p)=>{const k=(a.length-1)*p,f=Math.floor(k);return a[f]+(a[Math.min(a.length-1,f+1)]-a[f])*(k-f)};
const mean=a=>a.reduce((p,q)=>p+q,0)/a.length;
function fitLine(P){const n=P.length,mx=mean(P.map(p=>p[0])),my=mean(P.map(p=>p[1]));let a=0,b=0,c=0;for(const[x,y]of P){a+=(x-mx)*(y-my);b+=(x-mx)**2;c+=(y-my)**2}if(n<3||!b)return null;const m=a/b;return{m,k:my-m*mx,r:c?a/Math.sqrt(b*c):NaN}}
const sig=v=>{if(!isFinite(v))return'–';const a=Math.abs(v),d=a>=100?0:a>=10?1:a>=1?2:a?Math.min(6,2-Math.floor(Math.log10(a))):0;return fmtNum(+v.toFixed(d),'num',Math.min(d,places(+v.toFixed(d))))};
/* choosing one of these types picks columns that suit it */
function suit(x,t){
  if(!t)return;const N=numCols(t);
  if(x.type==='scatter'){if(!N.includes(x.x)){x.x=N[0]??0}x.y=x.y.filter(c=>c!==x.x).slice(0,3);if(!x.y.length)x.y=N.filter(c=>c!==x.x).slice(0,1)}
  else if(x.type==='corr'){if(x.y.length<3)x.y=N.slice(0,8)}
  else{if(N.includes(x.x)&&x.type!=='hist'){const w=t.w.findIndex((_,c)=>!N.includes(c));if(w>=0)x.x=w}if(x.type==='hist'||x.type==='donut')x.y=x.y.slice(0,1);if(!x.y.length)x.y=N.filter(c=>c!==x.x).slice(0,1)}
}
const cap=t=>`<div class="cap">${esc(t)}</div>`, svgOpen=(w,h,l)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(l)}">`, stat=a=>`<p class="stat">${a.map(([k,v])=>`<span>${esc(k)} <b>${esc(v)}</b></span>`).join('')}</p>`;
function drawStat(f,x,t,W){
  const say=m=>{f.innerHTML=`<p>${esc(m)}</p>`},F=v=>v.toFixed(1);if(!t)return say('This chart reads the table above it. Add a table to see it.');
  const N=numCols(t),rows=t.rows.slice(1).filter(r=>!r.some((c,i)=>i<2&&TOTAL.test(bald(c)))),Y=x.y.filter(c=>N.includes(c)),col=c=>rows.map(r=>num(r[c])),name1=t.w.findIndex((_,c)=>!N.includes(c)),fm=c=>unitOf(t,c);
  if(x.type==='hist'){
    const c=Y[0];if(c==null)return say('Choose a column of numbers to see how it is spread.');const a=col(c).filter(v=>!isNaN(v)).sort((p,q)=>p-q),n=a.length;if(n<2)return say('A histogram needs at least 2 numbers.');
    const lo=a[0],hi=a[n-1],iqr=quant(a,.75)-quant(a,.25),want=lo===hi?1:Math.max(4,Math.min(24,Math.round((hi-lo)/((2*iqr/Math.cbrt(n))||(hi-lo)/(Math.log2(n)+1))))),raw=(hi-lo||1)/want,p=10**Math.floor(Math.log10(raw)),st=[1,2,2.5,5,10].find(m=>m*p>=raw-1e-12)*p,b0=Math.floor(lo/st+1e-9)*st;let nb=Math.max(1,Math.ceil((hi-b0)/st-1e-9));const B=Array(nb).fill(0);for(const v of a)B[Math.min(nb-1,Math.floor((v-b0)/st+1e-9))]++;
    const k=fm(c),e=i=>short(+(b0+i*st).toPrecision(12),k),sc=scale([0,...B],true,4);sc.t=sc.t.filter(Number.isInteger);const L=Math.max(...sc.t.map(v=>wide(String(v))))+10,w=W-L,top=8,plot=200,H=top+plot+26,s=w/nb,Yp=v=>top+(sc.hi-v)/(sc.hi-sc.lo)*plot,lw=Math.max(...B.map((_,i)=>wide(e(i))),wide(e(nb)))+14,ev=Math.ceil(lw/s);
    let o=sc.t.map(v=>`<path d="M${F(L)} ${F(Yp(v))}H${W}" stroke="${v?'var(--line)':'var(--line2)'}"/><text x="${F(L-10)}" y="${F(Yp(v)+4)}" text-anchor="end">${v}</text>`).join('')+B.map((v,i)=>v?`<path d="${barPath(+F(L+i*s+1),+F(Yp(v)),+F(Math.max(1,s-2)),+F(Yp(0)-Yp(v)),'up')}" fill="var(--d1)"/>`:'').join('');
    for(let i=0;i<=nb;i+=ev)o+=`<text x="${F(Math.min(W-wide(e(i))/2,L+i*s))}" y="${H-6}" text-anchor="middle">${esc(e(i))}</text>`;
    const nm=head(t,c);f.innerHTML=cap('How '+nm+' is spread')+svgOpen(W,H,`Histogram of ${nm}, ${n} values from ${e(0)} to ${e(nb)}. `+B.map((v,i)=>`${e(i)} to ${e(i+1)}: ${v}`).join(', '))+'<g class="hv" fill="var(--s3)" fill-opacity=".6"></g>'+o+'</svg>'+stat([['Values',String(n)],['Average',fmtNum(mean(a),k||'num',Math.min(2,places(mean(a))))],['Median',fmtNum(quant(a,.5),k||'num',Math.min(2,places(quant(a,.5))))]]);
    f._d={W,H,pick:(px,py)=>{const i=Math.floor((px-L)/s);if(i<0||i>=nb)return null;return{t:`${e(i)} to ${e(i+1)}`,r:[['var(--d1)','Rows',`${B[i]} (${Math.round(B[i]/n*100)}%)`]],at:[L+(i+.5)*s,py],mark:`<rect x="${F(L+i*s)}" y="${top}" width="${F(s)}" height="${plot}" rx="6"/>`}}};return;
  }
  if(x.type==='scatter'){
    if(!N.includes(x.x))return say('A scatter chart needs two columns of numbers.');const ys=Y.filter(c=>c!==x.x).slice(0,3);if(!ys.length)return say('Choose another column of numbers to compare.');
    const G=ys.map(c=>rows.map(r=>[num(r[x.x]),num(r[c]),name1>=0?bald(r[name1]):'']).filter(p=>!isNaN(p[0])&&!isNaN(p[1]))),all=G.flat();if(!all.length)return say('No row has a number in both columns yet.');
    const kx=fm(x.x),ky=ys.map(fm).every((k,_,a)=>k===a[0])?fm(ys[0]):'',sx=scale(all.map(p=>p[0]),null,Math.max(2,Math.floor(W/110))),sy=scale(all.map(p=>p[1]),null,4),L=Math.max(...sy.t.map(v=>wide(short(v,ky))))+12,top=10,plot=240,H=top+plot+46,w=W-L-10,X=v=>L+(v-sx.lo)/(sx.hi-sx.lo)*w,Yp=v=>top+(sy.hi-v)/(sy.hi-sy.lo)*plot,xw=Math.max(...sx.t.map(v=>wide(short(v,kx))))+12,sk=Math.ceil(xw/(w/Math.max(1,sx.t.length-1)));
    let o=sy.t.map(v=>`<path d="M${F(L)} ${F(Yp(v))}H${W}" stroke="var(--line)"/><text x="${F(L-10)}" y="${F(Yp(v)+4)}" text-anchor="end">${esc(short(v,ky))}</text>`).join('')+sx.t.map((v,i)=>i%sk?'':`<text x="${F(Math.min(W-wide(short(v,kx))/2,X(v)))}" y="${top+plot+18}" text-anchor="middle">${esc(short(v,kx))}</text>`).join('')+`<text class="v" x="${F(L+w/2)}" y="${H-6}" text-anchor="middle">${esc(cutTo(head(t,x.x),w))}</text>`;
    const fits=G.map(fitLine),clr=j=>`var(--d${j+1})`,small=all.length>300?3:4;
    G.forEach((g,j)=>{o+=g.map(p=>`<circle cx="${F(X(p[0]))}" cy="${F(Yp(p[1]))}" r="${small}" fill="${clr(j)}" stroke="var(--card)" stroke-width="${small>3?2:1}"/>`).join('');const q=fits[j];if(q){const xs=g.map(p=>p[0]);let[a,b]=[Math.min(...xs),Math.max(...xs)];if(q.m)for(const y of[sy.lo,sy.hi]){const z=(y-q.k)/q.m;if(z>a&&z<b){const out=v=>q.m*v+q.k<sy.lo||q.m*v+q.k>sy.hi;if(out(a))a=z;else if(out(b))b=z}}o+=`<path d="M${F(X(a))} ${F(Yp(q.m*a+q.k))}L${F(X(b))} ${F(Yp(q.m*b+q.k))}" stroke="var(--ink-subtle)" stroke-width="1.5" stroke-dasharray="6 4" fill="none"/>`}});
    const hx=head(t,x.x),q=fits[0];f.innerHTML=(ys.length>1?`<div class="key">${ys.map((c,j)=>`<span><i class="sq" style="background:${clr(j)}"></i>${esc(head(t,c))}</span>`).join('')}</div>`:cap(`${head(t,ys[0])} against ${hx}`))+svgOpen(W,H,`Scatter chart of ${ys.map(c=>head(t,c)).join(', ')} against ${hx}, ${all.length} points.`+(q&&!isNaN(q.r)?` Correlation ${q.r.toFixed(2)}.`:''))+o+'<g class="hv"></g></svg>'
      +(ys.length>1?stat(ys.map((c,j)=>[head(t,c)+' R²',fits[j]&&!isNaN(fits[j].r)?plainNum(fits[j].r**2,2):'–'])):q?stat([['Points',String(all.length)],['Trend',`y = ${sig(q.m).replace('-','−')}x ${q.k<0?'−':'+'} ${sig(Math.abs(q.k))}`],['R²',isNaN(q.r)?'–':plainNum(q.r**2,2)]]):stat([['Points',String(all.length)]]));
    f._d={W,H,pick:(px,py)=>{let b=null,d=400;G.forEach((g,j)=>g.forEach(p=>{const e=(X(p[0])-px)**2+(Yp(p[1])-py)**2;if(e<d){d=e;b=[p,j]}}));if(!b)return null;const[p,j]=b;return{t:p[2]||'Point',r:[['transparent',hx,fmtNum(p[0],kx||'num')],[clr(j),head(t,ys[j]),fmtNum(p[1],ky||'num')]],at:[X(p[0]),Yp(p[1])],mark:`<circle cx="${F(X(p[0]))}" cy="${F(Yp(p[1]))}" r="6" fill="${clr(j)}" stroke="var(--card)" stroke-width="2"/>`}}};return;
  }
  if(x.type==='box'){
    if(!Y.length)return say('Choose a column of numbers to see its range.');let S;const labels=rows.map(r=>bald(r[x.x]||'')),by=Y.length===1&&x.x!==Y[0]&&new Set(labels.map(l=>l.toLowerCase())).size<labels.length;
    if(by){const m=new Map();rows.forEach((r,i)=>{const v=num(r[Y[0]]),k=labels[i].toLowerCase();if(isNaN(v))return;if(!m.has(k))m.set(k,{l:labels[i]||'No label',a:[]});m.get(k).a.push(v)});S=[...m.values()]}else S=Y.map(c=>({l:head(t,c),a:col(c).filter(v=>!isNaN(v))}));
    S=S.filter(s=>s.a.length);if(!S.length)return say('Fill in some numbers to see a chart.');const cut=S.length-20;S=S.slice(0,20);
    for(const s of S){s.a.sort((p,q)=>p-q);s.q1=quant(s.a,.25);s.m=quant(s.a,.5);s.q3=quant(s.a,.75);const r=1.5*(s.q3-s.q1);s.lo=s.a.find(v=>v>=s.q1-r-1e-9);s.hi=s.a.findLast(v=>v<=s.q3+r+1e-9);s.out=s.a.filter(v=>v<s.lo||v>s.hi)}
    const k=by||Y.map(fm).every((k,_,a)=>k===a[0])?fm(Y[0]):'',sc=scale(S.flatMap(s=>[s.a[0],s.a[s.a.length-1]]),null,Math.max(2,Math.floor(W/120))),L=Math.min(W*.36,Math.max(...S.map(s=>wide(s.l)))+2),x0=L+16,w=W-x0-10,X=v=>x0+(v-sc.lo)/(sc.hi-sc.lo)*w,slot=38,H=S.length*slot+24,sk=Math.ceil((Math.max(...sc.t.map(v=>wide(short(v,k))))+14)/(w/Math.max(1,sc.t.length-1)));
    let o=sc.t.map((v,i)=>`<path d="M${F(X(v))} 0V${S.length*slot}" stroke="var(--line)"/>${i%sk?'':`<text x="${F(Math.min(W-wide(short(v,k))/2,X(v)))}" y="${H-4}" text-anchor="middle">${esc(short(v,k))}</text>`}`).join('');
    S.forEach((s,i)=>{const y=i*slot+slot/2;o+=`<text x="${F(L)}" y="${y+4}" text-anchor="end">${esc(cutTo(s.l,L))}</text><path d="M${F(X(s.lo))} ${y}H${F(X(s.q1))}M${F(X(s.q3))} ${y}H${F(X(s.hi))}M${F(X(s.lo))} ${y-5}v10M${F(X(s.hi))} ${y-5}v10" stroke="var(--ink-subtle)" stroke-width="1.5" fill="none"/><rect x="${F(X(s.q1))}" y="${y-9}" width="${F(Math.max(2,X(s.q3)-X(s.q1)))}" height="18" rx="4" fill="var(--d1)"/><path d="M${F(X(s.m))} ${y-9}v18" stroke="#fff" stroke-width="2"/>`+s.out.map(v=>`<circle cx="${F(X(v))}" cy="${y}" r="4" fill="var(--d1)" stroke="var(--card)" stroke-width="2"/>`).join('')});
    const G=v=>fmtNum(v,k||'num',Math.min(2,places(v)));f.innerHTML=cap(by?`Range of ${head(t,Y[0])} by ${head(t,x.x)}`:S.length===1?'Range of '+S[0].l:'Range of each column')+svgOpen(W,H,'Box plot. '+S.map(s=>`${s.l}: lowest ${G(s.a[0])}, middle half ${G(s.q1)} to ${G(s.q3)}, median ${G(s.m)}, highest ${G(s.a[s.a.length-1])}`).join('. '))+'<g class="hv" fill="var(--s3)" fill-opacity=".6"></g>'+o+'</svg>'+(cut>0?`<p class="foot">The first 20 of ${cut+20} groups are shown.</p>`:'<p class="foot">The box holds the middle half of the values and the white line is the median. Dots are unusually far from the rest.</p>');
    f._d={W,H,pick:(px,py)=>{const i=Math.floor(py/slot),s=S[i];return s&&{t:s.l,r:[['Highest',s.a[s.a.length-1]],['Upper quarter',s.q3],['Median',s.m],['Lower quarter',s.q1],['Lowest',s.a[0]]].map(([a,v])=>['',a,G(v)]).concat([['','Values',String(s.a.length)]]),at:[X(s.q3),(i+.5)*slot],mark:`<rect x="0" y="${i*slot}" width="${W}" height="${slot}" rx="6"/>`}}};return;
  }
  const C=Y.slice(0,8);if(C.length<2)return say('Choose at least 2 columns of numbers to compare.');const V=C.map(col),n=C.length,R=C.map((_,i)=>C.map((_,j)=>{if(i===j)return 1;const P=V[i].map((v,k)=>[v,V[j][k]]).filter(p=>!isNaN(p[0])&&!isNaN(p[1]));const q=fitLine(P);return q?q.r:NaN}));
  const nm=C.map(c=>head(t,c)),L=Math.min(W*.3,Math.max(...nm.map(a=>wide(a))))+12,s=Math.min(72,(W-L)/n),h=Math.min(48,Math.max(30,s)),H=n*h+24,tx=v=>isNaN(v)?'–':(v<0&&v>-.005?0:v).toFixed(2).replace('.',comma()?',':'.').replace('-','−');let o='';
  C.forEach((_,i)=>{o+=`<text x="${F(L-12)}" y="${F(i*h+h/2+4)}" text-anchor="end">${esc(cutTo(nm[i],L-12))}</text><text x="${F(L+i*s+s/2)}" y="${H-6}" text-anchor="middle">${esc(cutTo(nm[i],s-6))}</text>`;R[i].forEach((v,j)=>{const p=isNaN(v)?0:Math.round(Math.abs(v)*100);o+=`<rect x="${F(L+j*s+1)}" y="${F(i*h+1)}" width="${F(s-2)}" height="${F(h-2)}" rx="4" style="fill:color-mix(in srgb,var(${v<0?'--neg':'--d1'}) ${Math.max(6,p)}%,var(--card))"/><text class="ce${p>=80&&v>0?' hi':''}" x="${F(L+j*s+s/2)}" y="${F(i*h+h/2+4)}" text-anchor="middle"${s<38?' style="font-size:10px"':''}>${tx(v)}</text>`})});
  f.innerHTML=cap('How the columns move together')+svgOpen(W,H,'Correlation table. '+C.flatMap((_,i)=>C.slice(i+1).map((_,j)=>`${nm[i]} and ${nm[i+1+j]}: ${tx(R[i][i+1+j])}`)).join(', '))+o+'<g class="hv"></g></svg><p class="foot">1 means they rise together (lavender), −1 means one rises as the other falls (gray), and 0 means no straight-line link.</p>';
  f._d={W,H,pick:(px,py)=>{const j=Math.floor((px-L)/s),i=Math.floor(py/h);if(i<0||j<0||i>=n||j>=n)return null;const v=R[i][j],a=Math.abs(v),w=i===j?'Same column':isNaN(v)?'Not enough numbers':a<.1?'No link':(a<.4?'Weak':a<.7?'Medium':'Strong')+(v>0?', rise together':', opposite');return{t:i===j?nm[i]:`${nm[i]} and ${nm[j]}`,r:[['',w,tx(v)]],at:[L+(j+.5)*s,(i+.5)*h],mark:`<rect x="${F(L+j*s+1)}" y="${F(i*h+1)}" width="${F(s-2)}" height="${F(h-2)}" rx="4" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`}}};
}

/* ---------- formulas: LaTeX between $ signs in a line, or between $$ lines as a block; drawn by KaTeX (MIT) ---------- */
let katexAt=0,mathSheet=null,mathCss=''; // 0 not asked for, 1 loading, 2 ready
function needMath(){
  if(katexAt)return;katexAt=1;const base='vendor/katex/',l=document.createElement('link');l.rel='stylesheet';l.crossOrigin='anonymous';l.href=base+'katex.min.css';
  const css=new Promise(r=>{l.onload=()=>{try{const t=[...l.sheet.cssRules].filter(r=>!(r instanceof CSSFontFaceRule)).map(r=>r.cssText).join('\n');mathCss=t;mathSheet=new CSSStyleSheet();mathSheet.replaceSync(t)}catch{mathSheet=null}r()};l.onerror=r}),e=document.createElement('script');e.src=base+'katex.min.js';
  const js=new Promise((r,x)=>{e.onload=r;e.onerror=x});document.head.append(l,e);
  Promise.all([js,css]).then(()=>{if(!window.katex)throw 0;katexAt=2;document.documentElement.dataset.math='';mathAll($('body'));mathAll($('view'));mathAll($('hp'));mathAll($('duob'))}).catch(()=>{katexAt=3;mathAll($('body'));mathAll($('view'))});
}
const TEXOPT={throwOnError:true,strict:'ignore',trust:false,maxSize:20,maxExpand:300};
function tex(src,block){try{return{h:katex.renderToString(src,{...TEXOPT,displayMode:!!block})}}catch(e){return{err:String(e.message||'').replace(/^KaTeX parse error:\s*/,'').replace(/ at position \d+:[\s\S]*$/,'')||'Unknown command'}}}
/* inside the editor the drawing sits in a shadow root, so the line's own text stays exactly what was typed */
function mathLive(el){
  const a=el.querySelectorAll('.mxr');if(!a.length)return;needMath();if(katexAt!==2)return;
  for(const m of a){if(m.shadowRoot)continue;const s=m.attachShadow({mode:'open'}),r=tex(m.dataset.m);if(mathSheet)s.adoptedStyleSheets=[mathSheet];s.innerHTML=(mathSheet?'':'<link rel="stylesheet" href="vendor/katex/katex.min.css">')+(r.h||`<span style="opacity:.65">$${esc(m.dataset.m)}$</span>`);if(r.err)m.dataset.tip=r.err}
}
function mathBlock(p,v){
  const o=p.querySelector('.mv')||p;if(o.matches('.dia')){diaBlock(o,v);return}const note=o.nextElementSibling?.matches('small')?o.nextElementSibling:null;if(!v.trim()){o.innerHTML='<p>Write a formula, or choose one from Insert</p>';if(note)note.textContent='';return}
  needMath();if(katexAt!==2){o.innerHTML=`<pre>${esc(v)}</pre>`;if(note)note.textContent=katexAt===3?'Formulas couldn’t be loaded. Your text is safe.':'';return}
  const r=tex(v,true);if(r.h){o.innerHTML=r.h;if(note)note.textContent=''}else{if(!o.querySelector('.katex'))o.innerHTML=`<pre>${esc(v)}</pre>`;if(note)note.textContent='Not finished yet: '+r.err}
}
function mathAll(root){
  if(root.id==='body'){root.querySelectorAll('.mth').forEach(p=>mathBlock(p,segs[p.dataset.s]?.v||''));root.querySelectorAll('.txt,.cell').forEach(mathLive);return}
  root.querySelectorAll('.mxi').forEach(m=>{if(m.firstElementChild)return;needMath();if(katexAt===2){const r=tex(m.dataset.m);if(r.h)m.innerHTML=r.h}});root.querySelectorAll('.mv[data-m]').forEach(m=>{if(!m.querySelector('.katex'))mathBlock(m,m.dataset.m)});
}
const TEXS=[['Fraction','\\frac{a}{b}','a'],['Power','x^{2}','x'],['Index','x_{i}','x'],['Square root','\\sqrt{x}','x'],['Sum','\\sum_{i=1}^{n} x_i','x_i'],['Average','\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i',''],['Standard deviation','s = \\sqrt{\\frac{1}{n-1} \\sum_{i=1}^{n} (x_i - \\bar{x})^2}',''],['Straight line','\\hat{y} = \\beta_0 + \\beta_1 x',''],['Correlation','r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\sum (y_i - \\bar{y})^2}}',''],['Probability','P(A \\mid B) = \\frac{P(B \\mid A)\\, P(A)}{P(B)}',''],['Integral','\\int_{a}^{b} f(x)\\, dx','f(x)'],['Matrix','\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}','a'],['Several lines','\\begin{aligned}\ny &= 2x + 1 \\\\\n  &= 7\n\\end{aligned}','']];
const mathHTML=(x,i)=>`<div class="mth${x.dia?' is-dia':''}" data-s="${i}"><div class="sh"><span>${x.dia?'Diagram':'Formula'}</span>${locked?'':`<button type="button" data-mx="ins" aria-haspopup="menu">Insert${svg('down')}</button><button type="button" class="icon red" data-mx="del" aria-label="Remove ${x.dia?'diagram':'formula'}" data-tip="Remove ${x.dia?'diagram':'formula'}">${svg('trash')}</button>`}</div><div class="mv${x.dia?' dia':''}"></div><small role="status"></small><textarea data-s="${i}" rows="${Math.max(1,x.v.split('\n').length)}" spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="${x.dia?'Diagram, as text':'Formula, in LaTeX'}" placeholder="${x.dia?'For example: flowchart LR':'For example \\frac{a}{b}'}"></textarea></div>`;
function addMath(v=''){const k=addBlock({math:true,v},true);at(k);return k}
$('body').addEventListener('click',e=>{const p=e.target.closest('.mth');if(!p)return;const i=+p.dataset.s,b=e.target.closest('[data-mx]'),t=area(i);
  if(!b){if(e.target!==t)at(i);return}if(b.dataset.mx==='del')return removeBlock(i);const r=b.getBoundingClientRect(),a=t.selectionStart,z=t.selectionEnd;
  if(segs[i].dia){menu(DIAS.map(([n,s])=>({t:n,go:()=>{const go=()=>{const t=area(i);t.focus();last=t;put(0,t.value.length,s)};segs[i].v.trim()&&!DIAS.some(d=>d[1]===segs[i].v)?undoable('Diagram replaced',go):go()}})),r.left,r.bottom+4,false,t);return}
  menu(TEXS.map(([n,s,sel])=>({t:n,go:()=>{const t=area(i);t.focus();last=t;const pre=a&&!/\s$/.test(t.value.slice(0,a))?' ':'';put(a,z,pre+s);const q=sel?s.indexOf(sel):-1;if(q>=0)t.setSelectionRange(a+pre.length+q,a+pre.length+q+sel.length)}})),r.left,r.bottom+4,false,t)});
$('body').addEventListener('mousedown',e=>{if(e.target.closest('.mth [data-mx]'))e.preventDefault()});
function mathBtn(){const t=act();if(t.closest('.mth'))return;const v=t.value.slice(t.selectionStart,t.selectionEnd);if(t.matches('.cell')||v.trim()&&!v.includes('\n'))wrap('$','$','x');else addMath()}

/* ---------- export as PDF ----------
   The note is laid out in a hidden frame with the page's own styles, then every line, shape and image is written into the PDF
   at the place the browser gave it: real text, vector charts and formulas. pdf-lib (MIT) writes the file. */
const PDFCSS=`
html,body{height:auto!important;overflow:visible!important;display:block!important;background:var(--paper)!important;-webkit-text-size-adjust:100%}
:root{--paper:#fff}:root[data-mode=light]{--card:#fff;--s1:#f9f9fa}:root:not([data-mode=light]){--paper:#0f1011}
body{margin:0;font:var(--w) 14.6px/1.62 "Codaro Sans",sans-serif!important;color:var(--ink-muted)}
*{font-variant-numeric:normal!important;font-variant-ligatures:none;font-optical-sizing:none!important;text-rendering:auto;animation:none!important;transition:none!important}
code,pre,.snip *{font-family:"Codaro Mono",monospace!important}
.top{display:flex;align-items:center;justify-content:space-between;margin:0 0 36px;font-size:12px;line-height:18px;color:var(--ink-subtle)}.top b,.pf b{display:flex;align-items:center;gap:7px;font-weight:600;color:var(--ink)}.top svg,.pf svg{width:18px;height:16px;stroke:none;stroke-width:44}
h1.t{margin:0;font-size:34px;font-weight:600;line-height:1.16;letter-spacing:-.8px;color:var(--ink);overflow-wrap:anywhere}
.pm{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin:14px 0 0;font-size:12px;line-height:18px;color:var(--ink-subtle)}.pm i{display:inline-block;padding:1px 9px;margin-right:6px;border:1px solid var(--line2);border-radius:9999px;font-style:normal;color:var(--ink-muted)}
.hrule{height:1px;margin:22px 0 26px;background:var(--line)}
.prose{font-size:14.6px!important;line-height:1.62;letter-spacing:0}.prose h1{font-size:24px;letter-spacing:-.5px;margin:30px 0 10px}.prose h2{font-size:19px;letter-spacing:-.3px;margin:28px 0 8px}.prose h3{font-size:16px;letter-spacing:-.1px;margin:24px 0 6px}.prose>:first-child{margin-top:0!important}
.prose p,.prose ul,.prose ol,.prose blockquote{margin-bottom:12px}.prose a{color:var(--link);text-decoration:underline}.prose a.nl{color:var(--ink)!important;text-decoration:none}
.prose ul,.prose ol{list-style:none;padding-left:22px}.prose li{position:relative;padding:1.5px 0}.prose li>.no{position:absolute;right:100%;margin-right:7px;color:var(--ink-subtle);white-space:nowrap}.prose li>.bl{position:absolute;left:-15px;top:.68em;width:5px;height:5px;stroke:none;fill:var(--ink-subtle)}
.prose li.task{margin-left:-22px;padding-left:28px}.prose li.task>.cb{position:absolute;left:0;top:.26em;width:16px;height:16px;fill:none;stroke:none}.prose li.task.ok{color:var(--ink-subtle);text-decoration:line-through}
.prose blockquote{padding:10px 16px;border:0;border-left:3px solid var(--line2);border-radius:0;background:none;color:var(--ink-subtle)}.prose hr{border:0;height:1px;background:var(--line);margin:22px 0}
.prose code{font-size:12.8px;line-height:1.5;padding:1px 5px}.prose .snip{margin:0 0 16px;overflow:visible}.prose .snip .sh{padding:6px 6px 0}.prose .snip .sh button{display:none}.prose .snip pre{white-space:pre-wrap!important;overflow-wrap:anywhere!important;padding:2px 14px 12px}.prose .snip code{font-size:12.2px!important;line-height:1.6!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;padding:0!important}
.prose .snip .sh span{font-family:"Codaro Sans"!important}
.prose .tv{margin:0 0 18px;overflow:hidden}.prose table{min-width:0!important;border-collapse:separate!important;border-spacing:0;font-size:var(--ts,12.8px)!important;line-height:1.45!important}.prose :is(td,th){padding:7px 11px;overflow-wrap:anywhere}.prose th{color:var(--ink)}.prose tr+tr td,.prose tbody td,.prose tfoot td{border-top:1px solid var(--line)!important}.prose tfoot td{font-weight:600}.prose .tc small{font-size:.92em;font-weight:var(--w)}
.prose .pic{margin:0 0 16px;max-width:100%}.prose .pic img{max-height:760px;width:auto;max-width:100%;border-radius:0}.prose .chart{margin:0 0 18px}.prose .cv p{margin-bottom:0}.prose .mv.dia{padding:4px 0 10px}.mv.dia svg{margin:0 auto}.mv.dia :is(text,tspan){font-family:"Codaro Sans",sans-serif!important}.prose .mv.dia pre{font-size:12px}.prose .mv{overflow:visible;margin:0 0 12px;padding:8px 0;font-size:15px}
.pf{display:flex;align-items:center;gap:10px;height:18px;margin-bottom:20px;font-size:11px;line-height:18px;color:var(--ink-subtle)}.pf>span{flex:1;overflow:hidden;white-space:nowrap}.pf b{font-size:11px}.pf svg{width:15px;height:13.5px}.prose .snip code.cx{width:auto!important}.cl{margin:0 -14px;padding:0 14px 0 calc(14px + var(--gw,0px));min-height:0}.cl::before{display:none}.cn{position:absolute;left:14px;top:0;width:calc(var(--gw,0px) - 20px);text-align:right;font-style:normal;color:var(--ink-tertiary)}.cl.mark .cn{color:var(--ink)}
`;
const PAPER={a4:['A4',595.28,841.89],letter:['Letter',612,792]}, PFONT=[['Codaro Sans',400,0,'Inter-400'],['Codaro Sans',500,0,'Inter-500'],['Codaro Sans',600,0,'Inter-600'],['Codaro Sans',700,0,'Inter-700'],['Codaro Mono',400,0,'JetBrainsMono-400'],
  ...[['AMS'],['Caligraphic'],['Fraktur'],['Main'],['Main',700],['Main',400,1],['Main',700,1],['Math',400,1],['Math',700,1],['SansSerif'],['Script'],['Size1'],['Size2'],['Size3'],['Size4'],['Typewriter']].map(([n,w=400,i=0])=>['KaTeX_'+n,w,i,`KaTeX_${n}-${w===700?'Bold':''}${i?'Italic':w===700?'':'Regular'}`])];
let pdfKit=null;const fontData=new Map();
const loadScript=u=>new Promise((r,x)=>{const e=document.createElement('script');e.src=u;e.onload=r;e.onerror=()=>x(Error('load'));document.head.append(e)});
function needPdf(){return pdfKit??=Promise.all([loadScript('vendor/pdf-lib.min.js'),loadScript('vendor/fontkit.umd.min.js')]).catch(e=>{pdfKit=null;throw e})}
async function fontBytes(f){if(!fontData.has(f)){const r=await fetch(`fonts/${f}.ttf`);if(!r.ok)throw Error('font');fontData.set(f,await r.arrayBuffer())}return fontData.get(f)}
const waitFor=async(ok,ms)=>{const t=Date.now();while(!ok()&&Date.now()-t<ms)await new Promise(r=>setTimeout(r,60));return ok()};
const f2=v=>{const s=(+v).toFixed(3).replace(/\.?0+$/,'');return s==='-0'||s===''?'0':s};
function rgba(c){let m;if(m=c.match(/^rgba?\(([^)]+)\)/)){const a=m[1].split(/[\s,\/]+/).map(parseFloat);return[a[0]/255,a[1]/255,a[2]/255,a[3]??1]}if(m=c.match(/^color\(srgb ([^)]+)\)/)){const a=m[1].split(/[\s\/]+/).map(parseFloat);return[a[0],a[1],a[2],a[3]??1]}return null}
/* SVG path data to PDF drawing commands */
function pathOps(d){
  const T=d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/gi)||[],o=[];let i=0,c='',x=0,y=0,sx=0,sy=0,px=0,py=0,last='';const n=()=>parseFloat(T[i++]);
  /* arc flags may be written without spaces */
  const flag=()=>{const t=T[i];if(t.length>1&&/^[01]/.test(t)){T[i]=t.slice(1);return+t[0]}i++;return+t};
  const C=(a,b,e,f,g,h)=>{o.push(`${f2(a)} ${f2(b)} ${f2(e)} ${f2(f)} ${f2(g)} ${f2(h)} c`);px=e;py=f;x=g;y=h},Q=(a,b,e,f)=>{const qx=a,qy=b;C(x+2/3*(a-x),y+2/3*(b-y),e+2/3*(a-e),f+2/3*(b-f),e,f);px=qx;py=qy},Ln=(a,b)=>{x=a;y=b;o.push(`${f2(x)} ${f2(y)} l`)};
  while(i<T.length){
    if(/[a-z]/i.test(T[i])&&!/^[-+.\d]/.test(T[i]))c=T[i++];const r=c>='a',u=c.toUpperCase(),ax=r?x:0,ay=r?y:0;
    if(u==='M'){x=n()+ax;y=n()+ay;sx=x;sy=y;o.push(`${f2(x)} ${f2(y)} m`);c=r?'l':'L'}else if(u==='L')Ln(n()+ax,n()+ay);else if(u==='H')Ln(n()+ax,y);else if(u==='V')Ln(x,n()+ay);
    else if(u==='C'){const a=[n()+ax,n()+ay,n()+ax,n()+ay,n()+ax,n()+ay];C(...a)}else if(u==='S'){const q=/[CS]/.test(last)?[2*x-px,2*y-py]:[x,y];C(...q,n()+ax,n()+ay,n()+ax,n()+ay)}
    else if(u==='Q')Q(n()+ax,n()+ay,n()+ax,n()+ay);else if(u==='T'){const q=/[QT]/.test(last)?[2*x-px,2*y-py]:[x,y];Q(...q,n()+ax,n()+ay)}
    else if(u==='A'){
      let rx=Math.abs(n()),ry=Math.abs(n());const ph=n()*Math.PI/180,la=flag(),sw=flag(),ex=n()+ax,ey=n()+ay;if(!rx||!ry){Ln(ex,ey);last=u;continue}
      const cp=Math.cos(ph),sp=Math.sin(ph),dx=(x-ex)/2,dy=(y-ey)/2,x1=cp*dx+sp*dy,y1=-sp*dx+cp*dy,l=x1*x1/rx/rx+y1*y1/ry/ry;if(l>1){rx*=Math.sqrt(l);ry*=Math.sqrt(l)}
      const k=(la===sw?-1:1)*Math.sqrt(Math.max(0,(rx*rx*ry*ry-rx*rx*y1*y1-ry*ry*x1*x1)/(rx*rx*y1*y1+ry*ry*x1*x1)||0)),cx1=k*rx*y1/ry,cy1=-k*ry*x1/rx,cx=cp*cx1-sp*cy1+(x+ex)/2,cy=sp*cx1+cp*cy1+(y+ey)/2;
      const a0=Math.atan2((y1-cy1)/ry,(x1-cx1)/rx);let da=Math.atan2((-y1-cy1)/ry,(-x1-cx1)/rx)-a0;if(sw&&da<0)da+=2*Math.PI;if(!sw&&da>0)da-=2*Math.PI;
      const N=Math.max(1,Math.ceil(Math.abs(da)/(Math.PI/2)-1e-6)),s=da/N,t=4/3*Math.tan(s/4),P=(u,v)=>[cx+rx*u*cp-ry*v*sp,cy+rx*u*sp+ry*v*cp];
      for(let j=0;j<N;j++){const a=a0+j*s,b=a+s,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);C(...P(ca-t*sa,sa+t*ca),...P(cb+t*sb,sb-t*cb),...P(cb,sb))}
    }else if(u==='Z'){o.push('h');x=sx;y=sy}else i++;
    last=u;
  }
  return o.join('\n');
}
const boxPath=(x,y,w,h,r=0)=>{r=Math.min(r,w/2,h/2);if(r<.1)return`${f2(x)} ${f2(y)} ${f2(w)} ${f2(h)} re`;return pathOps(`M${x+r} ${y}H${x+w-r}A${r} ${r} 0 0 1 ${x+w} ${y+r}V${y+h-r}A${r} ${r} 0 0 1 ${x+w-r} ${y+h}H${x+r}A${r} ${r} 0 0 1 ${x} ${y+h-r}V${y+r}A${r} ${r} 0 0 1 ${x+r} ${y}Z`)};
const LOGO=`<svg viewBox="222 250 580 524"><g stroke-linejoin="round" stroke-width="44"><path d="M248 296 478 392V728L248 632Z" style="fill:var(--ink);stroke:var(--ink)"/><path d="M306 432 420 480M306 544 366 569" stroke-width="50" stroke-linecap="round" style="fill:none;stroke:var(--paper);stroke-width:50"/><path d="M546 392 776 296V632L546 728Z" style="fill:var(--lg);stroke:var(--lg)"/></g></svg>`;

async function makePdf(n,opt){
  await needPdf();const L=window.PDFLib,{PDFName:Nm,PDFString,PDFHexString:Hx}=L,[,PW,PH]=PAPER[opt.paper],K=.75,ML=54,MT=52,MB=66,W=(PW-2*ML)/K,H=(PH-MT-MB)/K;
  const has={math:HAS.math[1](n),code:split(n.body).some(x=>x.code)};if(has.math){needMath();await waitFor(()=>katexAt>1,8000)}if(has.code){needPrism();await waitFor(()=>prism===2,5000)}
  const dias=split(n.body).filter(x=>x.dia&&x.v.trim()),drawn=new Map();if(dias.length){needDia();if(await waitFor(()=>diaAt>1,12000)&&diaAt===2)for(const x of dias){const r=await diaDraw(x.v,opt.theme);if(r.svg)drawn.set(x.v.trim(),r)}}
  const faces=PFONT.filter(f=>!f[0].startsWith('KaTeX')||has.math);await Promise.all(faces.map(f=>fontBytes(f[3])));
  const fr=document.createElement('iframe');fr.setAttribute('aria-hidden','true');fr.tabIndex=-1;fr.style.cssText=`position:fixed;left:-20000px;top:0;width:${W}px;height:1200px;border:0;visibility:hidden`;document.body.append(fr);
  try{
    const w=fr.contentWindow,d=fr.contentDocument,root=d.documentElement;root.dataset.mode=opt.theme;root.dataset.weight=conf.weight;root.style.setProperty('--lg',opt.theme==='light'?'#6b6d75':'#a3a8b1');
    const st=d.createElement('style');st.textContent=[...document.querySelectorAll('style')].map(s=>s.textContent).join('\n')+(mathCss||'')+PDFCSS;d.head.append(st);
    await Promise.all(faces.map(async f=>{const x=new w.FontFace(f[0],await fontBytes(f[3]),{weight:String(f[1]),style:f[2]?'italic':'normal'});await x.load();d.fonts.add(x)}));
    /* ----- the document ----- */
    const meta=[];if(opt.info){if(n.tags.length)meta.push(`<span>${n.tags.map(t=>`<i>${esc(t)}</i>`).join('')}</span>`);if(n.due)meta.push(`<span>${n.kind==='event'?'':n.done?'Done, was due ':'Due '}${esc(fmtDate(readDate(n.due)))}${n.time?', '+n.time:''}</span>`);meta.push(`<span>Edited ${esc(fmtDate(new Date(n.updated)))}</span>`)}
    const flow=d.createElement('div');flow.innerHTML=(opt.brand?`<div class="top"><b>${LOGO}Codaro</b><span>${esc(fmtDate(new Date()))}</span></div>`:'')+`<h1 class="t">${esc(name(n))}</h1>${meta.length?`<div class="pm">${meta.join('')}</div>`:''}<div class="hrule"></div><div class="prose"></div>`;d.body.append(flow);
    const prose=flow.querySelector('.prose'),html=md(n.body,true)||'';prose._c=mdCharts;prose.innerHTML=html;prose.querySelectorAll('.cl[data-n]').forEach(l=>{const i=d.createElement('i');i.className='cn';i.textContent=l.dataset.n;l.prepend(i)});
    const mk=h=>{const t=d.createElement('template');t.innerHTML=h;return t.content.firstChild};
    prose.querySelectorAll('li').forEach(li=>{const c=li.querySelector(':scope>label>input');if(c){const on=c.checked;li.classList.toggle('ok',on);li.append(...li.querySelector('label>span').childNodes);li.querySelector('label').remove();li.prepend(mk(`<svg class="cb" viewBox="0 0 18 18"><rect x="1" y="1" width="16" height="16" rx="4" style="fill:${on?'var(--ink)':'none'};stroke:${on?'var(--ink)':'var(--ink-tertiary)'};stroke-width:1.5"/>${on?'<path d="M5 9.3 7.8 12 13 6.4" style="fill:none;stroke:var(--paper);stroke-width:2"/>':''}</svg>`))}
      else if(li.parentNode.tagName==='OL'){const o=li.parentNode;li.prepend(mk(`<span class="no">${(o.start||1)+[...o.children].indexOf(li)}.</span>`))}else li.prepend(mk('<svg class="bl" viewBox="0 0 10 10"><circle cx="5" cy="5" r="5"/></svg>'))});
    prose.querySelectorAll('table').forEach(t=>{const c=t.rows[0].cells.length;t.style.setProperty('--ts',(c>10?8.5:c>7?10:c>5?11.6:12.8)+'px');if(c>7)t.querySelectorAll('td,th').forEach(x=>x.style.padding='6px 6px')});
    const pics=new Map();for(const im of prose.querySelectorAll('img')){const box=im.parentNode;try{const b=await(await fetch(im.getAttribute('src'))).blob(),bm=await new Promise((r,x)=>{const i=new Image();i.onload=()=>r(i);i.onerror=x;i.src=URL.createObjectURL(b)});let by=new Uint8Array(await b.arrayBuffer()),ty=b.type.split(';')[0];const iw=bm.naturalWidth||800,ih=bm.naturalHeight||600;
        if(!/png|jpeg/.test(ty)||Math.max(iw,ih)>2600){const s=Math.min(1,2200/Math.max(iw,ih))*(ty.includes('svg')?2:1),c=document.createElement('canvas');c.width=iw*s;c.height=ih*s;c.getContext('2d').drawImage(bm,0,0,c.width,c.height);const jpg=ty==='image/jpeg';ty=jpg?ty:'image/png';by=new Uint8Array(await(await new Promise(r=>c.toBlob(r,ty,.9))).arrayBuffer())}
        const wd=Math.min(W*parseFloat(box.style.width||100)/100,760*iw/ih);im.style.width=wd+'px';im.style.height=wd*ih/iw+'px';pics.set(im,{by,ty})}catch{box.innerHTML='<p style="margin:0;padding:18px;border:1px solid var(--line);border-radius:8px;text-align:center;color:var(--ink-subtle)">This image isn’t available</p>'}}
    charts(prose);prose.querySelectorAll('.mv.dia').forEach(m=>{const r=drawn.get(m.dataset.m.trim());if(!r)return;diaPut(m,r);const g=m.querySelector('svg'),b=g.viewBox.baseVal,k=Math.min(1,W/b.width,H*.72/b.height);g.style.maxWidth='none';g.style.width=b.width*k+'px';g.style.height=b.height*k+'px';m.classList.add('drawn')});if(katexAt===2)prose.querySelectorAll('.mxi').forEach(m=>{const r=tex(m.dataset.m);if(r.h)m.innerHTML=r.h});if(katexAt===2)prose.querySelectorAll('.mv[data-m]:not(.dia)').forEach(m=>mathBlock(m,m.dataset.m));prose.querySelectorAll('.mv').forEach(m=>{const k=m.querySelector('.katex-html')||m,b=[...m.querySelectorAll('.base')],wd=b.reduce((a,x)=>a+x.getBoundingClientRect().width,0);if(wd>W)m.style.fontSize=15*W/wd*.98+'px';void k});
    await d.fonts.ready;
    /* ----- read the layout ----- */
    const doc=await L.PDFDocument.create();doc.registerFontkit(window.fontkit);const used=new Map(),probes=new Map(),images=new Map(),alphas=new Map(),links=[],heads=[],keep=[];
    const faceOf=cs=>{const k=cs.fontFamily+cs.fontWeight+cs.fontStyle;if(faceOf.m.has(k))return faceOf.m.get(k);const it=cs.fontStyle==='italic',fam=cs.fontFamily.split(',').map(s=>s.trim().replace(/["']/g,''));let r=null;for(const a of fam){const c=faces.filter(f=>f[0]===a);if(c.length){const p=c.filter(f=>!!f[2]===it),q=p.length?p:c,wt=+cs.fontWeight;r=q.reduce((x,y)=>Math.abs(y[1]-wt)<Math.abs(x[1]-wt)?y:x);r={f:r,shear:it&&!p.length};break}}r??={f:faces[1],shear:it};faceOf.m.set(k,r);return r};faceOf.m=new Map();
    const fontOf=async f=>{if(!used.has(f[3])){const p=await doc.embedFont(fontBytesNow(f[3]),{subset:true,features:{liga:false,calt:false,clig:false,dlig:false}});used.set(f[3],{p,e:p.embedder,id:'F'+used.size,set:new Set(p.getCharacterSet())})}return used.get(f[3])};
    const fontBytesNow=f=>new Uint8Array(fontData.get(f).slice(0));for(const f of faces)await fontOf(f);
    const ascent=cs=>{const k=[cs.fontFamily,cs.fontSize,cs.fontWeight,cs.fontStyle].join('|');if(!probes.has(k)){const s=d.createElement('span');s.style.cssText=`position:absolute;left:0;top:0;white-space:nowrap;letter-spacing:0;padding:0;border:0`;for(const p of['fontFamily','fontSize','fontWeight','fontStyle'])s.style[p]=cs[p];s.innerHTML='x<i style="display:inline-block;width:0;height:0"></i>';d.body.append(s);const r=d.createRange();r.selectNodeContents(s.firstChild);probes.set(k,s.lastChild.getBoundingClientRect().bottom-r.getBoundingClientRect().top);s.remove()}return probes.get(k)};
    const alpha=a=>{if(a>=.995)return'';const k=a.toFixed(3);if(!alphas.has(k))alphas.set(k,'G'+alphas.size);return`/${alphas.get(k)} gs `},fillc=c=>`${alpha(c[3])}${f2(c[0])} ${f2(c[1])} ${f2(c[2])} rg`,strokec=c=>`${alpha(c[3])}${f2(c[0])} ${f2(c[1])} ${f2(c[2])} RG`;
    /* text is written with the font's own kerning, as the browser does */
    const showText=(F,t,size,ls,want,adv)=>{F.on=true;const run=F.e.font.layout(t,F.e.fontFeatures),hex=F.p.encodeText(t).toString().slice(1,-1),up=F.e.font.unitsPerEm,G=run.glyphs,m=[...t.trimEnd()].length;let o='[<',W1=0,B=null;for(let i=0;i<m&&i<G.length;i++)W1+=run.positions[i].xAdvance/up*size+ls;if(adv&&G.length===[...t].length&&Math.abs(W1-want)>.12)B=adv(); // where the two disagree, the browser's spacing counts
      for(let i=0;i<G.length;i++){o+=hex.slice(i*4,i*4+4);const x=B?(B[i]==null?0:(B[i]/size-G[i].advanceWidth/up)*1000):(run.positions[i].xAdvance-G[i].advanceWidth)/up*1000+ls/size*1000;if(Math.abs(x)>.5&&i<G.length-1)o+=`> ${f2(-x)} <`}return o+'>] TJ'};
    let ops,T=null,inHead=false;const add=(y0,y1,s,x={})=>ops.push({y0,y1,s,T,head:inHead,...x});
    const textNode=(t,cs,deco,href)=>{
      const v=t.data;if(!/[^\s\u200b\u2060\ufeff]/.test(v))return;const fc=faceOf(cs),F=used.get(fc.f[3]),size=parseFloat(cs.fontSize),col=rgba(cs.color),ls=parseFloat(cs.letterSpacing)||0,asc=ascent(cs),R=d.createRange(),okc=c=>F.set.has(c.codePointAt(0));if(!col||!size)return;
      const put=(a,b,r)=>{ // characters a to b, all on one line
        const s=v.slice(a,b),all=[...s];if(!r.width||!s.trim())return;const by=r.top+asc;
        if(all.every(okc)){const sp=v[b]===' '&&okc(' ')?' ':'';add(r.top,r.bottom,`BT ${fillc(col)} /${F.id} ${f2(size)} Tf 1 0 ${fc.shear?'0.2':'0'} -1 ${f2(r.left)} ${f2(by)} Tm ${showText(F,s+sp,size,ls,r.width,()=>{const o=[];let i=a;for(const c of all){R.setStart(t,i);R.setEnd(t,i+=c.length);o.push(R.getBoundingClientRect().width)}return o})} ET`)}
        else if(all.length>1&&all.some(okc)){let i=a;while(i<b){const ch=String.fromCodePoint(v.codePointAt(i)),good=okc(ch);let j=i+ch.length;while(j<b){const c=String.fromCodePoint(v.codePointAt(j));if(okc(c)!==good)break;j+=c.length}R.setStart(t,i);R.setEnd(t,j);if(j-i===b-a)break;put(i,j,R.getBoundingClientRect());i=j}}
        else{ // a character our fonts lack, such as an emoji: drawn as a small picture
          const c=document.createElement('canvas'),q=5,g=c.getContext('2d');c.width=Math.ceil((r.width+2)*q);c.height=Math.ceil((r.height+4)*q);g.scale(q,q);g.font=`${cs.fontWeight} ${size}px system-ui,"Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.fillStyle=cs.color;g.textBaseline='alphabetic';g.fillText(s,1,asc+2);
          const id='E'+s+size+cs.color;if(!images.has(id))images.set(id,{by:c.toDataURL('image/png'),ty:'image/png'});add(r.top,r.bottom,`q ${f2(r.width+2)} 0 0 ${f2(-(r.height+4))} ${f2(r.left-1)} ${f2(r.bottom+2)} cm /${imgId(id)} Do Q`)}
        for(const z of deco){const ly=z.t==='line-through'?by-size*.3:by+size*.14;add(r.top,r.bottom,`${strokec(z.c)} ${f2(Math.max(.7,size*.055))} w ${f2(r.left)} ${f2(ly)} m ${f2(r.right+(v[b]===' '&&b<v.length-1?size*.27:0))} ${f2(ly)} l S`)}
        if(href)links.push({r,href,ops});
        if(ops===main)keep.push([r.top,r.bottom]);
      };
      for(const m of v.matchAll(/[^\s\u200b\u2060\ufeff]+/g)){R.setStart(t,m.index);R.setEnd(t,m.index+m[0].length);const q=[...R.getClientRects()].filter(r=>r.width>0);if(q.length<=1){if(q[0])put(m.index,m.index+m[0].length,q[0]);continue}
        let a=m.index,box=null;for(let i=m.index;i<m.index+m[0].length;){const z=i+String.fromCodePoint(v.codePointAt(i)).length;R.setStart(t,i);R.setEnd(t,z);const r=R.getBoundingClientRect();if(box&&Math.abs(r.top-box.top)>2){put(a,i,box);a=i;box=null}box=box?{left:box.left,right:r.right,top:box.top,bottom:box.bottom,width:r.right-box.left,height:box.height}:r;i=z}if(box)put(a,m.index+m[0].length,box)}
    };
    const imgIds=new Map(),imgId=k=>{if(!imgIds.has(k))imgIds.set(k,'I'+imgIds.size);return imgIds.get(k)};
    const shape=e=>{const g=k=>e[k]?.baseVal?.value??(+e.getAttribute(k)||0),T=e.localName;
      if(T==='path')return pathOps(e.getAttribute('d')||'');if(T==='rect'){const cs=w.getComputedStyle(e),r=parseFloat(cs.rx)||g('rx');return g('width')&&g('height')?boxPath(g('x'),g('y'),g('width'),g('height'),r):''}
      if(T==='circle'||T==='ellipse'){const x=g('cx'),y=g('cy'),a=T==='circle'?g('r'):g('rx'),b=T==='circle'?a:g('ry');return a&&b?pathOps(`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0Z`):''}
      if(T==='line')return`${f2(g('x1'))} ${f2(g('y1'))} m ${f2(g('x2'))} ${f2(g('y2'))} l`;
      if(T==='polygon'||T==='polyline'){const p=(e.getAttribute('points')||'').trim().split(/[\s,]+/).map(Number);if(p.length<4)return'';let o='';for(let i=0;i<p.length-1;i+=2)o+=`${f2(p[i])} ${f2(p[i+1])} ${i?'l':'m'} `;return o+(T==='polygon'?'h':'')}return''};
    const paint=(e,cs)=>{const p=shape(e);if(!p)return'';const op=+cs.opacity,fi=cs.fill==='none'||e.localName==='line'?null:rgba(cs.fill),sk=cs.stroke==='none'?null:rgba(cs.stroke),sw=parseFloat(cs.strokeWidth)||0;let s='';
      if(fi){fi[3]*=(+cs.fillOpacity)*op;if(fi[3]>.004)s+=`q ${fillc(fi)} ${p} f${cs.fillRule==='evenodd'?'*':''} Q `}if(sk&&sw){sk[3]*=(+cs.strokeOpacity)*op;if(sk[3]>.004){const D=cs.strokeDasharray==='none'?[]:cs.strokeDasharray.split(/[\s,]+/).map(parseFloat),da=D.some(v=>v>0)?`[${D.map(f2).join(' ')}] 0 d `:'';s+=`q ${strokec(sk)} ${f2(sw)} w ${cs.strokeLinejoin==='round'?1:0} j ${cs.strokeLinecap==='round'?1:0} J ${da}${p} S Q `}}return s};
    /* arrow heads and other marks at the ends of a line */
    const ends=(e,cs,sv)=>{let o='';for(const[k,at]of[['markerStart',0],['markerEnd',1]]){const id=cs[k]?.match(/#([^"')]+)/)?.[1],mk=id&&sv.querySelector('#'+CSS.escape(id));if(!mk||!e.getTotalLength)continue;const n=e.getTotalLength();if(!n)continue;
        const p=e.getPointAtLength(at?n:0),q=e.getPointAtLength(at?Math.max(0,n-.6):Math.min(n,.6)),orr=mk.getAttribute('orient')||'0';let a=at?Math.atan2(p.y-q.y,p.x-q.x):Math.atan2(q.y-p.y,q.x-p.x);if(!/^auto/.test(orr))a=parseFloat(orr)*Math.PI/180||0;else if(!at&&orr==='auto-start-reverse')a+=Math.PI;
        const u=mk.getAttribute('markerUnits')==='userSpaceOnUse'?1:parseFloat(cs.strokeWidth)||1,vb=mk.viewBox?.baseVal,s=vb&&vb.width?Math.min(mk.markerWidth.baseVal.value/vb.width,mk.markerHeight.baseVal.value/vb.height)*u:u,c=Math.cos(a)*s,d=Math.sin(a)*s;let in1='';for(const x of mk.querySelectorAll('path,circle,polygon,line,rect'))in1+=paint(x,w.getComputedStyle(x));
        if(in1)o+=`q ${f2(c)} ${f2(d)} ${f2(-d)} ${f2(c)} ${f2(p.x)} ${f2(p.y)} cm 1 0 0 1 ${f2(-mk.refX.baseVal.value)} ${f2(-mk.refY.baseVal.value)} cm ${in1} Q `}return o};
    const svgText=(e,k)=>{const tw=d.createTreeWalker(e,4);let t;while(t=tw.nextNode()){const c=w.getComputedStyle(t.parentNode);if(c.display==='none'||c.fill==='none')continue;textNode(t,{fontFamily:c.fontFamily,fontSize:parseFloat(c.fontSize)*k+'px',fontWeight:c.fontWeight,fontStyle:c.fontStyle,color:c.fill,letterSpacing:'0'},[],null)}};
    const svgEl=(sv,clip)=>{const b=sv.getBoundingClientRect();if(!b.width||!b.height)return;if(!clip&&sv.closest('.dia'))clip=b;const pc=clip?`${boxPath(clip.left,clip.top,clip.width,clip.height)} W n `:'',dg=!!sv.closest('.dia');
      for(const e of sv.querySelectorAll('path,rect,circle,ellipse,line,polygon,polyline,text')){if(e.closest('defs,marker,symbol,clipPath'))continue;const cs=w.getComputedStyle(e),m=e.getScreenCTM();if(!m||cs.display==='none'||cs.visibility==='hidden')continue;
        if(e.localName==='text'){if(dg){svgText(e,m.a);continue}const s=e.textContent;if(!s.trim())continue;const col=rgba(cs.fill),fc=faceOf(cs),F=used.get(fc.f[3]),p=e.getStartPositionOfChar(0),sz=parseFloat(cs.fontSize),x=m.a*p.x+m.e,y=m.d*p.y+m.f;if([...s].every(c=>F.set.has(c.codePointAt(0))))add(y-sz*m.d,y+4,`BT ${fillc(col)} /${F.id} ${f2(sz*m.d)} Tf 1 0 0 -1 ${f2(x)} ${f2(y)} Tm ${showText(F,s,sz,parseFloat(cs.letterSpacing)||0,e.getComputedTextLength(),()=>Array.from({length:s.length},(_,i)=>e.getSubStringLength(i,1)))} ET`);else svgText(e,m.a);continue}
        const s=paint(e,cs)+ends(e,cs,sv);if(s)add(b.top,b.bottom,`q ${pc}${f2(m.a)} ${f2(m.b)} ${f2(m.c)} ${f2(m.d)} ${f2(m.e)} ${f2(m.f)} cm ${s} Q`)}
    };
    const walk=(e,deco,href,clip)=>{
      const cs=w.getComputedStyle(e);if(cs.display==='none'||cs.visibility==='collapse'||e.matches('.katex-mathml,button,style'))return;const tex1=!!e.closest('.katex');
      if(e.localName==='svg'){const p=e.parentNode,hide=p.matches?.('.hide-tail')?p.getBoundingClientRect():null;svgEl(e,hide);return}
      if(e.localName==='img'){const p=pics.get(e),r=e.getBoundingClientRect();if(p){const k='P'+imgId.n++;images.set(k,p);add(r.top,r.bottom,`q ${f2(r.width)} 0 0 ${f2(-r.height)} ${f2(r.left)} ${f2(r.bottom)} cm /${imgId(k)} Do Q`);keep.push([r.top,r.bottom])}return}
      if(e.matches('.chart,.mv')){const r=e.getBoundingClientRect();keep.push([r.top,r.bottom])}
      if(e.matches('table')){const h=e.tHead.getBoundingClientRect(),r=e.getBoundingClientRect();T={top:r.top,bottom:r.bottom,h0:h.top,h1:h.bottom};const box=ops[ops.length-1];for(let i=ops.length-1;i>=0&&ops[i].own===e.parentNode;i--)ops[i].T=T,ops[i].box=true;void box}
      if(e.matches('thead'))inHead=true;if(e.matches('tr')){const r=e.getBoundingClientRect();if(r.height<H*.6)keep.push([r.top,r.bottom])}
      const m=e.matches('.prose>h1,.prose>h2,.prose>h3')&&e;if(m){const r=m.getBoundingClientRect(),x=m.nextElementSibling?.getBoundingClientRect();heads.push({l:+m.tagName[1],t:m.textContent.trim(),y:r.top});keep.push([r.top,x?Math.max(r.bottom,x.top+Math.min(x.height,x.height<H*.5?x.height:64)):r.bottom])}
      if(e.matches('.prose>p,.prose>blockquote')){const r=e.getBoundingClientRect(),lh=parseFloat(cs.lineHeight)||22;if(r.height<lh*3.6)keep.push([r.top,r.bottom]);else keep.push([r.top,r.top+lh*2+2],[r.bottom-lh*2-2,r.bottom]);
        const nx=e.nextElementSibling;if(r.height<lh*2.6&&nx?.matches('.chart,.tv,.mv,.pic,.snip')){const q=nx.getBoundingClientRect();keep.push([r.top,nx.matches('.tv,.snip')?Math.min(q.bottom,q.top+110):q.bottom])}}
      const bg=rgba(cs.backgroundColor),inl=cs.display==='inline',rs=inl?[...e.getClientRects()]:[e.getBoundingClientRect()],B=['Top','Right','Bottom','Left'].map(s=>({w:cs[`border${s}Style`]==='none'?0:parseFloat(cs[`border${s}Width`]),c:rgba(cs[`border${s}Color`])})),rad=parseFloat(cs.borderTopLeftRadius)||0;
      if(e!==d.body)for(const r of rs){if(!r.width&&!r.height)continue;const pc=clip&&!inl?`${boxPath(clip.r.left,clip.r.top,clip.r.width,clip.r.height,clip.rad)} W n `:'';
        if(bg&&bg[3]>.004)add(r.top,r.bottom,`q ${pc}${fillc(bg)} ${boxPath(r.left,r.top,r.width,r.height,rad)} f Q`,{own:e});
        if(B.every(b=>b.w>0&&b.w===B[0].w)&&B[0].c?.[3]){const k=B[0].w;add(r.top,r.bottom,`q ${strokec(B[0].c)} ${f2(k)} w ${boxPath(r.left+k/2,r.top+k/2,r.width-k,r.height-k,Math.max(0,rad-k/2))} S Q`,{own:e})}
        else B.forEach((b,i)=>{if(!b.w||!b.c?.[3])return;const k=tex1?Math.min(b.w,Math.max(.6,parseFloat(cs.fontSize)*.045)):b.w,z=[[r.left,r.top,r.width,k],[r.right-k,r.top,k,r.height],[r.left,r.bottom-k,r.width,k],[r.left,r.top,k,r.height]][i];add(z[1],z[1]+z[3],`q ${pc}${fillc(b.c)} ${boxPath(...z)} f Q`,{own:e})})}
      const tl=cs.textDecorationLine,dc=tl&&tl!=='none'?[...deco,...tl.split(' ').map(t=>({t,c:rgba(cs.textDecorationColor)}))]:deco,hr=e.localName==='a'&&/^https?:/.test(e.getAttribute('href')||'')?e.href:href;
      if(e.matches('.tv')){const r=e.getBoundingClientRect();clip={r:{left:r.left+1,top:r.top+1,width:r.width-2,height:r.height-2},rad:Math.max(0,rad-1)}}
      for(const c of e.childNodes)if(c.nodeType===3)textNode(c,cs,dc,hr);else if(c.nodeType===1)walk(c,dc,hr,clip);
      if(e.matches('thead'))inHead=false;if(e.matches('table'))T=null;
    };imgId.n=0;
    const main=ops=[];for(const F of used.values())F.on=false;walk(flow,[],null,null);const end=flow.getBoundingClientRect().bottom;
    /* ----- pages: never through a line, a row, a chart or a picture ----- */
    const K0=keep.filter(k=>k[1]-k[0]<H*.98).sort((a,b)=>a[0]-b[0]),tabs=[...new Set(main.map(o=>o.T).filter(Boolean))],pages=[];let y0=flow.getBoundingClientRect().top;
    while(y0<end-1&&pages.length<400){
      const t=tabs.find(t=>t.h1<=y0+1&&y0<t.bottom-2&&t.h1-t.h0<H*.3),off=t?t.h1-t.h0:0;let c=y0+H-off;
      if(c<end){for(let go=true;go;){go=false;for(const k of K0)if(k[0]<c-.5&&k[1]>c+.5&&k[0]>y0+1){c=k[0];go=true}}}else c=end+4;
      pages.push({y0,y1:c,t,off});y0=c;if(c<end){const nx=K0.find(k=>k[0]>=c-.5);if(nx&&nx[0]-c<60&&nx[0]>c&&!main.some(o=>o.y1>c+1&&o.y0<nx[0]-1))y0=nx[0]}
    }
    /* ----- one footer for each page ----- */
    const foot=[];for(let i=0;i<pages.length;i++){const p=mk(`<div class="pf">${opt.brand?`<b>${LOGO}</b>`:''}<span>${i?esc(name(n)):opt.brand?'Made with Codaro':''}</span><em style="font-style:normal">Page ${i+1} of ${pages.length}</em></div>`);d.body.append(p);ops=[];walk(p,[],null,null);foot.push({ops,top:p.getBoundingClientRect().top})}
    /* ----- write ----- */
    if(Array.isArray(doc.fonts))doc.fonts=doc.fonts.filter(p=>[...used.values()].some(F=>F.p===p&&F.on)); // leave out fonts the note doesn't use
    for(const[k,p]of images){p.ref=/jpeg/.test(p.ty)?await doc.embedJpg(p.by):await doc.embedPng(p.by)}
    const paper=rgba(w.getComputedStyle(d.body).backgroundColor),gs=[...alphas].map(([a,id])=>[id,doc.context.obj({Type:'ExtGState',ca:+a,CA:+a})]),refs=[];
    pages.forEach((p,i)=>{
      const pg=doc.addPage([PW,PH]),cm=(y,top)=>`${K} 0 0 ${-K} ${ML} ${f2(PH-top+y*K)} cm`,a=[];
      if(opt.theme!=='light')a.push(`q ${fillc(paper)} 0 0 ${f2(PW)} ${f2(PH)} re f Q`);
      if(p.t)a.push(`q ${cm(p.t.h0,MT)} ${f2(-4)} ${f2(p.t.h0-1)} ${f2(W+8)} ${f2(p.off+1)} re W n`,...main.filter(o=>o.T===p.t&&(o.head||o.box)).map(o=>`q ${o.s} Q`),'Q');
      a.push(`q ${cm(p.y0,MT+p.off*K)} -20 ${f2(p.y0-(i?0.5:4))} ${f2(W+40)} ${f2(p.y1-p.y0+(i?.5:4))} re W n`);for(const o of main)if(o.y1>p.y0+.3&&o.y0<p.y1-.3)a.push(`q ${o.s} Q`);a.push('Q');
      a.push(`q ${cm(foot[i].top,PH-MB+26)}`,...foot[i].ops.map(o=>`q ${o.s} Q`),'Q');
      pg.node.addContentStream(doc.context.register(doc.context.flateStream(a.join('\n'))));
      for(const F of used.values())if(F.on)pg.node.setFontDictionary(Nm.of(F.id),F.p.ref);for(const[k,im]of images)pg.node.setXObject(Nm.of(imgId(k)),im.ref.ref);for(const[id,o]of gs)pg.node.setExtGState(Nm.of(id),o);
      const Y=y=>PH-MT-p.off*K-(y-p.y0)*K;for(const l of links)if(l.ops===main&&l.r.top>=p.y0-1&&l.r.top<p.y1-1)pg.node.addAnnot(doc.context.register(doc.context.obj({Type:'Annot',Subtype:'Link',Rect:[ML+l.r.left*K,Y(l.r.bottom),ML+l.r.right*K,Y(l.r.top)],Border:[0,0,0],A:{Type:'Action',S:'URI',URI:PDFString.of(l.href.replace(/[()\\]/g,c=>encodeURIComponent(c).replace('(','%28').replace(')','%29')))}})));
      for(const h of heads)if(h.y>=p.y0-1&&h.y<p.y1-1)h.dest=[pg.ref,Nm.of('XYZ'),L.PDFNull,L.PDFNumber.of(Y(h.y)+6),L.PDFNull];refs.push(pg.ref);
    });
    /* bookmarks from the headings */
    const H1=heads.filter(h=>h.dest&&h.t);if(H1.length){const X=doc.context,top=X.nextRef(),nodes=[],stack=[{l:0,kids:[]}];for(const h of H1){const o={...h,ref:X.nextRef(),kids:[]};while(stack[stack.length-1].l>=o.l)stack.pop();o.up=stack[stack.length-1];o.up.kids.push(o);stack.push(o);nodes.push(o)}
      const base=stack[0],cnt=o=>o.kids.reduce((s,k)=>s+1+cnt(k),0);for(const o of nodes){const s=o.up.kids,i=s.indexOf(o),v={Title:Hx.fromText(o.t),Parent:o.up.ref||top,Dest:X.obj(o.dest)};if(i)v.Prev=s[i-1].ref;if(i<s.length-1)v.Next=s[i+1].ref;if(o.kids.length)Object.assign(v,{First:o.kids[0].ref,Last:o.kids[o.kids.length-1].ref,Count:cnt(o)});X.assign(o.ref,X.obj(v))}
      X.assign(top,X.obj({Type:'Outlines',First:base.kids[0].ref,Last:base.kids[base.kids.length-1].ref,Count:cnt(base)}));doc.catalog.set(Nm.of('Outlines'),top)}
    doc.setTitle(name(n),{showInWindowTitleBar:true});doc.setCreator('Codaro');doc.setProducer('Codaro');if(n.tags.length)doc.setKeywords(n.tags);doc.setCreationDate(new Date());doc.setModificationDate(new Date());
    return{bytes:await doc.save(),pages:pages.length};
  }finally{fr.remove()}
}
/* the window that asks how it should look */
const PSET=[['paper','Paper size',[['a4','A4'],['letter','Letter']]],['theme','Colors',[['light','Light'],['dark','Dark']]],['info','Tags and dates'],['brand','Codaro logo']];let pdfId=null;
function drawPdf(){$('pdfset').innerHTML=PSET.map(([k,t,o])=>{const v=conf.pdf[k];return`<div class="set"><div><b>${t}</b></div>${o?`<button type="button" class="dd" data-p="${k}" aria-haspopup="menu" aria-label="${t}"><span>${o.find(x=>x[0]===v)[1]}</span>${svg('down')}</button>`:`<button type="button" class="sw" role="switch" data-p="${k}" aria-checked="${v}" aria-label="${t}"></button>`}</div>`}).join('')}
function openPdf(id){pdfId=id;$('pdfname').textContent=name(notes.get(id));drawPdf();$('pdfgo').disabled=false;$('pdfgo').textContent='Export';$('pdfd').showModal();$('pdfgo').focus()}
$('pdfset').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const k=b.dataset.p,o=PSET.find(p=>p[0]===k)[2],again={focus:()=>$('pdfset').querySelector(`[data-p="${k}"]`)?.focus()};
  if(!o){conf.pdf[k]=!conf.pdf[k];applyConf(true);drawPdf();again.focus();return}const r=b.getBoundingClientRect();menu(o.map(([v,t])=>({t,on:conf.pdf[k]===v,go:()=>{conf.pdf[k]=v;applyConf(true);drawPdf();again.focus()}})),r.right,r.bottom+4,true,again)};
$('pdfno').onclick=()=>$('pdfd').close();$('pdfd').onclick=e=>{if(e.target===$('pdfd'))$('pdfd').close()};$('pdfd').addEventListener('close',()=>{closeMenu();document.body.append($('menu'))});
$('pdfgo').onclick=async()=>{
  const n=notes.get(pdfId);if(!n)return;const b=$('pdfgo');b.disabled=true;b.textContent='Making your PDF…';await new Promise(r=>setTimeout(r,30));
  try{const r=await makePdf(n,conf.pdf);$('pdfd').close();await saveFile(fileName(name(n))+'.pdf',new Blob([r.bytes],{type:'application/pdf'}))}
  catch(e){console.error(e);$('pdfd').close();toast(/load|font|fetch/i.test(e?.message||'')?'The PDF tools couldn’t be loaded. Check your connection and try again.':'Couldn’t make the PDF. Try again.')}
};

const LIB=[{"id": "project", "c": "Planning", "i": "home", "t": "Project home", "d": "One page that says what a project is and where everything lives", "title": "Project home", "b": "> One sentence: what this project does and for whom.\n\n## Status\n| Area | State | Next step |\n| --- | --- | --- |\n| Core | Working | Add tests |\n| Interface | In progress | Finish settings |\n\n## Goals\n- [ ] First usable version\n- [ ] Used every day for two weeks\n\n## How to run it\n```sh\ngit clone <repository>\nmake && ./app\n```\n\n## Links\n- Repository:\n- Decisions:"}, {"id": "spec", "c": "Planning", "i": "spec", "t": "Technical spec", "d": "The problem, the plan and what you will not do, before you write code", "title": "Technical spec", "b": "## Problem\nWhat is wrong today, who it affects and how you know.\n\n## Goals\n- Search answers in under 50 ms with 100,000 notes\n\n## Not doing\n- Search inside images\n\n## Design\n```mermaid\nflowchart LR\n  A[Editor] --> B[Indexer]\n  B --> C[(Index)]\n  D[Search box] --> E[Query parser]\n  E --> C\n  C --> F[Ranked results]\n```\n\nExplain the parts that are not obvious from the diagram.\n\n## Risks\n| Risk | Chance | Plan |\n| --- | --- | --- |\n| The index gets too big | Medium | Compress the word lists |\n\n## Open questions\n- [ ] Do we index while typing or when saving?"}, {"id": "decision", "c": "Planning", "i": "split", "t": "Decision record", "d": "What you chose, what you rejected and why", "title": "Decision record", "b": "**Status:** Accepted\n**Date:** {{date}}\n\n## Context\nWhat forced a decision now.\n\n## Options\n| Option | Good | Bad |\n| --- | --- | --- |\n| SQLite | One file, fast, well tested | Needs a schema |\n| Plain files | Easy to read and back up | Slow to search |\n\n## Decision\nWe use **plain files**, with an index we can rebuild at any time.\n\n## What follows\n- Easier: backups, syncing, reading the notes without the app\n- Harder: fast search needs its own index\n\n## When to look at this again\nIf opening 10,000 notes takes more than one second."}, {"id": "api", "c": "Planning", "i": "plug", "t": "API design", "d": "Endpoints, fields, errors and the order of the calls", "title": "API design", "b": "## Endpoints\n| Method | Path | What it does |\n| --- | --- | --- |\n| GET | /notes | List notes |\n| POST | /notes | Create a note |\n| DELETE | /notes/:id | Move a note to the trash |\n\n## Create a note\n```json\n{\n  \"title\": \"Rate limits\",\n  \"tags\": [\"api\"]\n}\n```\n\n## Order of the calls\n```mermaid\nsequenceDiagram\n  participant C as Client\n  participant A as API\n  participant D as Database\n  C->>A: POST /notes\n  A->>A: Check the token\n  A->>D: Save\n  D-->>A: id\n  A-->>C: 201 + note\n```\n\n## Errors\n| Code | When | What the client does |\n| --- | --- | --- |\n| 401 | The token expired | Sign in again |\n| 429 | Too many requests | Wait and retry |"}, {"id": "database", "c": "Planning", "i": "data", "t": "Database design", "d": "Tables, how they connect and the queries that matter", "title": "Database design", "b": "## Tables\n```mermaid\nerDiagram\n  USER ||--o{ NOTE : writes\n  NOTE ||--o{ NOTE_TAG : has\n  TAG ||--o{ NOTE_TAG : \"used in\"\n  USER {\n    int id PK\n    string email\n  }\n  NOTE {\n    int id PK\n    int user_id FK\n    string title\n    date updated_at\n  }\n  TAG {\n    int id PK\n    string name\n  }\n```\n\n## Queries that must be fast\n```sql\nSELECT id, title FROM note\nWHERE user_id = ? ORDER BY updated_at DESC LIMIT 50;\n```\n\n## Indexes\n| Table | Columns | Why |\n| --- | --- | --- |\n| note | user_id, updated_at | The main list |\n\n## Rules\n- Deleting a user deletes their notes"}, {"id": "refactor", "c": "Planning", "i": "refresh", "t": "Refactor plan", "d": "Change how code is built in small steps, without breaking it", "title": "Refactor plan", "b": "## Problem\nWhat makes this code hard to change, with one real example.\n\n## Now\n```mermaid\nflowchart LR\n  A[Editor] --> C[(Storage)]\n  B[Search] --> C\n  A --> B\n  B --> A\n```\n\n## After\n```mermaid\nflowchart LR\n  A[Editor] --> D[Notes module]\n  B[Search] --> D\n  D --> C[(Storage)]\n```\n\n## Must not change\n- Saved files still open\n- Search gives the same results\n\n## Steps\nEach step should build and pass the tests on its own.\n\n- [ ] Add tests around the current behavior\n- [ ] Create the new module, unused\n- [ ] Move one caller to it\n- [ ] Move the others\n- [ ] Delete the old code\n\n## How to undo it\nWhich commit to go back to, and what would be lost."}, {"id": "roadmap", "c": "Planning", "i": "route", "t": "Roadmap", "d": "What comes first, what comes later and what is out", "title": "Roadmap", "b": "## Goal\nWhat should be true when all of this is done.\n\n## Timeline\n```mermaid\ngantt\n  dateFormat YYYY-MM-DD\n  tickInterval 1week\n  section Core\n  Storage : a1, 2027-01-04, 14d\n  Search : a2, after a1, 10d\n  section Interface\n  Editor : b1, 2027-01-11, 14d\n  Settings : after b1, 7d\n```\n\n## Milestones\n| Milestone | Done when | Status |\n| --- | --- | --- |\n| First version | I can use it every day | In progress |\n| Beta | Three other people use it | Not started |\n| 1.0 | No known data loss | Not started |\n\n## Next\n- [ ] Finish storage\n\n## Later\n- Sync between devices\n\n## Not planned\n- Mobile app"}, {"id": "bug", "c": "Coding", "i": "bug", "t": "Bug report", "d": "Steps, cause and fix, so the same bug does not cost you twice", "title": "Bug report", "b": "**Version:** 1.4.2\n**System:** Linux, x86-64\n\n## Steps to reproduce\n1. Open an empty file\n2. Press Ctrl Z\n\n## Expected\nNothing happens.\n\n## What happens\nThe app closes.\n\n```\nSegmentation fault (core dumped)\n  at undo_pop (undo.c:48)\n```\n\n## Cause\nThe history is empty and the code reads the last item anyway.\n\n## Fix\n```c\nif (history->count == 0) return NULL;\n```\n\n- [ ] Test that fails without the fix\n- [ ] Looked for the same mistake in other places"}, {"id": "devlog", "c": "Coding", "i": "daily", "t": "Dev log", "d": "A short daily record: done, blocked and next", "title": "Dev log, {{date}}", "b": "## Done\n- \n\n## Blocked\n- \n\n## Learned\n- \n\n## Next\n- [ ]"}, {"id": "review", "c": "Coding", "i": "pr", "t": "Code review", "d": "What to check in a change, yours or someone else’s", "title": "Code review", "b": "**Change:** link to the pull request\n**In one line:** what it does\n\n## Check\n- [ ] It does what it says\n- [ ] Empty, huge and wrong input are handled\n- [ ] Errors are reported, not hidden\n- [ ] Memory, files and locks are released\n- [ ] Names explain themselves\n- [ ] A test fails without this change\n\n## Comments\n| Where | Comment | Must fix |\n| --- | --- | --- |\n| parser.c:120 | The length is not checked | Yes |\n\n## Verdict\nApprove, or ask for changes and say why."}, {"id": "codebase", "c": "Coding", "i": "foldertree", "t": "Codebase notes", "d": "A map of a project, so you can find your way back into it", "title": "Codebase notes", "b": "**Repository:**\n**Language and build:** C, make\n\n## What it does\nTwo or three sentences in your own words.\n\n## Folders\n| Folder | What is in it |\n| --- | --- |\n| src/ | The program |\n| include/ | Public headers |\n| tests/ | One file for each module |\n\n## How the parts connect\n```mermaid\nflowchart LR\n  A[main.c] --> B[Parser]\n  B --> C[Engine]\n  C --> D[Output]\n```\n\n## Where to start reading\n1. src/main.c, for the order things happen\n2. src/engine.c, for the main idea\n\n## Build and test\n```sh\nmake\nmake test\n```\n\n## Surprises\n- Things that look wrong but are there for a reason\n\n## Still not clear\n- [ ] Who frees the buffer after an error?"}, {"id": "debug", "c": "Coding", "i": "searchcode", "t": "Debugging log", "d": "Guess, test and write it down until you find the cause", "title": "Debugging log", "b": "**Started:** {{date}}, {{time}}\n\n## Expected\nWhat should happen.\n\n## Actual\nWhat happens instead, with the exact message.\n\n```\nSegmentation fault (core dumped)\n```\n\n## Smallest way to repeat it\n```sh\n./app --input empty.txt\n```\n\n## Guesses\n| Guess | How I tested it | Result |\n| --- | --- | --- |\n| Empty file is not handled | Ran it with one line | Works, so likely yes |\n| Old build | Clean build | Still fails |\n\n## Cause\nThe real reason, not the symptom.\n\n## Fix\n- [ ] Fix it\n- [ ] Add a test that fails without the fix\n- [ ] Look for the same mistake elsewhere"}, {"id": "setup", "c": "Coding", "i": "wrench", "t": "Setup guide", "d": "From an empty machine to a working project", "title": "Setup guide", "b": "**Tested on:** system and version\n**Last checked:** {{date}}\n\n## You need\n| Tool | Version | Check with |\n| --- | --- | --- |\n| Git | 2.40 or newer | `git --version` |\n| GCC | 13 or newer | `gcc --version` |\n| Make | Any | `make --version` |\n\n## Steps\n1. Get the code\n\n```sh\ngit clone <repository>\ncd <folder>\n```\n\n2. Build it\n\n```sh\nmake\n```\n\n3. Run it\n\n```sh\n./app\n```\n\n## It works when\nYou see the start screen and `make test` ends without errors.\n\n## Common problems\n| Message | Fix |\n| --- | --- |\n| Command not found | Install the tool and open a new terminal |\n| Permission denied | Run `chmod +x app` |"}, {"id": "bench", "c": "Testing", "i": "bars", "t": "Benchmark", "d": "Repeatable measurements, with the numbers and their spread", "title": "Benchmark", "b": "**Machine:** processor, memory, system\n**Build:** compiler and flags\n\n```sh\nmake bench && ./bench --runs 10\n```\n\n## Results\n| Version | Time (ms) | Memory (MB) |\n| --- | --- | --- |\n| Before | 48.2 | 31 |\n| Before | 51.7 | 31 |\n| Before | 47.9 | 32 |\n| Before | 62.4 | 31 |\n| Before | 49.5 | 31 |\n| After | 29.1 | 34 |\n| After | 28.4 | 34 |\n| After | 30.8 | 35 |\n| After | 28.9 | 34 |\n| After | 29.6 | 34 |\n\n```chart\ntype: box\nlabels: 1\nvalues: 2\n```\n\n## What it means\nFaster by how much, at what cost, and whether the difference is bigger than the noise."}, {"id": "tests", "c": "Testing", "i": "check", "t": "Test plan", "d": "The cases that matter, including the strange ones", "title": "Test plan", "b": "## Normal use\n- [ ] Create, edit and delete a note\n- [ ] Search finds a word in the middle of a note\n\n## Edge cases\n- [ ] Empty input\n- [ ] Very large input\n- [ ] Accents and emoji: ação, 日本, 🚀\n- [ ] No connection, or a full disk\n\n## Results\n| Case | Expected | Result |\n| --- | --- | --- |\n| 1 MB note | Opens in under 1 s | |\n| Two windows open | No lost text | |\n\n## Not tested\nSay it here, so nobody assumes it works."}, {"id": "experiment", "c": "Testing", "i": "flask", "t": "Experiment", "d": "A question, a prediction and what the data said", "title": "Experiment", "b": "## Question\nDoes a bigger cache make the program faster?\n\n## Prediction\nYes, until the cache is larger than the data.\n\n## Data\n| Cache (KB) | Time (ms) |\n| --- | --- |\n| 32 | 210 |\n| 64 | 148 |\n| 128 | 101 |\n| 256 | 74 |\n| 512 | 71 |\n| 1024 | 70 |\n\n```chart\ntype: line\nlabels: 1\nvalues: 2\n```\n\n## Answer\nWhat the data shows, and what it does not show.\n\n## Next\n- [ ]"}, {"id": "perf", "c": "Testing", "i": "gauge", "t": "Performance investigation", "d": "Find what is slow, change one thing and measure again", "title": "Performance investigation", "b": "## Target\nOpening 10,000 notes takes under 200 ms.\n\n## How I measure\n```sh\nperf stat -r 10 ./app --open notes/\n```\n\n## Where the time goes\n| Part | Time (ms) |\n| --- | --- |\n| Read files | 310 |\n| Parse | 140 |\n| Sort | 35 |\n| Draw | 60 |\n| Total | 545 |\n<!-- totals: none, sum -->\n\n```chart\ntype: bars\nlabels: 1\nvalues: 2\n```\n\n## Tried\n| Change | Before (ms) | After (ms) | Kept |\n| --- | --- | --- | --- |\n| Read files at the same time | 545 | 330 | Yes |\n| Parse only what is on screen | 330 | 205 | Yes |\n| Different sort | 205 | 203 | No |\n\n```chart\ntype: columns\nlabels: 1\nvalues: 2, 3\n```\n\n## Result\nFrom 545 ms to 205 ms. What is still slow, and whether it matters."}, {"id": "algo", "c": "Learning", "i": "fx", "t": "Algorithm notes", "d": "How it works, how fast it is and your own code", "title": "Algorithm: binary search", "b": "## Idea\nLook at the middle item of a **sorted** list. Drop the half that cannot hold the answer. Repeat.\n\n## Cost\nTime is $O(\\log n)$ and memory is $O(1)$, because each step halves what is left:\n\n$$\nT(n) = T\\left(\\frac{n}{2}\\right) + O(1)\n$$\n\n## Code\n```c\nint find(const int *a, int n, int x) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == x) return mid;\n        if (a[mid] < x) lo = mid + 1; else hi = mid - 1;\n    }\n    return -1;\n}\n```\n\n## Easy to get wrong\n- `(lo + hi) / 2` can overflow\n- The list must be sorted\n\n## Use it when\nYou search the same sorted data many times."}, {"id": "paper", "c": "Learning", "i": "note", "t": "Paper notes", "d": "The main ideas of a paper or book chapter, in your own words", "title": "Paper notes", "b": "**Title:**\n**Authors, year:**\n**Link:**\n\n## In one sentence\n\n\n## The problem\nWhat did not work before.\n\n## The idea\nExplain it as if to a friend. If you cannot, read it again.\n\n## Evidence\n| Claim | How they showed it | Do I believe it? |\n| --- | --- | --- |\n|  |  |  |\n\n## Weak points\n- \n\n## What I can use\n-"}, {"id": "compare", "c": "Learning", "i": "scale", "t": "Tool comparison", "d": "Score the options against what you need, then choose", "title": "Tool comparison", "b": "## I need it to\n- Work offline\n- Be easy to add to a C project\n\n## Options\nScores go from 1 to 5.\n\n| Option | Speed | Easy to use | Documentation | Upkeep |\n| --- | --- | --- | --- | --- |\n| Option A | 5 | 2 | 3 | 4 |\n| Option B | 3 | 5 | 4 | 4 |\n| Option C | 4 | 3 | 2 | 2 |\n\n```chart\ntype: stack\nlabels: 1\nvalues: 2, 3, 4, 5\n```\n\n## Would rule it out\n- [ ] License does not fit\n- [ ] No release in the last year\n- [ ] Hard to replace later\n\n## Tried it myself\nWhat worked and what was annoying after an hour of real use.\n\n## Choice\n**Option B**, because it is the quickest to use and fast enough.\n\n## Look again if\nWhat would make me change my mind."}, {"id": "cheat", "c": "Learning", "i": "keyboard", "t": "Cheat sheet", "d": "Commands, shortcuts and short examples for one tool", "title": "Cheat sheet", "b": "**Tool:** Git\n**Documentation:** https://git-scm.com/docs\n\n## Every day\n| Command | What it does |\n| --- | --- |\n| `git status` | Shows what changed |\n| `git add -p` | Picks changes piece by piece |\n| `git commit` | Saves the picked changes |\n| `git log --oneline` | Short history |\n\n## Fixing mistakes\n| Command | What it does |\n| --- | --- |\n| `git restore <file>` | Throws away changes to a file |\n| `git commit --amend` | Changes the last commit |\n| `git reflog` | Finds commits that seem lost |\n\n## Shortcuts\n| Keys | What they do |\n| --- | --- |\n| Ctrl R | Search earlier commands |\n\n## Examples\nUndo the last commit and keep the changes:\n\n```sh\ngit reset --soft HEAD~1\n```\n\n## I always forget\n- `git restore` cannot be undone"}, {"id": "release", "c": "Shipping", "i": "ship", "t": "Release checklist", "d": "Everything to check before, during and after a release", "title": "Release checklist", "b": "**Version:** 1.5.0\n**Date:** {{date}}\n\n## Before\n- [ ] All tests pass\n- [ ] Version number changed\n- [ ] Release notes written\n- [ ] Tried on a clean machine\n- [ ] Backup made\n\n## Release\n- [ ] Tag created\n- [ ] Files built and uploaded\n- [ ] Downloaded and opened as a user would\n\n## After\n- [ ] No new errors in the first hour\n- [ ] Announced\n\n## If it goes wrong\nHow to go back to the last version, step by step."}, {"id": "notes", "c": "Shipping", "i": "flag", "t": "Release notes", "d": "What changed, written for the people who use it", "title": "Version 1.5.0", "b": "{{date}}\n\n## New\n- **Search filters.** Find notes by tag, date or what is inside them.\n\n## Better\n- Large notes open twice as fast.\n\n## Fixed\n- Undo no longer closes the app when a note is empty.\n\n## Before you update\nChanges that break something, and what to do about them."}, {"id": "incident", "c": "Shipping", "i": "alert", "t": "Incident report", "d": "What broke, why, and how to stop it from happening again", "title": "Incident report", "b": "**When:** {{date}}, 14:05 to 14:52\n**Effect:** nobody could save for 47 minutes\n\n## Timeline\n| Time | What happened |\n| --- | --- |\n| 14:05 | New version is live |\n| 14:11 | First error reports |\n| 14:30 | Cause found |\n| 14:52 | Old version back, saving works |\n\n## Cause\n```mermaid\nflowchart LR\n  A[New version] --> B[Doubles the connections]\n  B --> C[Database limit reached]\n  C --> D[Saving fails]\n```\n\n## What went well\n- The old version was one command away\n\n## What we change\n- [ ] An alert when connections pass 80%\n- [ ] Release to a few people first\n\nNo names here: fix the system, not the person."}];
/* ---------- diagrams: ```mermaid in the Markdown, drawn by Mermaid (MIT) in the page's own colors ---------- */
let diaAt=0,diaNo=0,diaQ=Promise.resolve();const diaSeen=new Map(),diaWait=new WeakMap();
function needDia(){
  if(diaAt)return;diaAt=1;const e=document.createElement('script');e.src='vendor/mermaid.min.js';
  e.onload=()=>{diaAt=window.mermaid?2:3;diaAll()};e.onerror=()=>{diaAt=3;diaAll()};document.head.append(e);
}
const diaAll=()=>{for(const id of['body','view','hp','libp','duob'])if($(id))mathAll($(id))};
function diaTheme(mode){
  const L=mode==='light',c=L?{ink:'#1a1a1a',sub:'#59595b',line:'#8a8a8d',fill:'#ffffff',soft:'#f0f0f1',edge:'#d0d0d2',bg:'#f9f9fa',hi:'#e6e8f8'}:{ink:'#f7f8f8',sub:'#8a8f98',line:'#62666d',fill:'#18191a',soft:'#23252a',edge:'#3e3e44',bg:'#0f1011',hi:'#25284a'};
  return{startOnLoad:false,securityLevel:'strict',suppressErrorRendering:true,theme:'base',htmlLabels:false,flowchart:{htmlLabels:false,curve:'basis',padding:14,nodeSpacing:36,rankSpacing:44},class:{htmlLabels:false},er:{htmlLabels:false,rankSpacing:92},state:{htmlLabels:false},sequence:{mirrorActors:false,actorMargin:64,boxMargin:8,height:44,messageMargin:34,diagramMarginY:8,messageFontSize:13,actorFontSize:14,noteFontSize:13},gantt:{barHeight:22,barGap:6,topPadding:44,fontSize:12,sectionFontSize:12,leftPadding:90,useWidth:690,axisFormat:'%b %e'},
    fontFamily:'InterVariable,"Inter Variable",Inter,system-ui,sans-serif',themeVariables:{darkMode:!L,fontFamily:'InterVariable,"Inter Variable",Inter,system-ui,sans-serif',fontSize:'14px',background:c.bg,mainBkg:c.fill,primaryColor:c.fill,primaryTextColor:c.ink,primaryBorderColor:c.edge,secondaryColor:c.soft,secondaryTextColor:c.ink,secondaryBorderColor:c.edge,tertiaryColor:c.soft,tertiaryTextColor:c.ink,tertiaryBorderColor:c.edge,lineColor:c.line,textColor:c.ink,titleColor:c.ink,nodeBorder:c.edge,clusterBkg:c.soft,clusterBorder:c.edge,edgeLabelBackground:c.bg,
      actorBkg:c.fill,actorBorder:c.edge,actorTextColor:c.ink,actorLineColor:c.edge,signalColor:c.line,signalTextColor:c.ink,labelBoxBkgColor:c.soft,labelBoxBorderColor:c.edge,labelTextColor:c.ink,loopTextColor:c.sub,noteBkgColor:c.hi,noteBorderColor:'#5e6ad2',noteTextColor:c.ink,activationBkgColor:c.soft,activationBorderColor:c.edge,attributeBackgroundColorOdd:c.fill,attributeBackgroundColorEven:c.soft,rowOdd:c.fill,rowEven:c.soft,classText:c.ink,transitionColor:c.line,transitionLabelColor:c.ink,stateLabelColor:c.ink,stateBkg:c.fill,specialStateColor:c.ink,innerEndBackground:c.ink,
      sectionBkgColor:c.soft,altSectionBkgColor:c.bg,sectionBkgColor2:c.soft,gridColor:c.edge,taskBkgColor:'#5e6ad2',taskBorderColor:'#5e6ad2',taskTextColor:'#ffffff',taskTextLightColor:'#ffffff',taskTextDarkColor:c.ink,taskTextOutsideColor:c.ink,activeTaskBkgColor:'#828fff',activeTaskBorderColor:'#828fff',doneTaskBkgColor:c.edge,doneTaskBorderColor:c.edge,critBkgColor:'#5e6ad2',critBorderColor:'#5e6ad2',todayLineColor:'#828fff',pie1:'#5e6ad2',pie2:'#62666d',pie3:'#3a4296',pie4:'#7a7fad',pie5:'#4b4e55',pie6:'#444c9c',pieOpacity:'1',pieSectionTextColor:'#ffffff',pieStrokeColor:c.bg,pieOuterStrokeColor:c.edge},
    themeCSS:`.node rect,.node .basic,rect.actor,.statediagram-state rect,rect.note,.labelBox,.cluster rect{rx:6px;ry:6px}.node rect,.node path,.node polygon,.node circle,rect.actor{filter:none!important}.edgePath path,.flowchart-link,.relationshipLine,.transition{stroke-width:1.4px!important}.messageLine0,.messageLine1{stroke-width:1.4px!important}.edgeLabel text,.edgeLabel tspan,.messageText{font-size:13px}.nodeLabel,.node text{font-weight:500}text.actor>tspan{font-weight:600}.grid .tick line{stroke-opacity:.6}`};
}
/* one at a time, because Mermaid keeps its settings in one place */
function diaDraw(v,mode){
  const k=mode+'\n'+v;if(!diaSeen.has(k)){if(diaSeen.size>80)diaSeen.delete(diaSeen.keys().next().value);
    diaSeen.set(k,diaQ=diaQ.catch(()=>{}).then(async()=>{const id='dia'+ ++diaNo;try{mermaid.initialize(diaTheme(mode));const r=await mermaid.render(id,v.replace(/^\s*%%\{[\s\S]*?\}%%/gm,''));return{id,svg:r.svg}}catch(e){document.getElementById('d'+id)?.remove();return{err:String(e?.message||e).split('\n').filter(l=>l.trim()&&!/^[-.\s^]*\^/.test(l))[0]?.slice(0,140)||'Something is missing'}}}))}
  return diaSeen.get(k);
}
const diaPut=(o,r)=>{const id='dia'+ ++diaNo;o.innerHTML=r.svg.replaceAll(r.id,id)};
function diaBlock(o,v){
  const note=o.nextElementSibling?.matches('small')?o.nextElementSibling:null,say=t=>{if(note)note.textContent=t},raw=()=>{if(!o.querySelector('svg'))o.innerHTML=`<pre>${esc(v)}</pre>`};
  if(!v.trim()){o.innerHTML='<p>Describe a diagram, or choose one from Insert</p>';say('');return}
  needDia();if(diaAt!==2){raw();say(diaAt===3?'Diagrams couldn’t be loaded. Your text is safe.':'');return}
  const mode=document.documentElement.dataset.mode,no=(diaWait.get(o)||0)+1;diaWait.set(o,no);const first=!o.querySelector('svg');if(first)raw();
  setTimeout(async()=>{if(diaWait.get(o)!==no)return;const r=await diaDraw(v,mode);if(diaWait.get(o)!==no||!o.isConnected)return;if(r.svg){diaPut(o,r);say('')}else{raw();say('Not finished yet: '+r.err)}},first?0:220);
}
new MutationObserver(()=>{if(diaAt===2)for(const id of['body','view','hp','libp','duob'])$(id)?.querySelectorAll('.mv.dia').forEach(o=>diaBlock(o,o.dataset.m??segs[o.closest('[data-s]')?.dataset.s]?.v??''))}).observe(document.documentElement,{attributes:true,attributeFilter:['data-mode']});
const DIAS=[['Flowchart','flowchart LR\n  A[Start] --> B{Ready?}\n  B -- yes --> C[Ship it]\n  B -- no --> D[Fix it]\n  D --> B'],['Sequence','sequenceDiagram\n  participant C as Client\n  participant S as Server\n  C->>S: Request\n  S-->>C: Response\n  Note over S: Saves a log'],['States','stateDiagram-v2\n  [*] --> Draft\n  Draft --> Review : submit\n  Review --> Draft : changes\n  Review --> Done : approve\n  Done --> [*]'],['Database','erDiagram\n  USER ||--o{ POST : writes\n  USER {\n    int id PK\n    string email\n  }\n  POST {\n    int id PK\n    int user_id FK\n    string title\n  }'],['Classes','classDiagram\n  class Shape {\n    +area() float\n  }\n  class Circle {\n    -radius float\n  }\n  Shape <|-- Circle'],['Timeline','gantt\n  dateFormat YYYY-MM-DD\n  section Build\n  API : a1, 2027-01-04, 10d\n  Interface : after a1, 7d\n  section Ship\n  Testing : 2027-01-18, 5d']];
function addDia(){const k=addBlock({math:true,dia:true,v:DIAS[0][1]},true);at(k)}

/* ---------- template library ---------- */
const LCATS=['Planning','Coding','Testing','Learning','Shipping'];let libCat='',libOpen=null;
const hasLib=id=>tpls().find(t=>t.lib===id), libBtn=()=>`<button type="button" class="btn" data-lib>${svg('lib')}Browse library</button>`;
function openLib(id=null){if($('lib').open)return;settings(false);$('pal').close();libCat='';libOpen=id;$('libq').value='';$('lib').showModal();drawLib();matchMedia('(pointer:coarse)').matches?$('lib').focus():$('libq').focus()}
function drawLib(){
  const q=$('libq').value.trim().toLowerCase(),hit=LIB.filter(x=>(!libCat||x.c===libCat||q)&&(!q||(x.t+' '+x.d+' '+x.c).toLowerCase().includes(q)));
  $('libcats').innerHTML=[['','All'],...LCATS.map(c=>[c,c])].map(([c,t])=>`<button type="button" data-c="${c}" aria-current="${!q&&!libOpen&&c===libCat}"><span>${t}</span><i>${c?LIB.filter(x=>x.c===c).length:LIB.length}</i></button>`).join('');
  const m=$('libmain');m.scrollTop=0;
  if(libOpen){const x=LIB.find(x=>x.id===libOpen),mine=hasLib(x.id);
    m.innerHTML=`<div class="libtop"><button type="button" class="icon" data-l="back" aria-label="Back to all templates">${svg('back')}</button><span>${esc(x.t)}</span><button type="button" class="btn" data-l="${mine?'mine':'add'}">${mine?'Open in Templates':'Add to my templates'}</button><button type="button" class="btn primary" data-l="use">Use now</button></div><div id="libp" class="prose"></div>`;
    show($('libp'),`<h1>${esc(fillIn(x.title))}</h1>`+md(fillIn(x.b),true));return}
  const card=x=>`<button type="button" data-t="${x.id}">${svg(x.i)}<b>${esc(x.t)}${hasLib(x.id)?'<em>Added</em>':''}</b><small>${esc(x.d)}</small></button>`,cats=q||libCat?null:LCATS;
  m.innerHTML=`<div class="libin"><h2>${q?'Results':libCat||'Template library'}</h2><p>${q?hit.length===1?'1 template':hit.length+' templates':'Pick one to see it. Everything in it can be changed.'}</p>${cats?cats.map(c=>`<h3>${c}</h3><div class="libg">${LIB.filter(x=>x.c===c).map(card).join('')}</div>`).join(''):hit.length?`<div class="libg">${hit.map(card).join('')}</div>`:'<p class="none">No template matches. Try another word.</p>'}</div>`;
}
$('libq').oninput=()=>{libOpen=null;drawLib()};
$('libcats').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;libCat=b.dataset.c;libOpen=null;$('libq').value='';drawLib();$('libcats').querySelector('[aria-current=true]')?.focus()};
$('libmain').onclick=e=>{
  const c=e.target.closest('[data-t]'),b=e.target.closest('[data-l]');if(c){libOpen=c.dataset.t;drawLib();$('libmain').querySelector('[data-l=use]').focus();return}if(!b)return;const x=LIB.find(x=>x.id===libOpen),k=b.dataset.l;
  if(k==='back'){const id=libOpen;libOpen=null;drawLib();$('libmain').querySelector(`[data-t="${id}"]`)?.focus()}
  else if(!ready)toast('Wait for your notes to load, then try again');
  else if(k==='use'){$('lib').close();create([x.t,x.i,fillIn(x.title),fillIn(x.b)])}
  else if(k==='mine'){const t=hasLib(x.id);$('lib').close();if(t){goto('tpl');open(t.id)}}
  else{const now=Date.now(),t=clean(newId(),{title:x.title,body:x.b,tags:[],tpl:true,lib:x.id,created:now,updated:now});notes.set(t.id,t);touch(t);lists();drawLib();$('libmain').querySelector('[data-l=mine]').focus()}
};
$('lib').addEventListener('keydown',e=>{if(e.key==='Escape'&&libOpen){e.preventDefault();e.stopPropagation();$('libmain').querySelector('[data-l=back]').click()}});
$('lib').onclick=e=>{if(e.target===$('lib'))$('lib').close()};$('libx').onclick=()=>$('lib').close();$('lib').addEventListener('close',()=>{libOpen=null;$('libmain').innerHTML='';rows();tplRow()});
$('libbar').onclick=()=>openLib();$('rows').addEventListener('click',e=>{if(e.target.closest('[data-lib]'))openLib()});

/* ---------- loading ---------- */
function useLocal(){for(const d of readLocal())if(!notes.has(d.id)){const n=clean(d.id,d);notes.set(d.id,n);keepStored(n)}
  try{for(const d of JSON.parse(localStorage.getItem(LOCALT)||'[]'))if(d.kind==='meta'){seenAt=+d.seenAt||0;backupAt=+d.backupAt||0;since=+d.since||0}else if(!nodes.has(d.id))nodes.set(d.id,cleanNode(d.id,d))}catch{}
  T=LM=null;ready=loaded=nloaded=true;slow=false;draw();flush();sweep();ring()}
function incomingNodes(snap){
  const seen=new Set();
  for(const s of snap.docs){seen.add(s.id);if(ndirty.has(s.id)||nsaving.has(s.id))continue;const d=s.data();if(s.id==='meta'){seenAt=Math.max(seenAt,+d.seenAt||0);backupAt=Math.max(backupAt,+d.backupAt||0);since=+d.since||since}else nodes.set(s.id,cleanNode(s.id,d))}
  if(!snap.metadata.fromCache){
    for(const id of[...nodes.keys()])if(!seen.has(id)&&!ndirty.has(id)&&!nsaving.has(id))nodes.delete(id);
    if(!nloaded){nloaded=true;let left=[];try{left=JSON.parse(localStorage.getItem(LOCALT)||'[]').filter(d=>d.kind!=='meta'&&!seen.has(d.id))}catch{}
      for(const d of left)nodes.set(d.id,cleanNode(d.id,d));
      Promise.all(left.map(d=>saveNode(d.id))).then(()=>{if(!ndirty.size)try{localStorage.removeItem(LOCALT)}catch{}})}
  }
  lists();const n=notes.get(cur);if(n&&!$('tags').contains(document.activeElement))tags(n);
}
function incoming(snap){
  const seen=new Set();
  for(const d of snap.docs){seen.add(d.id);if(!dirty.has(d.id)&&!saving.has(d.id)){const n=clean(d.id,d.data());notes.set(d.id,n);keepStored(n)}}
  if(!snap.metadata.fromCache)for(const id of[...notes.keys()])if(!seen.has(id)&&!dirty.has(id)&&!saving.has(id)&&!fresh.has(id))notes.delete(id);
  if(cur&&!notes.has(cur))cur=null;
  if(!snap.metadata.fromCache){
    slow=false;
    if(!loaded){ // notes written while the store was unavailable move into it once
      const left=readLocal().filter(d=>d&&d.id&&!seen.has(d.id)); loaded=true;
      if(left.length){for(const d of left){notes.set(d.id,clean(d.id,d));dirty.add(d.id)}}
      Promise.all(left.map(d=>save(d.id))).then(()=>{if(!failed)try{localStorage.removeItem(LOCAL)}catch{}});
    }
  }else if(snap.docs.length)loaded=loaded||false;
  lists();
  const n=notes.get(cur);
  if(!n||$('editor').hidden||(!dirty.has(cur)&&!saving.has(cur)&&($('title').value!==n.title||bodyText!==n.body||$('pin').getAttribute('aria-pressed')!==String(n.pinned)||$('trashbar').hidden===n.trashed||locked!==fixed(n))))editor();else{status();when(n)}
}
/* ---------- code options, kept after the language: ```c start=57 {59,61-63} diff ---------- */
function codeOpt(s){
  s=(s||'').trim();let word=s.split(/[\s,{]/)[0];if(word.includes('='))word='';let rest=s.slice(word.length);const link=linkOf(s);if(link)rest=rest.replace(LINKED,' ').replace(/(^|\s)(uncommitted|keep)(?=\s|$)/g,' ');const take=re=>{const m=rest.match(re);if(m)rest=rest.replace(m[0],' ');return m};
  const st=take(/(?:^|\s)(?:startline|linenostart|linenums|start)\s*=\s*"?(\d{1,6})"?/i),fl=take(/(?:^|\s)(?:showlinenumbers|linenums)(?=\s|$)/i),mk=take(/\{([\d,\s-]*)\}/),df=take(/(?:^|\s)diff(?=\s|$)/i),own=/^(diff|patch)$/i.test(word);
  return{word,num:!!(st||fl),from:st?+st[1]:1,mark:mk?tidyLines(mk[1]):'',diff:!!df||own,own,link,rest:rest.replace(/^[\s,]+|\s+$/g,'').replace(/\s+/g,' ')};
}
/* a block linked to a repository also has: repo=linux file=mm/slub.c lines=57-63 commit=a1b2c3d4e5f6 fn=kmem_cache_alloc */
const LINKED=/(?:^|\s)(repo|file|lines|commit|fn|seen)=(?:"([^"]*)"|([^\s"{}]+))/g;
function linkOf(s){
  if(!s||!s.includes('repo=')||!s.includes('file='))return null;const a={};for(const m of s.matchAll(LINKED))a[m[1]]??=m[2]??m[3];if(!a.repo||!a.file)return null;
  const l=(a.lines||'').match(/^(\d{1,7})(?:-(\d{1,7}))?$/),bare=' '+s.replace(LINKED,' ')+' ';return{repo:a.repo,file:a.file,from:l?+l[1]:1,to:l?+(l[2]||l[1]):0,commit:/^[0-9a-f]{7,64}$/.test(a.commit)?a.commit:'',fn:a.fn||'',seen:a.seen||'',loose:bare.includes(' uncommitted '),keep:bare.includes(' keep ')};
}
const linkInfo=l=>{const q=v=>/^[^\s"{}`,=]+$/.test(v)?v:'"'+v+'"';return['repo='+q(l.repo),'file='+q(l.file),`lines=${l.from}${l.to>l.from?'-'+l.to:''}`,l.commit?'commit='+l.commit:'',l.loose?'uncommitted':'',l.fn?'fn='+q(l.fn):'',l.seen?'seen='+l.seen:'',l.keep?'keep':''].filter(Boolean).join(' ')};
const tidyLines=s=>[...String(s).matchAll(/(\d{1,6})(?:\s*[-–]\s*(\d{1,6}))?/g)].map(m=>m[2]&&+m[2]!==+m[1]?Math.min(m[1],m[2])+'-'+Math.max(m[1],m[2]):+m[1]).join(', ');
const lineSet=s=>{const o=new Set();for(const m of s.matchAll(/(\d+)(?:-(\d+))?/g))for(let k=+m[1];k<=+(m[2]||m[1])&&o.size<20000;k++)o.add(k);return o};
const setLines=o=>{const a=[...o].sort((x,y)=>x-y),r=[];for(const k of a){const l=r[r.length-1];l&&l[1]===k-1?l[1]=k:r.push([k,k])}return r.map(([x,y])=>x===y?x:x+'-'+y).join(', ')};
const codeInfo=o=>{const x=[o.num?'start='+o.from:'',o.mark?`{${o.mark.replace(/\s/g,'')}}`:'',o.diff&&!o.own?'diff':'',o.link?linkInfo(o.link):'',o.rest].filter(Boolean);return[o.word||(x.length?'text':''),...x].filter(Boolean).join(' ')};
const langName=s=>langOf(s)?.name||(w=>/^(text|txt|plain|plaintext)$/i.test(w)?'Plain text':/^(diff|patch)$/i.test(w)?'Diff':w)(codeOpt(s).word);
/* code as HTML; with options on, each line is an element of its own so it can carry a number and a color */
function codeHTML(code,lang,by=0){ // by: how far linked code has moved since, so the numbers are the ones in the file now
  const o=codeOpt(lang),h=hl2(code,lang);if(!o.num&&!o.mark&&!o.diff)return{h,gw:'',x:false};
  const raw=code.split('\n'),on=lineSet(o.mark),open=[];let n=o.from-1;
  const out=h.split('\n').map((l,i)=>{
    const pre=open.join('');for(const m of l.matchAll(/<(\/?)span[^>]*>/g))m[1]?open.pop():open.push(m[0]);
    const r=raw[i]||'',k=!o.diff||o.own&&/^(\+\+\+|---)(\s|$)/.test(r)?'':r[0]==='+'?'add':r[0]==='-'?'del':'';if(k!=='del')n++;
    return`<span class="cl${k?' '+k:''}${k!=='del'&&on.has(n)?' mark':''}"${o.num?` data-n="${k==='del'?'':n+by}"`:''}>${pre}${l}${'</span>'.repeat(open.length)}\n</span>`}).join('');
  return{h:out,gw:o.num?`calc(${String(Math.max(n,o.from)+by).length}ch + 20px)`:'0px',x:true};
}
let codeI=-1;
const codeShut=back=>{if($('codep').hidden)return;$('codep').hidden=true;const b=$('body').querySelector(`.snip[data-s="${codeI}"] [data-codeset]`);b?.setAttribute('aria-expanded','false');if(back)b?.focus()};
function codeSet(i,o){const x=segs[i];if(!x?.code||locked)return;x.lang=codeInfo(o);const p=$('body').querySelector(`.snip[data-s="${i}"]`);p.querySelector('.lang').firstChild.textContent=langName(x.lang)||'Choose language';paint(p);changed('code')}
function codeOpen(i){
  if(!$('codep').hidden&&codeI===i)return codeShut(true);codeShut();closeMenu();codeI=i;const o=codeOpt(segs[i].lang),b=$('body').querySelector(`.snip[data-s="${i}"] [data-codeset]`),r=b.getBoundingClientRect();
  $('codep').innerHTML=`<label><input type="checkbox" class="ck" data-o="num"${o.num?' checked':''}><span>Line numbers</span></label><label><span>Start at line</span><input type="text" inputmode="numeric" maxlength="6" data-o="from" value="${o.from}" autocomplete="off"></label><label><span>Highlight lines</span><input type="text" data-o="mark" value="${esc(o.mark)}" placeholder="59, 61-63" autocomplete="off" spellcheck="false"></label><label><input type="checkbox" class="ck" data-o="diff"${o.diff?' checked':''}${o.own?' disabled':''}><span>Added and removed lines<small>+ lines in green, - lines in red</small></span></label>`;
  b.setAttribute('aria-expanded','true');place($('codep'),r.right,r.bottom+4,true);$('codep').querySelector('[data-o=num]').focus({preventScroll:true});
}
$('codep').oninput=e=>{
  const k=e.target.dataset.o,o=codeOpt(segs[codeI]?.lang),v=e.target.value;if(!k)return;
  if(k==='num')o.num=e.target.checked;else if(k==='diff')o.diff=e.target.checked;else if(k==='mark')o.mark=tidyLines(v);
  else{const f=Math.max(1,parseInt(v.replace(/\D/g,''))||1),by=f-o.from;if(o.mark&&by)o.mark=setLines(new Set([...lineSet(o.mark)].map(n=>n+by).filter(n=>n>0)));o.from=f;o.num=true;$('codep').querySelector('[data-o=num]').checked=true;$('codep').querySelector('[data-o=mark]').value=o.mark}
  codeSet(codeI,o);
};
$('codep').onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'||e.key==='Enter'&&e.target.type==='text'){e.preventDefault();codeShut(true)}};
$('codep').addEventListener('focusout',e=>{const k=e.target.dataset.o,o=codeOpt(segs[codeI]?.lang);if(k==='from'||k==='mark')e.target.value=o[k]});
addEventListener('pointerdown',e=>{if(!$('codep').contains(e.target)&&!e.target.closest?.('[data-codeset]'))codeShut()},true);addEventListener('resize',()=>codeShut());$('scroll').addEventListener('scroll',()=>{if($('codep').hidden)return;const r=$('body').querySelector(`.snip[data-s="${codeI}"] [data-codeset]`)?.getBoundingClientRect(),z=$('scroll').getBoundingClientRect();!r||r.bottom<z.top||r.top>z.bottom?codeShut():place($('codep'),r.right,r.bottom+4,true)});
/* a click on a line's number highlights that line */
$('body').addEventListener('click',e=>{
  const t=e.target;if(!t.matches('.cg textarea')||locked)return;const i=+t.dataset.s,o=codeOpt(segs[i].lang),pre=t.previousElementSibling,c=pre.querySelector('.cl');if(!o.num||!c||t.selectionStart!==t.selectionEnd||e.clientX>t.getBoundingClientRect().left+(parseFloat(getComputedStyle(c).paddingLeft)||0)-22)return;
  const l=[...pre.children].find(x=>{const r=x.getBoundingClientRect();return e.clientY>=r.top&&e.clientY<r.bottom}),n=(+l?.dataset.n||0)-moved(segs[i]);if(!(n>0))return;const s=lineSet(o.mark);s.has(n)?s.delete(n):s.add(n);o.mark=setLines(s);codeSet(i,o);
});

/* ---------- code linked to a repository: the block keeps its own copy, and Codaro compares it with the file as it is now ---------- */
const linkSeen=new WeakMap(), codeNow=new Map(), codeKey=(lang,v)=>{const l=linkOf(lang);return l?linkInfo(l)+'\0'+v:''}; // codeNow: block to what the last check found
function linksIn(n){const c=linkSeen.get(n);if(c?.b===n.body)return c.l;const l=n.body.includes('repo=')?split(n.body).filter(x=>x.code&&linkOf(x.lang)):[];linkSeen.set(n,{b:n.body,l});return l}
const foundFor=x=>codeNow.get(codeKey(x.lang,x.v)), STALE=/^(changed|gone|nofile)$/;
const outdated=n=>linksIn(n).some(x=>STALE.test(foundFor(x)?.state));
const moved=x=>{const l=linkOf(x?.lang),f=l&&foundFor(x);return f?.state==='ok'&&codeOpt(x.lang).from===l.from?f.from-l.from:0};
function anHTML(lang,v,plain){
  const l=linkOf(lang);if(!l)return'';const f=plain?null:codeNow.get(codeKey(lang,v)),s=f?.state,file=f?.file||l.file,a=s==='ok'?f.from:l.from,b=s==='ok'?f.to:l.to,at=`${esc(l.repo)} · <b>${esc(file)}:${a}${b>a?'–'+b:''}</b>${l.fn?` · ${esc(l.fn)}()`:''}`,tip=`${l.commit?`${l.loose?'Edited on top of commit':'Commit'} ${l.commit}`:'No commit'}`;
  if(plain)return`<div class="an"><span class="loc">${svg('t-git-branch')}<span>${at}${l.commit?` · ${esc(l.commit)}`:''}</span></span></div>`;
  const say={ok:'Up to date',changed:'Code changed',seen:'Changed, and reviewed',kept:'Old version, kept on purpose',gone:'Code not found',nofile:'File not found',norepo:'Repository not on this computer',error:'Couldn’t be checked'}[s]||'', go={changed:'See changes',seen:'See changes',gone:'Review',nofile:'Review',norepo:'Locate…'}[s];
  return`<div class="an${STALE.test(s)?' warn':''}"><button type="button" class="loc" data-an="menu" aria-haspopup="menu" data-tip="${esc(tip)}">${svg('t-git-branch')}<span>${at}</span></button><span class="st">${s==='ok'?svg('tick'):STALE.test(s)?svg('alert'):''}${say}</span>${go?`<button type="button" class="see" data-an="${s==='norepo'?'locate':'see'}">${go}</button>`:''}</div>`;
}
/* checked when notes load or change, when the window comes to the front, and every 20 seconds while it is in view */
let codeT=0,codeBusy=false,codeAgain=false;
const codeSoon=(ms=400)=>{clearTimeout(codeT);codeT=setTimeout(codeCheck,ms)};
async function codeCheck(){
  if(codeBusy){codeAgain=true;return}const all=new Map();for(const n of notes.values())if(!n.trashed)for(const x of linksIn(n))all.set(codeKey(x.lang,x.v),x);
  if(!all.size){if(codeNow.size){codeNow.clear();lists()}return}codeBusy=true;
  try{
    const ks=[...all.keys()],r=await host.ask('checkCode',ks.map(k=>{const x=all.get(k);return{...linkOf(x.lang),text:x.v}}));if('error'in r)throw 0;
    let diff=codeNow.size!==ks.length;const next=new Map(ks.map((k,i)=>[k,r.ok[i]]));for(const[k,f]of next)if(JSON.stringify(f)!==JSON.stringify(codeNow.get(k)))diff=true;
    codeNow.clear();for(const[k,f]of next)codeNow.set(k,f);if(diff)codeShow();
  }catch{}finally{codeBusy=false;if(codeAgain){codeAgain=false;codeSoon()}}
}
function codeShow(){ // only the bars and numbers are drawn again, so typing isn't disturbed
  lists();$('body').querySelectorAll('.snip').forEach(p=>{const x=segs[p.dataset.s],a=p.querySelector('.an'),h=x?.code?anHTML(x.lang,x.v,locked):'';if(!h||!a)return;const t=document.createElement('template');t.innerHTML=h;if(a.outerHTML!==t.content.firstChild.outerHTML){a.replaceWith(t.content.firstChild);paint(p)}});
  if(mode==='read'&&notes.get(cur)&&linksIn(notes.get(cur)).length){const y=$('scroll').scrollTop;editor();$('scroll').scrollTop=y}if(duo&&notes.get(duo)&&linksIn(notes.get(duo)).length)duoDraw(true);
}
addEventListener('focus',()=>codeSoon(150));setInterval(()=>{if(!document.hidden)codeCheck()},20000);
/* change the k-th linked block of a note; `f` gets its options and text, and returns the new text */
function setLinked(id,k,was,f,msg){
  const n=notes.get(id);if(!n||fixed(n))return;const parts=split(n.body),x=parts.filter(x=>x.code&&linkOf(x.lang))[k];if(!x||codeKey(x.lang,x.v)!==was){toast('That block changed meanwhile. Try again.');return}
  const old=n.body,o=codeOpt(x.lang);x.v=f(o,x.v)??x.v;x.lang=codeInfo(o);n.body=join(parts);touch(n);if(n.id===cur)editor();lists();codeSoon(0);
  if(msg)toast(msg,()=>{const y=notes.get(id);if(y){y.body=old;touch(y);draw();codeSoon(0)}});
}
const putLink=(o,r)=>{const by=r.from-o.from,n=r.to-r.from,l=o.link;if(o.mark)o.mark=!l||n!==l.to-l.from?'':setLines(new Set([...lineSet(o.mark)].map(v=>v+by).filter(v=>v>0)));o.num=true;o.from=r.from;o.link={repo:r.repo,file:r.file,from:r.from,to:r.to,commit:r.commit,loose:r.loose,fn:r.fn,seen:'',keep:false};return r.text};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-an]');if(!b)return;const box=b.closest('#body,#view,#duob');if(!box)return;const id=box.id==='duob'?duo:cur,k=[...box.querySelectorAll('.an')].indexOf(b.closest('.an')),n=notes.get(id),x=n&&linksIn(n)[k];if(!x)return;
  const l=linkOf(x.lang),f=foundFor(x),key=codeKey(x.lang,x.v),file=f?.file||l.file,line=f?.state==='ok'?f.from:l.from;
  if(b.dataset.an==='locate')return addRepo(l.repo);if(b.dataset.an==='see')return codeDiff(id,k,x);
  const r=b.getBoundingClientRect();menu([{t:'Copy file and line',i:'copy',go:async()=>{try{await navigator.clipboard.writeText(file+':'+line);toast('Copied '+file+':'+line)}catch{toast('Couldn’t copy. Try again.')}}},
    ...(f&&!/^(norepo|nofile)$/.test(f.state)?[{t:'Show file in folder',i:'data',go:async()=>{const r=await host.ask('showCode',l.repo,file);if('error'in r)toast('That file isn’t there now')}}]:[]),...(f&&f.state!=='norepo'?[{t:'See changes',i:'hist',go:()=>codeDiff(id,k,x)}]:[]),null,
    {t:'Choose the code again…',i:'searchcode',go:()=>linkCode({id,k,key,l:{...l,file}})},l.keep?{t:'Check for changes again',i:'refresh',go:()=>setLinked(id,k,key,o=>{o.link.keep=false})}:{t:'Keep this version',i:'pin',go:()=>setLinked(id,k,key,o=>{o.link.keep=true},'This version stays, without warnings')},
    {t:'Unlink from repository',i:'x',go:()=>setLinked(id,k,key,o=>{o.link=null},'Unlinked. You can edit the code now')}],r.left,r.bottom+4,false,b);
});
/* ---- what changed ---- */
const dLines=d=>{let h='',run=[];const out=()=>{const cut=run.length>9;(cut?run.slice(0,4):run).forEach(t=>h+=`<span data-k=" ">${esc(t)}\n</span>`);if(cut){h+=`<span class="gap" data-k="⋯">${run.length-8} lines without changes\n</span>`;run.slice(-4).forEach(t=>h+=`<span data-k=" ">${esc(t)}\n</span>`)}run=[]};for(const x of d)if(x.k===' ')run.push(x.t);else{out();h+=`<span class="${x.k==='+'?'add':'del'}" data-k="${x.k==='+'?'+':'−'}">${esc(x.t)}\n</span>`}out();return`<pre>${h}</pre>`};
let cd=null;
async function codeDiff(id,k,x){
  const l=linkOf(x.lang),key=codeKey(x.lang,x.v),me=cd={id,k,key,l};let r;$('cdh').textContent=l.file+(l.fn?' · '+l.fn+'()':'');$('cdp').textContent='Comparing…';$('cdd').innerHTML='';$('cdl').innerHTML='';for(const b of['cdkeep','cdseen','cdpick','cdup'])$(b).hidden=true;if(!$('cdiff').open)$('cdiff').showModal();
  try{r=await host.ask('codeChanges',{...l,text:x.v});if('error'in r)throw 0;r=r.ok}catch{if(cd===me)$('cdp').textContent='The code couldn’t be read. Try again.';return}
  if(cd!==me||!$('cdiff').open)return;me.r=r;const since=l.commit?`since commit ${l.commit.slice(0,10)}`:'since you linked it',s=r.state,mine=!fixed(notes.get(id));
  $('cdp').textContent={ok:`This code hasn’t changed ${since}.`+(r.from!==l.from?` It is at line ${r.from} now.`:''),changed:`This code changed ${since}. Check that what you wrote about it is still true.`,seen:`This code changed ${since}, and you marked it as reviewed.`,gone:'This code isn’t in the file any more. Your note keeps the last version it had.',nofile:'This file was moved or deleted. Your note keeps the last version it had.',norepo:'This repository isn’t set up on this computer.'}[s]||'The code couldn’t be read.';
  $('cdd').innerHTML=dLines(r.diff||x.v.split('\n').map(t=>({k:s==='ok'?' ':'-',t})));
  $('cdl').innerHTML=(r.commits.length?`<p>${r.exact?'Commits that changed these lines':'Commits that changed this file'}</p>`+r.commits.map(c=>`<div><code>${esc(c.h)}</code><span>${esc(c.subj)}</span><small>${esc(c.who)}, ${esc(c.when)}</small></div>`).join(''):'')+(r.dirty?'<p>The file also has changes that aren’t committed yet.</p>':'');
  if(!mine)return;$('cdkeep').hidden=l.keep||s==='ok';$('cdseen').hidden=s!=='changed';$('cdup').hidden=!/^(changed|seen)$/.test(s);$('cdpick').hidden=!/^(gone|nofile)$/.test(s);($('cdup').hidden?$('cdx'):$('cdup')).focus();
}
$('cdx').onclick=()=>$('cdiff').close();$('cdiff').onclose=()=>{cd=null};$('cdiff').onclick=e=>{if(e.target===$('cdiff'))$('cdiff').close()};
$('cdkeep').onclick=()=>{const c=cd;$('cdiff').close();setLinked(c.id,c.k,c.key,o=>{o.link.keep=true},'This version stays, without warnings')};
$('cdseen').onclick=()=>{const c=cd;$('cdiff').close();setLinked(c.id,c.k,c.key,o=>{o.link.seen=c.r.id},'Marked as reviewed')};
$('cdpick').onclick=()=>{const c=cd;$('cdiff').close();linkCode({id:c.id,k:c.k,key:c.key,l:c.l})};
$('cdup').onclick=async()=>{const c=cd,r=await host.ask('linkCode',c.l.repo,c.r.file||c.l.file,c.r.from,c.r.to);if('error'in r){toast('The code couldn’t be read. Try again.');return}$('cdiff').close();setLinked(c.id,c.k,c.key,o=>putLink(o,r.ok),'Snippet updated')};
/* ---- repositories on this computer ---- */
let repos=[];
async function loadRepos(){const r=await host.ask('repos');repos=r.ok||[];if($('settings').open)drawSettings()}
async function addRepo(name){const r=await host.ask('addRepo',name||'');if('error'in r){toast(r.code==='norepo'?'That folder isn’t in a Git repository. Choose one that is.':'That folder can’t be used');return''}await loadRepos();if(r.ok)codeSoon(0);return r.ok}
async function dropRepo(name){await host.ask('dropRepo',name);await loadRepos();codeSoon(0);toast(`${name} was removed. The repository itself wasn’t touched.`)}
/* ---- choosing code: a file, then a function or some lines ---- */
const CL=20;let clR='',clTo=null,clF=null,clA=0,clB=0,clS=0,clHits=[],clAsk=0,clDrag=false;
async function linkCode(to,at=caret()){
  const n=notes.get(to?.id||cur);if(!n||fixed(n))return;if(!to&&mode==='read')setMode('write');clTo=to||{id:cur,at};await loadRepos();
  let last='';try{last=localStorage.getItem('notes-repo')||''}catch{}clR=[to?.l.repo,last,repos[0]?.name].find(r=>repos.some(x=>x.name===r&&x.ok))||'';
  $('codel').showModal();clFile(null);if(to&&clR===to.l.repo)await clOpen(to.l.file,to.l);else $('clq').focus();
}
function clFile(f){clF=f;clA=clB=0;clS=0;$('clback').hidden=!f;$('clname').textContent=f?f.file:'';$('clq').value='';$('clq').placeholder=f?'Find a function…':'Find a file…';$('clq').setAttribute('aria-label',f?'Find a function':'Find a file');$('clrepo').innerHTML=`<span>${esc(clR||'No repository yet')}</span>${svg('down')}`;$('clv').scrollTop=$('clv').scrollLeft=0;clDraw();clList()}
async function clList(){
  const q=$('clq').value.trim(),me=++clAsk;clS=0;
  if(!clR){clHits=[];$('cll').innerHTML='<p>Add the folder of a Git repository on this computer. Codaro only reads it.<br><button type="button" class="btn" data-addrepo>Add a repository…</button></p>';return}
  if(clF)clHits=clF.fns.filter(f=>f.name.toLowerCase().includes(q.toLowerCase())).slice(0,400).map(f=>({b:f.name+'()',s:f.to>f.from?`Lines ${f.from}–${f.to}`:'Line '+f.from,go:()=>clPick(f.from,f.to)}));
  else{const r=await host.ask('findCode',clR,q);if(me!==clAsk||clF)return;if('error'in r){$('cll').innerHTML='<p>The repository’s folder couldn’t be read.</p>';clHits=[];return}clHits=r.ok.files.map(f=>({b:f.slice(f.lastIndexOf('/')+1),s:f.includes('/')?f.slice(0,f.lastIndexOf('/')):'',go:()=>clOpen(f)}))}
  $('cll').innerHTML=clHits.map((h,i)=>`<button type="button" role="option" data-i="${i}" aria-selected="${i===0}"><b>${esc(h.b)}</b>${h.s?`<small>${esc(h.s)}</small>`:''}</button>`).join('')||`<p>${clF?(q?'No function with that name. You can still choose lines.':'No functions were found in this file. Choose the lines instead.'):'No file with that name.'}</p>`;$('cll').scrollTop=0;
}
async function clOpen(file,at){
  const r=await host.ask('viewCode',clR,file);if('error'in r){toast({large:'That file is too large to link',binary:'That isn’t a text file'}[r.code]||'That file couldn’t be read');return}
  const f=r.ok;f.L=f.text.split('\n');f.lang=(f.file.match(/\.([\w+]+)$/)||[])[1]?.toLowerCase()||'';if(!langOf(f.lang))f.lang='';clFile(f);
  if(at){const x=f.fns.find(z=>z.name===at.fn);x?clPick(x.from,x.to):clPick(Math.min(at.from,f.L.length),Math.min(at.to||at.from,f.L.length))}$('clq').focus();
}
function clPick(a,b,quiet){clA=Math.max(1,Math.min(a,clF.L.length));clB=Math.max(1,Math.min(b,clF.L.length));if(!quiet){const v=$('clv'),lo=(Math.min(clA,clB)-1)*CL;if(lo<v.scrollTop||lo+CL>v.scrollTop+v.clientHeight-CL)v.scrollTop=Math.max(0,lo-60)}clDraw()}
function clDraw(){
  const v=$('clv'),h=$('clh');if(!clF){h.style.height='auto';h.innerHTML=`<p class="none">${clR?'Choose a file on the left.':'Your notes can point at real code, and tell you when it changes.'}</p>`;$('clsay').textContent='';$('clgo').disabled=true;return}
  const n=clF.L.length,from=Math.max(0,Math.floor(v.scrollTop/CL)-20),to=Math.min(n,from+Math.ceil((v.clientHeight||600)/CL)+40),lo=Math.min(clA,clB),hi=Math.max(clA,clB),open=[];
  h.style.height=n*CL+12+'px';const c=hl2(clF.L.slice(from,to).join('\n'),clF.lang).split('\n').map((l,i)=>{const pre=open.join('');for(const m of l.matchAll(/<(\/?)span[^>]*>/g))m[1]?open.pop():open.push(m[0]);const k=from+i+1;return`<span class="l${lo&&k>=lo&&k<=hi?' on':''}" data-n="${k}">${pre}${l}${'</span>'.repeat(open.length)}</span>`}).join('');
  h.innerHTML=`<pre style="top:${from*CL}px">${c}</pre>`;
  const fn=lo?clF.fns.filter(f=>f.from<=lo&&f.to>=hi).sort((a,b)=>(a.to-a.from)-(b.to-b.from))[0]:null;$('clgo').disabled=!lo;$('clsay').textContent=lo?`${lo===hi?'Line '+lo:`Lines ${lo}–${hi}`}${fn?` in ${fn.name}()`:''}`:'Choose a function, or drag over the lines you want';
}
const clAt=y=>Math.max(1,Math.min(clF.L.length,Math.floor((y-$('clv').getBoundingClientRect().top+$('clv').scrollTop)/CL)+1));
$('clv').onscroll=()=>{if(clF)clDraw()};
$('clv').onpointerdown=e=>{const v=$('clv'),r=v.getBoundingClientRect();if(!clF||e.button||e.clientX>r.left+v.clientWidth||e.clientY>r.top+v.clientHeight)return;clDrag=true;v.setPointerCapture(e.pointerId);const k=clAt(e.clientY);clPick(e.shiftKey&&clA?clA:k,k,true)};
$('clv').onpointermove=e=>{if(!clDrag)return;const v=$('clv'),r=v.getBoundingClientRect();if(e.clientY<r.top+10)v.scrollTop-=CL*2;else if(e.clientY>r.bottom-10)v.scrollTop+=CL*2;const k=clAt(e.clientY);if(k!==clB)clPick(clA,k,true)};
$('clv').onpointerup=$('clv').onpointercancel=()=>{clDrag=false};
$('clv').onkeydown=e=>{if(!clF)return;const d={ArrowDown:1,ArrowUp:-1,PageDown:20,PageUp:-20}[e.key];if(d){e.preventDefault();const k=(clB||0)+d;clPick(e.shiftKey&&clA?clA:k,k,true);const v=$('clv'),y=(clB-1)*CL;if(y<v.scrollTop)v.scrollTop=y;else if(y+CL*2>v.scrollTop+v.clientHeight)v.scrollTop=y+CL*2-v.clientHeight}else if(e.key==='Enter'&&clA){e.preventDefault();$('clgo').click()}};
$('clq').oninput=()=>clList();
$('clq').onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d&&clHits.length){e.preventDefault();clS=(clS+d+clHits.length)%clHits.length;[...$('cll').children].forEach((b,i)=>{b.setAttribute('aria-selected',i===clS);if(i===clS)b.scrollIntoView({block:'nearest'})});if(clF)clHits[clS].go()}else if(e.key==='Enter'&&!e.isComposing){e.preventDefault();if(clF&&(!$('clq').value.trim()||clHits[clS]&&clA&&$('clsay').textContent.includes(clHits[clS].b)))$('clgo').click();else clHits[clS]?.go()}else if(e.key==='Backspace'&&!$('clq').value&&clF){e.preventDefault();clFile(null)}};
$('cll').onclick=async e=>{if(e.target.closest('[data-addrepo]'))return clAdd();const b=e.target.closest('[data-i]');if(!b)return;clS=+b.dataset.i;[...$('cll').children].forEach((x,i)=>x.setAttribute('aria-selected',i===clS));clHits[clS].go()};
const clAdd=async()=>{const r=await addRepo();if(r&&$('codel').open)clSwitch(r)}, clSwitch=r=>{clR=r;try{localStorage.setItem('notes-repo',r)}catch{}clFile(null);$('clq').focus()};
$('clrepo').onclick=()=>{const r=$('clrepo').getBoundingClientRect();menu([...repos.filter(x=>x.ok).map(x=>({t:x.name,on:x.name===clR,go:()=>clSwitch(x.name)})),{t:'Add a repository…',i:'plus',go:clAdd}],r.left,r.bottom+4,false,$('clrepo'))};
$('clback').onclick=()=>{clFile(null);$('clq').focus()};$('clx').onclick=()=>$('codel').close();$('codel').onclose=()=>{closeMenu();document.body.append($('menu'));clF=null;clHits=[]};
$('clgo').onclick=async()=>{
  if(!clF||!clA)return;const to=clTo,lang=clF.lang,r=await host.ask('linkCode',clR,clF.file,Math.min(clA,clB),Math.max(clA,clB));if('error'in r){toast(r.code==='long'?r.error:'That code couldn’t be linked. '+r.error);return}
  try{localStorage.setItem('notes-repo',clR)}catch{}$('codel').close();
  if(to.key){setLinked(to.id,to.k,to.key,o=>putLink(o,r.ok),'Linked code changed');return}
  if(cur!==to.id||locked)return;const o={word:lang||'text',num:true,from:r.ok.from,mark:'',diff:false,own:false,rest:'',link:null},t=to.at&&area(to.at.s)||act(),e=to.at?.b??t.selectionEnd;putLink(o,r.ok);last=t;if(!t.closest('.snip,.tbl,.mth'))t.setSelectionRange(e,e);const i=addBlock({code:true,lang:codeInfo(o),v:r.ok.text},true);at(i+1,0);codeSoon(0);
};
/* ---------- the same note changed in another program, or left half merged by Git ---------- */
let od=null;
async function askOutside(id){
  if(asking.has(id))return;asking.add(id);failed=false;status();const n=notes.get(id);let r=null;try{r=(await host.ask('outside',id,n.body)).ok}catch{}
  if(!asking.has(id))return;if(!r){asking.delete(id);how.set(id,'mine');save(id);return} // the file is gone, so there is only this text
  if(od){setTimeout(()=>{asking.delete(id);save(id)},1500);return}od={id,o:r.note};$('odh').textContent=`“${name(n)}” changed outside Codaro`;$('odd').innerHTML=dLines(r.diff);closeMenu();$('outd').showModal();$('odmine').focus();
}
$('outd').oncancel=e=>e.preventDefault();$('outd').onclose=()=>{od=null};
const odEnd=async f=>{const c=od,n=c&&notes.get(c.id);if(!n)return $('outd').close();$('outd').close();await f(c,n);asking.delete(c.id);if(dirty.has(c.id))save(c.id);else{failed=false;status()}};
$('odmine').onclick=()=>odEnd(async(c,n)=>{await addVersion(c.id,{title:c.o.title,body:c.o.body,tags:c.o.tags,at:c.o.updated}).catch(()=>{});how.set(c.id,'mine');dirty.add(c.id);void n});
$('odboth').onclick=()=>odEnd(async c=>{how.set(c.id,'both');dirty.add(c.id);toast('The file’s version is beside this note now')});
$('odtheirs').onclick=()=>odEnd(async(c,n)=>{await addVersion(c.id,{title:n.title,body:n.body,tags:n.tags,at:n.updated}).catch(()=>{});dirty.delete(c.id);const x=clean(c.id,c.o);notes.set(c.id,x);keepStored(x);draw();codeSoon()});
for(const[b,side]of[['cours','ours'],['ctheirs','theirs'],['cboth','both']])$(b).onclick=async()=>{const r=await host.ask('settle',cur,side);toast('error'in r?'That couldn’t be saved. Try again.':'Conflict settled. Run git add on this note to finish in Git')};
/* ---- the notes folder in Git ---- */
let gitI=null;
async function gitLook(){const r=await host.ask('gitInfo').catch(()=>({}));gitI=r.ok||null;if($('settings').open)drawSettings()}
const gitText=()=>!gitI?'Looking at your notes folder…':!gitI.on?(gitI.can?'Your notes are plain Markdown files. Set up Git here to keep their history yourself':'Your notes are plain Markdown files. Git isn’t installed on this computer'):`In a Git repository${gitI.branch?', on '+esc(gitI.branch):''}. ${gitI.changed<0?'':gitI.changed===0?'Nothing to commit':gitI.changed===1?'1 file to commit':gitI.changed+' files to commit'}${gitI.clash?`. ${gitI.clash===1?'1 note has':gitI.clash+' notes have'} a merge conflict`:''}`;

/* ---------- tasks: every checkbox from every note ---------- */
const full=v=>v==='cal'||v==='graph'||v==='tasks';
const taskSeen=new WeakMap(), TASK=/^(\s*)(?:[-*]|\d+\.)\s+\[([ xX])\]\s*(\S.*)$/;
function tasksOf(n){
  const c=taskSeen.get(n);if(c?.b===n.body)return c.l;const L=n.body.split('\n'),l=[];
  if(n.body.includes('['))for(let i=0;i<L.length;i++){let m=L[i].match(FENCE);if(m){const e=closes(m[1]),j=L.findIndex((x,k)=>k>i&&e.test(x));if(j>0){i=j;continue}}if(m=L[i].match(TASK))l.push({i,t:m[3],done:m[2]!==' ',pad:Math.min(4,Math.floor(m[1].replace(/\t/g,'  ').length/2))})}
  taskSeen.set(n,{b:n.body,l});return l;
}
const openTasks=()=>live().reduce((s,n)=>s+tasksOf(n).filter(t=>!t.done).length,0);
let tOrder=null,tKeep=new Set(),tTag='',tDone=false;
function tick(n,i,on){if(n.clash){toast('Settle the merge conflict in this note first');lists();return}const L=n.body.split('\n');if(!/\[[ xX]\]/.test(L[i]||''))return;L[i]=L[i].replace(/\[[ xX]\]/,on?'[x]':'[ ]');n.body=L.join('\n');touch(n);if(n.id===cur)editor();lists()}
function taskMode(){
  const on=view==='tasks';document.querySelector('.panel').classList.toggle('taskmode',on);$('tasksv').hidden=!on;if(!on){tOrder=null;tKeep.clear();return}
  const x=tTag&&tree().get('tag:'+tTag);if(tTag&&!x)tTag='';const inTag=n=>!x||n.tags.some(g=>x.g.has(g)),today=iso(new Date()),box=$('tlist'),top=box.scrollTop,f=box.contains(document.activeElement)?document.activeElement:null,fk=f&&(f.dataset.k?`[data-k="${CSS.escape(f.dataset.k)}"]`:null);
  $('ttag').innerHTML=`<span>${tTag?esc(tTag):'All tags'}</span>${svg('down')}`;$('ttag').classList.toggle('on',!!tTag);$('tdone').setAttribute('aria-pressed',tDone);
  const due=live().filter(n=>inTag(n)&&(n.kind==='event'?nowDue(n)===today&&dueState(n)!=='past':/over|today/.test(dueState(n))||tKeep.has('d|'+n.id))).sort((a,b)=>dueKey(a).localeCompare(dueKey(b)));
  const all=live().filter(n=>inTag(n)&&tasksOf(n).length);
  if(!tOrder)tOrder=all.sort((a,b)=>dueKey(a).localeCompare(dueKey(b))||b.updated-a.updated).map(n=>n.id);for(const n of all)if(!tOrder.includes(n.id))tOrder.push(n.id);
  const row=(k,ck,t,cls,end='',pad=0)=>`<div class="ti${cls}"${pad?` style="margin-left:${pad*24}px"`:''}>${ck}<button type="button" data-k="g|${esc(k)}">${t}</button>${end}</div>`,box1=(k,on,t)=>`<input type="checkbox" class="ck" data-k="${esc(k)}"${on?' checked':''} aria-label="${esc(t)}">`;
  let h='';if(due.length)h+=`<section><div class="th"><h3>Due now</h3></div>${due.map(n=>row('d|'+n.id,n.kind==='event'?svg('clock'):box1('d|'+n.id,n.done,name(n)),esc(name(n)),n.done?' ok':'',`<span class="due ${dueState(n)}">${dueText(n)}</span>`)).join('')}</section>`;
  const by=new Map(all.map(n=>[n.id,n]));let left=0;
  for(const id of tOrder){const n=by.get(id);if(!n)continue;const a=tasksOf(n),o=a.filter(t=>!t.done).length,l=a.filter(t=>tDone||!t.done||tKeep.has(id+'|'+t.t));left+=o;if(!l.length)continue;
    h+=`<section><div class="th"><button type="button" data-k="n|${esc(id)}">${svg('note')}<span>${esc(name(n))}</span></button><small>${a.length-o} of ${a.length} done</small></div>${l.map(t=>{const s=bald(t.t);return row(`t|${t.i}|${id}`,box1(`t|${t.i}|${id}`,t.done,s),esc(s),t.done?' ok':'','',t.pad)}).join('')}</section>`}
  box.innerHTML=h||`<p class="none">${!loaded?'Loading your notes…':tTag?'Nothing to do in this tag.':'Nothing left to do. Any checkbox you write in a note shows up here.'}</p>`;box.scrollTop=top;if(fk)box.querySelector(fk)?.focus({preventScroll:true});
}
$('tlist').onchange=e=>{
  const[k,a,b]=e.target.dataset.k.split('|'),on=e.target.checked;if(k==='d'){const n=notes.get(a);if(!n)return;if(!n.repeat)tKeep.add('d|'+a);finish(n);return}
  const n=notes.get(b),t=n&&tasksOf(n).find(t=>t.i===+a);if(!t)return;tKeep.add(b+'|'+t.t);tick(n,t.i,on);
};
$('tlist').onclick=e=>{const b=e.target.closest('button[data-k]');if(!b)return;const a=b.dataset.k.split('|');if(a[0]==='n')show1(a[1]);else if(a[1]==='d')show1(a[2]);else jumpTo(a[3],+a[2])};
$('ttag').onclick=()=>{const r=$('ttag').getBoundingClientRect(),go=v=>()=>{tTag=v;tOrder=null;taskMode()};menu([{t:'All tags',on:!tTag,go:go('')},...flat().map(([x])=>({t:path(x.key),g:x.name,on:tTag===x.name,go:go(x.name)}))],r.left,r.bottom+4,false,$('ttag'))};
$('tdone').onclick=()=>{tDone=!tDone;taskMode()};
/* open a note at one of its lines */
function jumpTo(id,i){
  const n=notes.get(id);if(!n)return;const L=n.body.split('\n'),want=L[i];let nth=L.slice(0,i).filter(l=>l===want).length;show1(id);
  const mid=r=>{const s=$('scroll').getBoundingClientRect();$('scroll').scrollTop+=r.top-s.top-s.height/3},flash=el=>{if(!el)return;el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1700)};
  if(mode==='read'){const el=$('view').querySelector(`[data-line="${i}"]`)?.closest('li');if(!el)return;const f=el.closest('.fold');if(f)unfold(f);mid(el.getBoundingClientRect());flash(el);return}
  for(let k=0;k<segs.length;k++){if(isBlock(segs[k]))continue;const V=segs[k].v.split('\n');let p=0;for(let j=0;j<V.length;j++){if(V[j]===want&&!nth--){const t=area(k),ln=t.children?.[j];if(ln?.classList.contains('fold'))unfold(ln);t.focus({preventScroll:true});t.setSelectionRange(p+V[j].length,p+V[j].length);if(ln){mid(ln.getBoundingClientRect());flash(ln)}return}p+=V[j].length+1}}
}

/* ---------- a second note beside the first: a live, readable view ---------- */
let duo=null,duoSig='',duoT=0;
const roomy=()=>innerWidth>=1100;
function duoDraw(force){
  const n=notes.get(duo),on=!!n&&!n.trashed;if(duo&&loaded&&!on)duo=null;document.querySelector('.panel').classList.toggle('duo',on);if(!on){duoSig='';return}
  const sig=n.id+'\0'+n.title+'\0'+n.body;if(sig===duoSig&&!force)return;clearTimeout(duoT);
  const go=()=>{if(duo!==n.id)return;const m=notes.get(duo);if(!m)return;const same=duoSig.startsWith(m.id+'\0'),b=$('duob'),top=same?b.scrollTop:0;duoSig=m.id+'\0'+m.title+'\0'+m.body;$('duot').firstElementChild.textContent=name(m);show(b,`<h1>${esc(name(m))}</h1>`+(md(m.body,false)||'<p>No text yet.</p>'));b.scrollTop=top};
  duoSig.startsWith(n.id+'\0')&&!force?duoT=setTimeout(go,250):go();
}
function beside(id){if(full(view))view='all';duo=id;duoSig='';draw();$('duov').scrollIntoView?.({block:'nearest'})}
const pickBeside=()=>palette({h:'Choose a note to open beside this one',go:beside});
$('duot').onclick=pickBeside;$('duox').onclick=()=>{duo=null;duoDraw()};
$('duos').onclick=()=>{const a=cur,b=duo;duo=a;duoSig='';if(!inView(notes.get(b)))view='all';open(b);duoDraw()};
$('duob').addEventListener('change',e=>{const i=e.target.dataset.line,n=notes.get(duo);if(i==null||!n)return;duoSig='';tick(n,+i,e.target.checked)});
$('duob').addEventListener('click',e=>{const a=e.target.closest('.nl');if(!a)return;e.preventDefault();const n=linkTo(a.dataset.nl);n?beside(n.id):goLink(a.dataset.nl)});
$('duob').addEventListener('keydown',e=>{const a=e.key==='Enter'&&e.target.closest('.nl');if(a){e.preventDefault();a.click()}});
{const g=$('g3'),r=document.documentElement,p=document.querySelector('.panel'),set=v=>{r.style.setProperty('--duo',Math.max(.3,Math.min(.7,v)).toFixed(4))},keep=()=>{try{localStorage.setItem('notes--duo',r.style.getPropertyValue('--duo'))}catch{}},now=()=>parseFloat(r.style.getPropertyValue('--duo'))||.5;let on=false;
  try{const v=+localStorage.getItem('notes--duo');if(v)set(v)}catch{}
  g.onpointerdown=e=>{if(e.button)return;on=true;g.setPointerCapture(e.pointerId);g.classList.add('drag');document.body.classList.add('sizing')};g.onpointermove=e=>{if(!on)return;const a=$('pane').getBoundingClientRect().left,b=p.getBoundingClientRect().right;set((e.clientX-a)/(b-a))};
  g.onpointerup=g.onpointercancel=()=>{if(!on)return;on=false;g.classList.remove('drag');document.body.classList.remove('sizing');keep()};g.ondblclick=()=>{r.style.removeProperty('--duo');keep()};g.onkeydown=e=>{const d={ArrowLeft:-.03,ArrowRight:.03}[e.key];if(d){e.preventDefault();e.stopPropagation();set(now()+d);keep()}}}

/* ---------- saved searches: kept with the tags, shown in the sidebar as "find:<id>" ---------- */
const isFind=v=>v.startsWith('find:'), findOf=v=>nodes.get(v.slice(5)), finds=()=>[...nodes.values()].filter(d=>d.kind==='search').sort((a,b)=>a.name.localeCompare(b.name));
const cleanQ=q=>{const s=k=>typeof q?.[k]==='string'?q[k].slice(0,200):'';return{text:s('text'),tag:s('tag'),updated:Object.hasOwn(SPAN,s('updated'))?s('updated'):'',created:Object.hasOwn(SPAN,s('created'))?s('created'):'',has:Array.isArray(q?.has)?q.has.filter(h=>typeof h==='string'&&Object.hasOwn(HAS,h)):[]}};
const hasSeen=new WeakMap();
const hasIt=(h,n)=>{if(/^(deadline|event|late)$/.test(h))return!!HAS[h][1](n);let c=hasSeen.get(n);if(c?.b!==n.body)hasSeen.set(n,c={b:n.body,v:{}});return c.v[h]??=!!HAS[h][1](n)};
const hasText=(n,q)=>!q||(n.title+'\n'+n.body.replace(/\(asset:[^)]*\)|<!-- totals: .* -->/g,'')+'\n'+n.tags.join(' ')).toLowerCase().includes(q);
const findHit=(n,d)=>!!d&&!isEmpty(n)&&qPass(n,d.q)&&hasText(n,d.q.text.trim().toLowerCase());
const qSay=()=>{const t=$('q').value.trim(),a=[t,qf.tag,...[...qf.has].map(h=>HAS[h][0]),qf.updated&&'Edited '+SPAN[qf.updated].toLowerCase(),qf.created&&'Created '+SPAN[qf.created].toLowerCase()].filter(Boolean);return a.join(', ').slice(0,40)};
async function saveFind(){
  const q={text:$('q').value.trim(),tag:qf.tag,updated:qf.updated,created:qf.created,has:[...qf.has]},d=palEdit&&nodes.get(palEdit),say=qSay();palEdit=null;$('pal').close();
  if(d){nodes.set(d.id,{...d,q});saveNode(d.id);goto('find:'+d.id);lists();toast('Search updated');return}
  const v=await ask({h:'Save search',p:'It stays in the sidebar and updates by itself.',value:say,ok:'Save',check:v=>v.trim()?'':'Type a name first.'});if(!v)return;
  const id=newId();nodes.set(id,{id,kind:'search',name:v,q});saveNode(id);if(closed.delete('@find'))keepClosed();goto('find:'+id);
}
function findMenu(k,px,py,right,from){
  const d=findOf(k);if(!d)return;menu([{t:'Edit search…',i:'filter',go:()=>palette({edit:d.id})},{t:'Rename',i:'edit',go:async()=>{const v=await ask({h:'Rename search',value:d.name,ok:'Rename'}),x=nodes.get(d.id);if(v&&x){nodes.set(d.id,{...x,name:v});saveNode(d.id);lists()}}},null,
    {t:'Delete search',i:'trash',red:true,go:()=>{const was=nodes.get(d.id);nodes.delete(d.id);saveNode(d.id);if(view===k)view='all';draw();toast('Search deleted. Your notes are still here',()=>{nodes.set(d.id,was);saveNode(d.id);lists()})}}],px,py,right,from);
}

/* ---------- the desktop app: window row, recent notes, and what the system asks for ---------- */
let trail=[],trailAt=-1,trailGo=false,lately=[];
try{const a=JSON.parse(localStorage.getItem('notes-recent')||'[]');if(Array.isArray(a))lately=a.filter(x=>typeof x==='string').slice(0,30)}catch{}
const stillThere=id=>{const n=notes.get(id);return!!n&&!n.trashed};
function navSeen(){ // called on every redraw: notes the open note
  if(cur&&stillThere(cur)&&trail[trailAt]!==cur){if(!trailGo){trail=trail.slice(0,trailAt+1);trail.push(cur);if(trail.length>200)trail.shift();trailAt=trail.length-1}}
  if(cur&&stillThere(cur)&&lately[0]!==cur){lately=[cur,...lately.filter(x=>x!==cur)].slice(0,30);try{localStorage.setItem('notes-recent',JSON.stringify(lately))}catch{}}
  $('nback').disabled=navTo(-1)<0;$('nfwd').disabled=navTo(1)<0;
}
function navTo(d){for(let i=trailAt+d;i>=0&&i<trail.length;i+=d)if(stillThere(trail[i])&&(trail[i]!==cur||!cur))return i;return-1}
function nav(d){const i=navTo(d);if(i<0)return;trailGo=true;trailAt=i;try{show1(trail[i])}finally{trailGo=false}navSeen()}
$('nback').onclick=()=>nav(-1);$('nfwd').onclick=()=>nav(1);
$('nrec').onclick=()=>{const r=$('nrec').getBoundingClientRect(),l=lately.filter(id=>stillThere(id)&&id!==cur).slice(0,10);if(!l.length){toast('Notes you open will be listed here');return}menu(l.map(id=>({t:name(notes.get(id)),i:notes.get(id).tpl?'tpl':'note',go:()=>show1(id)})),r.left,r.bottom+4,false,$('nrec'))};
function sideBar(on=document.documentElement.dataset.side==='off'){const r=document.documentElement;on?delete r.dataset.side:r.dataset.side='off';$('tside').setAttribute('aria-expanded',on);$('tside').dataset.tip=on?'Hide sidebar':'Show sidebar';try{localStorage.setItem('notes-side',on?'':'off')}catch{}lists();grow()}
$('tside').onclick=()=>sideBar();try{if(localStorage.getItem('notes-side')==='off')document.documentElement.dataset.side='off'}catch{}
for(const[id,w]of[['lx','close'],['lm','minimize'],['lz','maximize']])$(id).onclick=()=>host.call(w).catch(()=>{});
addEventListener('mouseup',e=>{if(e.button===3||e.button===4){e.preventDefault();nav(e.button===3?-1:1)}});
addEventListener('keydown',e=>{if($('settings').open||$('pal').open||$('ask').open||$('lib').open||$('hist').open||$('pdfd').open||$('codel').open||$('cdiff').open||$('outd').open)return;const back=mac?e.metaKey&&e.key==='[':e.altKey&&e.key==='ArrowLeft',fwd=mac?e.metaKey&&e.key===']':e.altKey&&e.key==='ArrowRight';if(back||fwd){e.preventDefault();nav(back?-1:1)}else if(e.key==='['&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!typing()){e.preventDefault();sideBar()}});
host.on('window',w=>{const r=document.documentElement.dataset;w.focused?delete r.blur:r.blur='';w.full?r.full='':delete r.full;$('lz').setAttribute('aria-label',w.maximized?'Restore':'Maximize')});
host.on('controls',v=>{document.documentElement.dataset.ctl=v});
host.on('new-note',()=>{if(ready)create()});host.on('open-note',id=>{if(notes.has(id))show1(id)});
/* before the window closes or reloads: write what is left, then answer */
host.on('flush',async()=>{const end=Date.now()+3500;try{leaving=true;for(const id of asking)how.set(id,'both');asking.clear();$('outd').close();followName();leave();flush();while((dirty.size||saving.size||ndirty.size||nsaving.size)&&!failed&&Date.now()<end)await new Promise(r=>setTimeout(r,25))}catch{}leaving=false;host.flushed()});
/* right click in text */
host.on('context',c=>{
  if(!c.edit&&!c.text||!$('menu').hidden)return;const el=document.activeElement,s=getSelection(),rg=s.rangeCount?s.getRangeAt(0).cloneRange():null,a=el&&'selectionStart'in el?(()=>{try{return[el.selectionStart,el.selectionEnd]}catch{}})():null;
  const act=(w,v)=>async()=>{el?.focus?.({preventScroll:true});try{if(a)el.setSelectionRange(...a);else if(rg){s.removeAllRanges();s.addRange(rg)}}catch{}await new Promise(r=>setTimeout(r,20));host.call('edit',w,v)};
  const m=[];if(c.edit&&c.word){m.push(...c.fixes.slice(0,5).map(w=>({t:w,i:'write',go:act('fix',w)})),{t:'Add to dictionary',i:'plus',go:act('learn',c.word)},null)}
  if(c.edit&&c.can.canCut&&c.text)m.push({t:'Cut',i:'cut',k:'mX',go:act('cut')});if(c.text)m.push({t:'Copy',i:'copy',k:'mC',go:act('copy')});if(c.edit)m.push({t:'Paste',i:'data',k:'mV',go:act('paste')},{t:'Select all',i:'tick',k:'mA',go:act('selectAll')});
  if(m.length)menu(m,c.x,c.y,false,el);
});

async function start(d){
  if(d&&d.notes){for(const n of d.notes){notes.set(n.id,clean(n.id,n));if(!isEmpty(n))dirty.add(n.id);if(d.fresh?.includes(n.id))fresh.add(n.id)}cur=d.cur;view=d.view||'all';mode=d.mode||'write'}else view=conf.start;
  draw();
  if(!window.host?.use)return useLocal();
  host.use('desktop').then(a=>{desk=a;a?.app?.dock.setIcon(appIcon()).catch(()=>{})},()=>{});
  host.use('downloads').then(a=>{downloads=a},()=>{});
  host.use('assets').then(a=>{assets=a},()=>{});
  const t=setTimeout(()=>{slow=true;rows();status()},10000);
  try{
    const[db,user]=await Promise.all([host.use('db'),host.use('user')]), id=db&&user?await user.id():null;
    if(!id){clearTimeout(t);return useLocal()}
    col=db.collection('data/users/'+id);
    ncol=db.collection('data/users/'+id+'/lists/tree');
    vcol=db.collection('data/users/'+id+'/lists/versions');
    ncol.onSnapshot(incomingNodes,()=>{});
    col.onSnapshot(s=>{if(!s.metadata.fromCache)clearTimeout(t);const first=!ready;ready=true;incoming(s);if(first){editor();flush();loadRepos()}codeSoon();if(!s.metadata.fromCache){sweep();if(first)ring()}},
      ()=>{clearTimeout(t);loaded=true;slow=true;draw();toast('Your notes couldn’t be read. Check the notes folder, then open Codaro again.')});
  }catch{clearTimeout(t);col=ncol=vcol=null;useLocal()}
}
start({});
}
