# Pixel Rush — Mission 60

Pixel Rush is a Computer Graphics study game for reviewing key concepts and practicing past-paper questions before an exam. It includes six levels with worked examples, interactive diagrams, and recall checks, followed by a timed mock exam.

## Play online

You can also play [Pixel Rush in your browser](https://pixel-rush-bca513-9mx.knitbluebird32.chatgpt.site).

## Play offline

If you downloaded a ZIP with a prebuilt copy, extract it and open `dist/index.html` in your browser. If you have the source files, run `python3 build.py` first. Once built, the game runs offline without an account. Press Enter to begin.

On Linux, from the extracted Pixel-Rush folder, run:

    xdg-open dist/index.html

For a stable local address and browser storage, you can also run:

    python3 -m http.server 8080 --bind 127.0.0.1 --directory dist

Visit http://127.0.0.1:8080 and use Ctrl+C to stop the server. Progress stays in the browser profile and address used to play. The hosted game and this copy have separate saves. Some browsers restrict storage for local files.

## Edit and rebuild

- content.js contains lessons, past papers, recall checks and mock questions.
- game.js contains navigation, scoring, typing and saving.
- art.js draws the pixel art. labs.js draws interactive diagrams and uses Three.js for projection.
- style.css controls layout and colours.
- vendor contains the bundled dependencies and licences.

After editing, run `python3 build.py` to regenerate `dist/index.html` and `dist/licenses.txt`. The build uses only the Python 3 standard library.

## Practice

Allow 48 minutes for six levels and 12 minutes for the final mock. Select five short questions and three long topics. Use Past papers for written practice and Review to revisit missed checks. The mock measures recall, not predicted university marks.

## License

Pixel Rush is released under the [MIT License](LICENSE). Bundled dependencies include their own licenses in `vendor/`.

## I am in a hurry

I have a exam in 3 hours now I have to study and I created this just now so I have not polished it yet. If anyone wants to run their agents on it they can just download the offline copy and do it locally on their computers. Feel free to do it. Make it cool.