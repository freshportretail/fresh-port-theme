# Fresh Port theme

A calm harbour look for the Claude desktop and mobile apps, in the Fresh Port colours.

- **Colours:** logo navy `#112331`, ice blue `#8fc3ec`, teal `#5ccbbf`, pearl text. Dark mode only.
- **Background:** soft ice and teal light, water lines along the bottom, and the Fresh Port ship in the lower-right corner. The scene stands still on purpose: on Windows, glass over a moving background [leaks graphics memory](https://github.com/anthropics/claude-code/issues/118164) until the PC freezes.
- **Glass:** the app's panels are frosted over the scene; your messages are teal-tinted glass cards and replies are navy glass with rounded corners.

The terminal and code editors draw no themes, so there the mod does nothing.

## Install

At the prompt of a terminal Claude Code session:

```
/plugin install fresh-port-theme --marketplace freshportretail/fresh-port-theme
```

From a shell:

```
claude plugin install fresh-port-theme --marketplace freshportretail/fresh-port-theme
```

Answer `y` to add the marketplace, then pick the **user** scope so the theme loads in every project. In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `freshportretail/fresh-port-theme`, then **Add plugin**.

## Remove

```
claude plugin uninstall fresh-port-theme
```
