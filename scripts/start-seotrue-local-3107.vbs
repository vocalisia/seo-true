Option Explicit

Dim shell
Set shell = CreateObject("WScript.Shell")
shell.CurrentDirectory = "C:\Users\cohen.000\autoseo"
shell.Run """C:\Program Files\nodejs\node.exe"" ""C:\Users\cohen.000\autoseo\node_modules\next\dist\bin\next"" start -p 3107", 0, False
