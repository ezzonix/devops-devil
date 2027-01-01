topics([["df", "Asks the disk how full it is. Start here when something says \"No space left on device\"."],
 ["du", "Adds up the size of files in a folder. It only sees files that still have a name."],
 ["Deleted but open", "A file you removed while an app still uses it. Its name is gone, its space is not."],
 ["lsof +L1", "Lists those hidden files and the app that holds them. Restart the app and the space comes back."],
 ["Log", "The CCTV of an app. It writes down what happened and when."],
 ["journalctl", "Reads the logs of the system and its services. -u picks one service."],
 ["-b -1", "The boot before this one. Use it after a server crashed and restarted."],
 ["tail -f and grep", "tail -f shows new lines as they arrive. grep keeps only the ones you care about."],
 ["Vacuum", "Removes old journal files and keeps the newest. Safer than rm."]]);
