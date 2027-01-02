// Interface of the shipped minified Mine build — params are minified; runtime-added members are absent.
Mine.click=(t)=>{...}
Mine.clickLast=(t)=>{...}
Mine.autoLogin=()=>{...}
Mine.updateReactTypableFormValue=(e,t)=>{...}
Mine.Utils.diffTtydText=(e,t,{numFingerprintLines:n=50,numVolatileLinesAtBottom:o=20}={})=>{...}
Mine.Utils.humanNumberLabelToInt=(e)=>{...}
Mine.Utils.allLetterCombinations=(e,t=[])=>{...}
Mine.Utils.findGalleries=()=>{...}
Mine.Utils.animateGalleryPreviews=(t)=>{...}
Mine.Utils.getIsElementVisible=(e)=>{...}
Mine.Utils.openTemporaryWindow=(e)=>{...}
Mine.Utils.addCssLinkIfNeeded=(e)=>{...}
Mine.Utils.getMostCommonUnitElements=(e,t)=>{...}
Mine.qs=(e,t=document)=>{...}
Mine.qsa=(e,t=document)=>{...}
Mine.qsaArray=(t,n=document)=>{...}
Mine.qsaa=(t,n=document)=>{...}
Mine.qsOnly=(t,n=document)=>{...}
Mine.qso=(t,n=document)=>{...}
Mine.lmkr=async (e)=>{...}
Mine.runSteps=async ()=>{...}
Mine.lmkrWhenSelectedElementChanges=()=>{...}
Mine.colorElementsByValue=(e,t,n={})=>{...}
Mine.sleep=async ()=>{...}
Mine.colorColumnByValue=(t,n="",o,s={})=>{...}
Mine.scrollToTop=(e=!1)=>{...}
Mine.scrollToBottom=(e=!1)=>{...}
Mine.scrollToElement=(e,t=0)=>{...}
Mine.miniSpotlightElementWithCallback=async ()=>{...}
Mine.simulateClickWithHint=async (t)=>{...}
Mine.simulateRightClick=(e)=>{...}
Mine.simulateClick=(e,t=[])=>{...}
Mine.simulatePressEnter=async (e,{verify:t,timeoutMs:n=2e3}={})=>{...}
Mine.simulateHover=(e)=>{...}
Mine.assertTruthy=(e)=>{...}
Mine.waitFor=async ()=>{...}
Mine.waitForMaybe=async ()=>{...}
Mine.waitForMaybeElement=async ()=>{...}
Mine.waitForQs=async ()=>{...}
Mine.waitForQsaa=async ()=>{...}
Mine.getQueryParam=(e)=>{...}
Mine.noop=()=>{...}
Mine.injectStylesheetIdempotent=(t="")=>{...}
Mine.injectStylesheetIdempotentCspFriendly=(t="")=>{...}
Mine.injectScriptIdempotent=async ()=>{...}
Mine.wrapAddEventListenerWithBlockers=(e=[])=>{...}
Mine.BridgeAgent=()=>{...}
Mine.PepperAgent=()=>{...}
Mine.randomItemFromArray=(e)=>{...}
Mine.setIntervalAndNow=(e,t=1e3)=>{...}
Mine._getPuiDataKey=(e)=>{...}
Mine.processUnprocessedItems=(t=[],n,o="")=>{...}
Mine.setQueryParam=(e,t)=>{...}
Mine.setQueryParams=(e={})=>{...}
Mine.dim=(e,{hoverDelayMs:t=500}={})=>{...}
Mine.updateElementValueWithLifecycles=(e,t)=>{...}
Mine.quietElement=(e,{hoverDelayMs:t=500}={})=>{...}
Mine.quietElementCompletelyAsync=async (e)=>{...}
Mine.getIndexedDbCountAsync=async ()=>{...}
Mine.getIndexedDbValueAsync=async ()=>{...}
Mine.getIndexedDbValue=async ()=>{...}
Mine.DELETE_SENTINEL: symbol
Mine.setIndexedDbValueAsync=async ()=>{...}
Mine.setIndexedDbValue=async ()=>{...}
Mine.deleteIndexedDbValueAsync=async ()=>{...}
Mine.addEventListenerForSubtreeAddOrRemove=(e,t)=>{...}
Mine.onElementRemoval=(e,t)=>{...}
Mine.onElementRemove=(e,t)=>{...}
Mine.colorizeByContent=(t=[],n=e=>e.innerText,o="content")=>{...}
Mine.colorizeElementsByContent=(t=[],n=e=>e.innerText,o="content")=>{...}
Mine.colorizeElementByContent=(t,...n)=>{...}
Mine.withCacheInSession=(e)=>{...}
Mine.isi=(t="")=>{...}
Mine.withCacheInMemory=(e)=>{...}
Mine.getHashedStringToHexAsync=async ()=>{...}
Mine.getCssToHide=(t)=>{...}
Mine.getCssToQuietQs=(t,{delayMs:n=1e3}={})=>{...}
Mine.bindHotkey=(e,t=document,n)=>{...}
Mine.Ollama.getIsStatementTrueOrFalse=async (t)=>{...}
Mine.Ollama.getDoesPassageAnswerQuestion=async ()=>{...}
Mine.Ollama._getResponseTextUnmanagedAsync=async ()=>{...}
Mine.Ollama._getResponseJsonUnmanagedAsync=async ()=>{...}
Mine.Ollama.getResponseText=async ()=>{...}
Mine.Ollama.getResponseJsonAsync=async ()=>{...}
Mine.Ollama._getResponseObjs=async ()=>{...}
Mine.Ai.getResponseText=async ()=>{...}
Mine.Ai._getResponseTextRaw=async ()=>{...}
Mine._trackElementRect=(e,{onChange:t,onGone:n}={})=>{...}
Mine.spotlightElement=(t,{opacity:n=.8,blurPx:o=0,autoScroll:s=!0}={})=>{...}
Mine.pui=(t=[],n,o="")=>{...}
Mine.normalizeSpaceIndents=(e)=>{...}
Mine.nsi=(e)=>{...}
Mine.addEventListenerForDirectChildrenChange=(e,t)=>{...}
Mine.processUnprocessedItemsContinuallyAsync=async ()=>{...}
Mine.processUnprocessedItemsContinually=async ()=>{...}
Mine.puic=async ()=>{...}
Mine.puica=async ()=>{...}
Mine.hideQs=(t)=>{...}
Mine.hqs=(t)=>{...}
Mine.quietQs=(t,n={})=>{...}
Mine.qqs=(t,n={})=>{...}
Mine.removeElementAsync=async (e)=>{...}
Mine.removeElement=async (e)=>{...}
Mine.removeEle=async (e)=>{...}
Mine.collapse=(e,t="100px")=>{...}
Mine.attachToElementContinuouslyAsync=async ()=>{...}
Mine.attachToElementContinuously=async ()=>{...}
Mine.throttle=(e,t=1e3)=>{...}
Mine.debounce=(e,t=1e3,n=null)=>{...}
Mine.throttleAndDebounce=(t=e.noop,{throttleMs:n=100,debounceMs:o=250}={})=>{...}
Mine.toastAsync=(e="",t,n={})=>{...}
Mine.toast=(t,n)=>{...}
Mine.toastInfo=(t,n)=>{...}
Mine.toastWarning=(t,n)=>{...}
Mine.toastError=(t,n)=>{...}
Mine.toastSuccess=(t,n)=>{...}
Mine.toastGlobalAsync=async (e)=>{...}
Mine.getAnimationFrameAsync=async ()=>{...}
Mine.deduplicate=(e)=>{...}
Mine.Obfuscator._key: number
Mine.Obfuscator._xor=(n)=>{...}
Mine.Obfuscator._process=(t)=>{...}
Mine.Obfuscator.obfuscate=(t)=>{...}
Mine.Obfuscator.deobfuscate=(t)=>{...}
Mine.Extension._remoteDistachedFunctionRequestCounter: number
Mine.Extension.serveRemoteDispatchedFunction=(t,n)=>{...}
Mine.Extension.callRemoteDispatchedFunction=async ()=>{...}
Mine.Extension.runCommand=async ()=>{...}
Mine.Extension.getCurrentFocusedTabUrl=(t)=>{...}
Mine.Extension.openSideChat=(t)=>{...}
Mine.Extension.openTab=async (t)=>{...}
Mine.Extension.closeTab=async (t)=>{...}
Mine.Extension.getSelfTabInfo=async ()=>{...}
Mine.Extension.switchToTab=async (t)=>{...}
Mine.Extension.getCurrentFocusedTabInfo=(t)=>{...}
Mine.Extension.copyText=(t)=>{...}
Mine.Extension.getItems=async (t)=>{...}
Mine.Extension.getItem=async (t)=>{...}
Mine.Extension.setItem=async ()=>{...}
Mine.Extension.getIsHiddenMode=async ()=>{...}
Mine.Extension.setIsHiddenMode=async ()=>{...}
Mine.Extension.fetchJson=async ()=>{...}
Mine.Extension.fetchText=async ()=>{...}
Mine.Extension.yankCurrentTabToOwnWindow=async (t)=>{...}
Mine.Extension.askActiveChatAsync=async ()=>{...}
Mine.Extension.closeSidePanelAsync=async ()=>{...}
Mine.Extension.serveRemotePageApiAsync=async ()=>{...}
Mine.Extension.askRemotePageApiAsync=async ()=>{...}
Mine.Chat.open=({baseUrl:t,params:n})=>{...}
Mine.SidePanelChat.sendMessageAsync=async ()=>{...}
Mine.CommandBar._getCommandsFns: Array(0)
Mine.CommandBar.runCommandEphemerallyAsync=async (t)=>{...}
Mine.CommandBar.executeFunctionAsStandaloneProcessAsync=async ()=>{...}
Mine.CommandBar.serveGetCommandsFnAsync=async (t)=>{...}
Mine.CommandBar._servePageApiAlreadyInit: boolean
Mine.CommandBar.serveGetPageApiWrapperFnAsync=async (t)=>{...}
Mine.CommandBar.sgcfa=async (t)=>{...}
Mine.CommandBar.isCurrentUrlMatchedByPattern=(e="")=>{...}
Mine.CommandBar.buildCommandsIfAtSite=async ()=>{...}
Mine.CommandBar.executeCommandAsUserAsync=async (t)=>{...}
Mine.TypingMind._setChatStarter=async ()=>{...}
Mine.TypingMind.startChat=async ()=>{...}
Mine.showFloatingMiniWindow=(e,t="Info",{paddingPx:n=10,positionEnum:o="CENTER",autoDim:s=!1}={})=>{...}
Mine.getInterfaceDescription=()=>{...}
Mine.debugSoon=async ()=>{...}
Mine.Agent=()=>{...}
Mine.pluralize=(e,t,n)=>{...}
Mine.getHumanizedTimeLabel=(e=new Date)=>{...}
Mine.getHumanizedDurationMs=(e,{compact:t=!1,ignoredUnits:n=[]}={})=>{...}
Mine.playGeneratedSoundAsync=async ()=>{...}
Mine.toRelativeUrl=(e,t="")=>{...}
Mine.tru=(e,t="")=>{...}
Mine.toCustomDistilledMarkdownText=(t=document.body,{baseUrl:n,relativize:o=!0}={})=>{...}
Mine.debug.instanceId: string
