import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createRequire } from 'node:module';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { useForm } from 'react-hook-form';

const require = createRequire(import.meta.url);
const { FormInput, FormInputPassword } = require('../dist/index.cjs');

for (const [Component, disabled, enabled] of [
  [FormInput, 'off', 'on'],
  [FormInputPassword, 'new-password', 'current-password'],
]) {
  for (const [label, value, expected] of [
    ['default', undefined, disabled],
    ['disabled', false, disabled],
    ['enabled', true, enabled],
    ['explicit token', 'username', 'username'],
    ['explicit off', 'off', 'off'],
  ]) {
    test(`${disabled}: ${label} renders autocomplete=${expected}`, () => {
      function Form() {
        const { control } = useForm({ defaultValues: { field: '' } });
        return createElement(Component, {
          control,
          name: 'field',
          autoComplete: value,
        });
      }
      const html = renderToStaticMarkup(createElement(Form));
      assert.match(html, new RegExp(`autoComplete="${expected}"`, 'i'));
      assert.doesNotMatch(html, /autocomplete="(?:true|false)"/i);
    });
  }
}
