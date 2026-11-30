import EditorWorker from 'monaco-editor/editor/editor.worker?worker';
import JsonWorker from 'monaco-editor/languages/features/json/json.worker?worker';
import CssWorker from 'monaco-editor/languages/features/css/css.worker?worker';
import HtmlWorker from 'monaco-editor/languages/features/html/html.worker?worker';
import TypeScriptWorker from 'monaco-editor/languages/features/typescript/ts.worker?worker';

// Storybook uses Vite; consumer applications configure their own worker URLs.
export function configureStorybookMonacoWorkers() {
  self.MonacoEnvironment = {
    getWorker(_moduleId, label) {
      if (label === 'json') return new JsonWorker();
      if (label === 'css' || label === 'scss' || label === 'less')
        return new CssWorker();
      if (label === 'html' || label === 'handlebars' || label === 'razor')
        return new HtmlWorker();
      if (label === 'typescript' || label === 'javascript')
        return new TypeScriptWorker();
      return new EditorWorker();
    },
  };
}
