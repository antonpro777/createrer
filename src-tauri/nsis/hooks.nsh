!macro NSIS_HOOK_POSTINSTALL
  CreateShortCut "$DESKTOP\CINEMORA Studio.lnk" "$INSTDIR\CINEMORA.exe"
!macroend

!macro NSIS_HOOK_PREUNINSTALL
  Delete "$DESKTOP\CINEMORA Studio.lnk"
!macroend
