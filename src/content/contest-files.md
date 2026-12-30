A new contest, or a fix to one, is welcome from anyone, Go programmer or
not.

- **With a pull request:** add or change `contests/<id>.yaml` on
  [GitHub](https://github.com/muumif/openlog). If you can, add a few
  hand-worked QSOs to `TestDefinitionRules`
  (`internal/app/rules_test.go`) and run `go test ./internal/contest/
  ./internal/app/`.
- **Without one:** open an [issue](https://github.com/muumif/openlog/issues)
  with the file attached, or, for rules OpenLog gets wrong, with a link
  to the sponsor's rules and what the score should be.

Please:

- write the file from the sponsor's current rules, link them in
  `rules:` and put the date you read them in `checked:`;
- never copy another logger's contest file;
- start the file with `# SPDX-License-Identifier: CC-BY-4.0`. Contest
  definitions are published under
  [CC BY 4.0](contests/LICENSE), and by sending one you agree to that.

A new built-in contest or a rules fix goes out in the next patch release.
