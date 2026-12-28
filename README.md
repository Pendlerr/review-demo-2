# review-demo-2

## Usage

Load a JSON config file and print the number of loaded config items:

```sh
node source/cli.js <config.json>
```

This prints `已加载配置项数量: <count>`, where `<count>` is the number of keys in the loaded config object. A missing or invalid path prints a count of `0`.

`source/loadUserConfig.js` exports `loadUserConfig(path)`, which returns the parsed object on success, or an empty object `{}` — without throwing or logging — when the file is missing, the path is a directory, JSON parsing fails, or the top-level JSON value is not an object (for example an array or a string).
