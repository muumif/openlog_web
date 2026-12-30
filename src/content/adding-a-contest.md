Every contest OpenLog knows is one YAML file: its bands and modes, the
exchange and how to check it, dupes, points, multipliers, the score,
the function key messages, and the Cabrillo and ADIF output. A new
contest needs no change to the program.

## Ground rules

<!-- include: docs/CONTEST-FORMAT.md#Ground rules for contributors -->

## An example

CQ World Wide, as it is built in:

<!-- include: docs/CONTEST-FORMAT.md#Example -->

Each block of keys is described in the format reference:
[exchange fields](docs/CONTEST-FORMAT.md#exchange-fields),
[conditions](docs/CONTEST-FORMAT.md#conditions) (the `when:` rules),
[points](docs/CONTEST-FORMAT.md#points),
[multipliers](docs/CONTEST-FORMAT.md#multipliers),
[messages](docs/CONTEST-FORMAT.md#messages) and
[export](docs/CONTEST-FORMAT.md#export). Start from the built-in contest
closest to yours: they are all in
[contests/](contests/).

## Trying a file

You don't need to build OpenLog to try a contest file:

1. Put `<id>.yaml` in the `contests/` folder of the settings folder
   (**Log → Show settings folder**). A file with the id of a built-in
   contest replaces it.
2. Type `RELOAD` in the call field, or start OpenLog again. A file with
   an error is left out; `openlog validate` (the command line, in the
   Windows and Linux downloads) names the error and its line.
3. Start a new log for the contest, log a few QSOs (with the frequency
   typed in the call field if no radio is connected) and compare the
   points, multipliers and score with the rules.

From the source tree, the command line checks every file:

<!-- include: docs/CONTEST-FILES.md#Tools -->

## Reference

- [CONTEST-FORMAT.md](https://github.com/muumif/openlog/blob/main/docs/CONTEST-FORMAT.md):
  every key of the format.
- [CONTEST-FILES.md](docs/CONTEST-FILES.md): where contest files are
  found, the built-in list, and the engine keys a file is turned into.
