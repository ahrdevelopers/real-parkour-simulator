!function () {
    "use strict";
    class e {
        constructor() {
            this.callList = [];
        }
        AddCallBack(e, i) {
            if (null != i && null != e) {
                let o = new t();
                o.fun = i, o.target = e, this.callList.push(o);
            }
        }
        RemoveCallBack(e, t) {
            for (let i = 0; i < this.callList.length; i++) this.callList[i].target == e && this.callList[i].fun == t && this.callList.splice(i, 1);
        }
        RemoveCallTarget(e) {
            for (let t = this.callList.length; t >= 0; t--) this.callList[t].target == e && this.callList.splice(t, 1);
        }
        Call(e, ...t) {
            for (let i = 0; i < this.callList.length; i++) {
                let o = this.callList[i];
                o.target && o.fun.call(o.target, e, ...t);
            }
        }
        CleanAllCallBack() {
            this.callList = [];
        }
    }
    class t { }
    class i {
        static IsNeedDebug(e, t) {
            if (i.logLevel <= e) {
                if ("" == t) return !0;
                if (0 == i.logModule.length) return !0;
                for (let e = 0; e < i.logModule.length; e++) if (i.logModule[e] == t) return !0;
            }
            return !1;
        }
        static Init(e, t) {
            i.logLevel = e, i.logModule = "" == t ? [] : t.split("|");
        }
        static WeakLog(e, ...t) {
            i.IsNeedDebug(0, "") && (console.log(e, ...t), i.onDebug.Call("", this.DebugLevel1, e, ...t));
        }
        static M_WeakLog(e, t, ...o) {
            i.IsNeedDebug(0, e) && (console.log("[" + e + "]", t, ...o), i.onDebug.Call(e, i.DebugLevel1, t, ...o));
        }
        static Log(e, ...t) {
            i.IsNeedDebug(1, "") && (console.log(e, ...t), i.onDebug.Call("", i.DebugLevel2, e, ...t));
        }
        static M_Log(e, t, ...o) {
            i.IsNeedDebug(1, e) && (console.log("[" + e + "]", t, ...o), i.onDebug.Call(e, i.DebugLevel2, "", ""));
        }
        static Warn(e, ...t) {
            i.IsNeedDebug(2, "") && (console.warn(e, ...t), i.onDebug.Call("", i.DebugLevel3, "", ""));
        }
        static M_Warn(e, t, ...o) {
            i.IsNeedDebug(2, e) && (console.warn("[" + e + "]", t, ...o), i.onDebug.Call(e, i.DebugLevel3, t, ...o));
        }
        static Erro(e, ...t) {
            i.IsNeedDebug(3, "") && (console.error(e, ...t), i.onDebug.Call("", i.DebugLevel4, e, ...t));
        }
        static M_Erro(e, t, ...o) {
            i.IsNeedDebug(3, e) && (console.error("[" + e + "]", t, ...o), i.onDebug.Call(e, i.DebugLevel4, t, ...o));
        }
    }
    i.logLevel = 0, i.logModule = [], i.onDebug = new e(), i.DebugLevel1 = "WeakLog",
        i.DebugLevel2 = "Log", i.DebugLevel3 = "Warm", i.DebugLevel4 = "Erro";
    class o {
        static get TimeDeltaNoScale() {
            let e = .001 * Laya.timer.delta;
            return e > .1 ? .1 : e;
        }
        static get TimeDelta() {
            return .001 * Laya.timer.delta * this.timeScale;
        }
        static get FixedTimeDelta() {
            return this.FixedTime * this.timeScale;
        }
        static get FixedTimeNoScaleDelta() {
            return this.FixedTime;
        }
        static get LimitTimeDelta() {
            let e = o.TimeDelta;
            return e > .033 ? .033 : e;
        }
        static set TimeScale(e) {
            this.timeScale = e, Laya.timer.scale = e;
        }
        static get TimeScale() {
            return this.timeScale;
        }
        static FreshStartTime() {
            this.timeData = new Date(), o.startTime = o.timeData.getTime();
        }
        static NowTime() {
            return this.timeData = new Date(), o.timeData.getTime();
        }
        static GetLeftTime() {
            return Math.floor(1e3 * o.startTime);
        }
        static SetSystemTime(e) {
            o.systemTime = e, o.startTime = 0;
        }
        static GetNowDay() {
            let e = new Date();
            return e.setTime(o.SystemTime), e.getDate();
        }
        static get SystemTime() {
            return o.systemTime + o.GetLeftTime();
        }
    }
    o.timeScale = 1, o.ExUpDateCount = 1, o.FixedTime = .0333333, o.timeData = new Date(),
        o.startTime = 0, o.systemTime = 0;
    class n {
        constructor() {
            this.nowFixedTime = 0, this.isUpHaveFixedUpdate = !1, this.nowfindex = 0, this.banUpdate = !1,
                this.isGameLoad = !1, this.posTime = 0;
        }
        StartGame(e) {
            let t = new e();
            null != this.nowGame ? this.nowGame.gameName != t.gameName ? (this.DestoryGame(),
                this.nowGame = t, this.nowGame.root = this.root, i.Warn("替换并实例化一个新的 ECS游戏")) : this.ClearGame() : (i.Warn("实例化一个新的 ECS游戏"),
                    this.nowGame = t, this.nowGame.root = this.root), this.nowGame.StartGame(), this.isGameLoad = !0,
                i.Warn("开始Ecs游戏");
        }
        get World() {
            return this.nowGame.world;
        }
        ClearGame() {
            this.nowGame && (this.nowGame.ClearGame(), this.nowGame.isDispose = !0, this.nowGame.Dispose(),
                i.Warn("清理Ecs游戏实体"));
        }
        DestoryGame() {
            this.nowGame && (this.nowGame.DesoryGame(), this.nowGame.isDispose = !0, this.nowGame.Dispose(),
                this.nowGame = null, i.Warn("销毁Ecs游戏"), this.isGameLoad = !1);
        }
        FixedUpdate() {
            this.isUpHaveFixedUpdate = !1, this.isGameLoad && (this.banUpdate || (this.nowFixedTime += o.TimeDeltaNoScale,
                this.nowFixedTime >= o.FixedTime && (this.nowFixedTime = this.nowFixedTime - o.FixedTime,
                    this.isUpHaveFixedUpdate = !0, this.nowfindex++, this.nowGame.FixedUpdate())));
        }
        Update() {
            this.isGameLoad && (this.banUpdate || this.nowGame.Update());
        }
        LateUpdate() {
            this.isGameLoad && (this.banUpdate || this.nowGame.LateUpdate());
        }
    }
    class s {
        static get IsIPhoneXScreen() {
            return 0 == this.screenRatio && (this.screenRatio = Laya.Browser.clientWidth / Laya.Browser.clientHeight),
                this.screenRatio > 1.8;
        }
        static get IS_KuaiShou() {
            return window.Platform == s.KUAISHOU;
        }
        static get IS_Native() {
            return !!window.conchConfig;
        }
        static get IS_Android() {
            return !!window.conchConfig && "Conch-android" == window.conchConfig.getOS();
        }
        static get IS_Ios() {
            return !!window.conchConfig && ("Conch-ios" == window.conchConfig.getOS() || void 0);
        }
        static get IS_WECHAT_PLATFORM() {
            return null != window.wx && "WECHAT" == window.Platform;
        }
        static get IS_FACEBOOK_PLATFORM() {
            return !0;
        }
        static get IS_TT_PLATFORM() {
            return null != window.tt || null != window.tt;
        }
        static get Tt() {
            return window.tt;
        }
        static get WX() {
            return window.wx;
        }
        static get qq() {
            return window.qq;
        }
        static get FaceBook() {
            return window.FBInstant;
        }
        static VibrateShort() {
            this.IS_WECHAT_PLATFORM && this.wx.vibrateShort();
        }
        static VibrateLong() {
            this.IS_WECHAT_PLATFORM && this.wx.vibrateLong();
        }
        static TriggerGC() { }
        static get Oppo() {
            return window.qg;
        }
        static get IS_OPPO_PLATFORM() {
            return window.Platform == s.OPPO;
        }
        static get IS_VIVO_PLATFORM() {
            return window.Platform == s.VIVO;
        }
        static get Vivo() {
            return window.qg;
        }
    }
    s.WECHAT = "WECHAT", s.OPPO = "OPPO", s.VIVO = "VIVO", s.H5 = "H5", s.QQ = "QQ",
        s.QQSPACE = "QQSPACE", s.JR = "JR", s.F4399 = "F4399", s.ANDROID = "ANDROID", s.IOS = "IOS",
        s.TT = "TT", s.KUAISHOU = "KUAISHOU", s.FBINSTANT = "FBINSTANT", s.wx = null, s.screenRatio = 0;
    class a {
        static get ProjectID() {
            let e = a.Platform;
            return e == s.WECHAT && (e = "wx"), e == s.KUAISHOU && (e = "ks"), e == s.TT && (e = "tt"),
                e == s.QQ && (e = "qq"), (e + "_" + a.ProjectCode).toLocaleLowerCase();
        }
    }
    a.v_release = window.v_release, a.v_releaseMark = window.v_releaseMark, a.v = window.projectVersion,
        a.httpServerPath = "",//http://192.168.1.165:8086
        a.httpResServerPath = window.httpResServerPath,
        a.configKey = "Config3", a.debugLevel = 2, a.useOnlyUpNetIP = window.useOnlyUpNetIP,
        a.useOnlyUpNetIPD = window.useOnlyUpNetIPD, a.useOnlyUp = !0, a.useOnlyUpNet = !1,
        a.useEditorLevel = !1, a.useEditorLevelSeed = "26_26|27", a.addOnePlayer = !0, a.AIPlayerNum = window.AIPlayerNum,
        a.IsHaveProp = !0, a.AutoRecord = !1, a.testprop = !1, a.Platform = window.Platform,
        a.IsInWebTest = window.IsInWebTest, a.IsGM = window.IsGM, a.IsGmFromSever = window.IsGmFromSever,
        a.isTestLog = window.isTestLog, a.isShowGM = !1, a.IsFreeVideo = !1, a.IsTryHeroSkin = !0,
        a.IsTest = !1, a.isGuidance = window.isGuidance, a.useRecord = !0, a.showAiInfo = !1,
        a.language = window.language, a.HeZuoFang = "", a.debugModule = "", a.appid = window.appid,
        a.GameLineSwitchKey = "GameLineSwitch", a.GameAuditSwitchKey = "GameAuditSwitchKey",
        a.MpCheckChannelKey = "MpCheckChannelKey", a.VersionKey = "Version", a.useGmCode = window.useGmCode,
        a.useCDKey = window.useCDKey, a.use2021NewYear = window.use2021NewYear, a.nowLineKey = !0,
        a.HongbaoGift = !0, a.isIpad = !1, a.ingameBtnHide = !1, a.ingameInfoHide = !1,
        a.banHideByCamera = !1, a.useRate = window.useRate, a.ProjectCode = "ylqs", a.ProjectSubCode = window.ProjectSubCode,
        a.ProjectOverseas = window.ProjectOverseas, a.A = "A", a.B = "B", a.vivoLineKey = "GameLineSwitch",
        a.vivoAuditKey = "GameAuditSwitch", a.sellGarbageSwitch = !0, a.DataProjectName = function () {
            let e = "";
            switch (a.Platform) {
                case s.WECHAT:
                    e = a.IsInWebTest ? "iog-test-" + a.ProjectCode : "iog-wx-" + a.ProjectCode;
                    break;

                case s.KUAISHOU:
                    e = "iog-ks-" + a.ProjectCode;
                    break;

                default:
                    e = "iog-" + a.Platform.toLocaleLowerCase() + "-" + a.ProjectCode;
            }
            return a.ProjectSubCode && (e += "-" + a.ProjectSubCode), e;
        }(), a.DataReportModuleSW = window.EnableDataReport, a.DataReportModule_DataHubVersion = 1,
        a.DataReportModule_LoghubUrl = ""//https://iog-datahub
        + (a.ProjectOverseas ? "-uk.eu-west-1" : ".cn-shanghai") + ".log.aliyuncs.com/logstores/" + a.DataProjectName + "-v" + a.DataReportModule_DataHubVersion + "/track",
        a.DataReportModule_AutoFlushDurationMs = 3e4, a.DataReportModule_OnlineDurationReportCDMs = 6e4,
        a.DataReportModule_MaxFlushConcurrentLogByteLen = 10240, a.DataReportModule_ReportCompress = !1,
        a.DataReportModule_GetOpenID_WX_URL = "",//https://1416341352848787.cn-shanghai.fc.aliyuncs.com/2016-08-15/proxy/IOG_OpenID.LATEST/WX_GetOpenID/
        a.LogModuleSW = !1, a.LogModule_ShowConsole = !0, a.LogModule_CollectConsoleContext = !0,
        a.LogModule_AutoReport = !0, a.LogModule_LogHubVersion = 1, a.LogModule_LoadLogHubConfig = !1,
        a.LogModule_LogHUbConfigPath = ""//https://loghub.cdn.data-eye.cn/
        + a.DataProjectName + "/",
        a.LogModule_LogHubServerPath = ""//https://iog-loghub
        + (a.ProjectOverseas ? "-uk.eu-west-1" : ".cn-shanghai") + ".log.aliyuncs.com/logstores/" + a.DataProjectName + "-v" + a.LogModule_LogHubVersion + "/track",
        a.LogModule_Test = !1, a.LogModule_LocalStorage = !1, a.LogModule_LocalStorage_AutoSave = -1,
        a.LogModule_ReportCompress = !1, a.SyncArchiveModuleSW = !1, a.SyncArchiveModule_HubVersion = 1,
        a.SyncArchiveModule_UploadServerPath = "" //https://iog-userarchive
        + (a.ProjectOverseas ? "-uk.eu-west-1" : ".cn-shanghai") + ".log.aliyuncs.com/logstores/" + a.DataProjectName + "-v" + a.LogModule_LogHubVersion + "/track",
        a.SyncArchiveModule_DownloadServerPath = "",//https://sh.fcapi.data-eye.cn/IOG_UserArchive/GetUserArchive
        a.SyncArchiveModule_Test = !1, a.SyncArchiveModule_DeleteServerPath = "";//https://sh.fcapi.data-eye.cn/IOG_UserArchive/DelUserArchive
    class r {
        static GetFairyGUI_Icon(e) {
            return "ui://InGameUI/" + e;
        }
        static GetIcon(e, t = ".png") {
            return "3DRes/Icon/" + e + t;
        }
        static GetPlayerIcon(e, t = ".jpg") {
            return "3DRes/PlayerIcon/" + e + t;
        }
        static GetPropIcon(e, t = ".png") {
            return "3DRes/PropIcon/" + e + t;
        }
        static GetSkinIcon(e, t = ".png") {
            return "3DRes/SkinIcon/" + e + t;
        }
        static GetItemIcon(e, t = ".png") {
            return "3DRes/Icon/Item/" + e + t;
        }
        static GetScene(e) {
            return "3DRes/EcsPrefabRes/Conventional/" + e + ".ls";
        }
        static GetSceneCdn(e) {
            return "3DRes/EcsPrefabRes/Conventional/" + e + ".ls";
        }
        static GetSceneNav(e) {
            return "3DRes/GameData/Scene/Nav" + e + ".json";
        }
        static GetSceneMapData(e) {
            return "3DRes/GameData/Scene/" + e + "Data.json";
        }
        static Get3DSkin(e) {
            let t = "1CDN/EcsPrefabRes/Conventional/" + e + ".lh";
            return a.IsInWebTest || (s.IS_WECHAT_PLATFORM || s.IS_TT_PLATFORM || a.Platform == s.QQ || a.Platform == s.OPPO || a.Platform == s.VIVO) && (t = window.httpResServerPath + "1CDN/EcsPrefabRes/Conventional/" + e + ".lh"),
                t;
        }
        static GetCardTexSkin(e) {
            return "3DRes/CarSkinTex/" + e + ".jpg";
        }
        static GetCardTexSkinIcon(e) {
            return "3DRes/CarSkinTex/" + e + ".png";
        }
        static GetSound(e) {
            let t = ".mp3", i = "3DRes/Sound/InGame/" + e + t;
            return window.conchConfig && (t = ".wav", "BGM" != e && "Cover" != e || (t = ".mp3"),
                i = "3DRes/Sound/InGame/" + e + t), i;
        }
        static GetBGM(e) {
            return "3DRes/Sound/BGM/" + e + ".mp3";
        }
        static GetLocalHeadIcon(e) {
            return "3DRes/WXIcon/" + e + ".jpg";
        }
    }
    r.localizationJsonData = "3DRes/GameData/LocalizationData.json", r.GameRuleData = "3DRes/GameData/GameRuleData.json",
        r.HeroData = "3DRes/GameData/HeroData.json", r.MapData = "3DRes/GameData/MapData.json",
        r.PropData = "3DRes/GameData/PropData.json", r.LotteryData = "3DRes/GameData/LotteryData.json",
        r.AIWayData = "3DRes/GameData/AIWayData.json", r.QuestData = "3DRes/GameData/QuestData.json",
        r.PlatformSettingData = "3DRes/GameData/PlatformSettingData.json", r.UserData = "3DRes/GameData/UserData.json",
        r.UserData2 = "3DRes/GameData/UserData2.json", r.PlayerNames_CN = "3DRes/GameData/PlayerNames_CN.json",
        r.PlayerNames_EN = "3DRes/GameData/PlayerNames_EN.json";
    class l {
        constructor() {
            this.ModuleName = "Base", this.isInitOver = !1;
        }
        Init() { }
        InitOver() {
            console.warn(this.ModuleName + "_初始化完毕"), this.isInitOver = !0;
        }
    }
    class h {
        constructor() {
            this.sortShowUIList = [], this.uis = [];
        }
        static Instance() {
            return h.instance || (h.instance = new h()), h.instance;
        }
        AddItem(e) {
            this.uis.push(e);
        }
        UI_Load(e) {
            for (let t = 0; t < this.uis.length; t++) this.uis[t].uiName == e && this.uis[t].Load();
        }
        UI_UnLoad(e) {
            for (let t = 0; t < this.uis.length; t++) this.uis[t].uiName == e && this.uis[t].UnLoad();
        }
        UI_Show(e) {
            for (let t = 0; t < this.uis.length; t++) this.uis[t].uiName == e && this.uis[t].Show();
        }
        UI_Hide(e) {
            for (let t = 0; t < this.uis.length; t++) this.uis[t].uiName == e && this.uis[t].Hide();
        }
        UI_ALLHide() {
            for (let e = 0; e < this.uis.length; e++) this.uis[e].Hide();
        }
        GetUI(e) {
            for (let t = 0; t < this.uis.length; t++) if (this.uis[t].uiName == e) return this.uis[t];
        }
        CreatUIList(e) {
            this.uis = [], this.GetSubList(e), this.uis = this.uis.reverse();
            for (let e = 0; e < this.uis.length; e++) this.uis[e].order = e;
        }
        GetSubList(e) {
            for (let t = 0; t < e.subUIs.length; t++) this.GetSubList(e.subUIs[t]), this.uis.push(e.subUIs[t]);
        }
        GetNowTopUIName() {
            let e = this.GetNowTopUI();
            return null != e ? e.uiName : "";
        }
        GetNowTopUI() {
            for (let e = 0; e < this.uis.length; e++) if (this.uis[e].isShow && this.uis[e].jointOrder) return this.uis[e];
            return null;
        }
        AddSortFun(e, t, i) {
            let o = new d();
            o.byUIName = e, o.target = t, o.fun = i, this.sortShowUIList.push(o);
        }
        Update() {
            if (this.sortShowUIList.length > 0) {
                let e = this.GetNowTopUIName(), t = this.sortShowUIList[0];
                e == t.byUIName && (t.fun.call(t.target), this.sortShowUIList.shift());
            }
        }
    }
    class d { }
    class m { }
    var c, u, p, g, I, C, y, _, f = Laya.Loader;
    class S extends l {
        constructor() {
            super(...arguments), this.ModuleName = "资源管理模块", this.spinesLoaders = [];
        }
        Init() {
            S.Instance = this, super.Init(), this.InitOver();
        }
        StartLoad(e, t = null, i = null, o = null, n = null, s = "Default") {
            this.AddAndStartLoadSpine(e), e.StartLoad(t, i, o, n, s);
        }
        SynLoad(e, t = null, i = null, o = null, n = null, s = "Default") {
            this.AddAndStartLoadSpine(e), e.StartLoad(t, i, o, n, s, !0);
        }
        Clear() {
            Laya.loader.offAll();
        }
        GetLoader() {
            return f;
        }
        GetJson(e) {
            return f.getRes(e);
        }
        GetImage(e) {
            return f.getRes(e);
        }
        GetSound(e) {
            return f.getRes(e);
        }
        GetAtlas(e) {
            return f.getAtlas(e);
        }
        Get3DRes(e) {
            return f.getRes(e);
        }
        GetTex2d(e) {
            return f.getRes(e);
        }
        GetPrefab(e) {
            let t = new Laya.Prefab();
            return t.json = f.getRes(e).json, t;
        }
        IsSpineExit(e) {
            for (let t = 0; t < this.spinesLoaders.length; t++) if (this.spinesLoaders[t].packName == e.packName) return !0;
            return !1;
        }
        AddAndStartLoadSpine(e) {
            if (e.spines.length > 0) for (let t = e.spines.length - 1; t >= 0; t--) this.IsSpineExit(e.spines[t]) ? e.spines.splice(t, 1) : (this.spinesLoaders.push(e.spines[t]),
                e.spines[t].isInsideMode ? e.spines[t].StartLoad2() : e.spines[t].StartLoad());
        }
        GetSpine(e) {
            for (let t = 0; t < this.spinesLoaders.length; t++) if (this.spinesLoaders[t].packName == e) return this.spinesLoaders[t];
            return null;
        }
        ClearAllSpine() {
            for (let e = 0; e < this.spinesLoaders.length; e++) this.spinesLoaders[e].Destory();
            this.spinesLoaders = null;
        }
    }
    class w extends Laya.Script {
        constructor() {
            super(...arguments), this.subUIs = [], this.uiName = "", this.jointOrder = !0, this.isShow = !1,
                this.order = 0, this.uiEtimer = [];
        }
        onAwake() {
            this.InitSubUI();
        }
        AddSubUI(e) {
            let t = e.owner;
            this.owner.addChild(e.owner), t.top = 0, t.bottom = 0, t.left = 0, t.right = 0,
                t.mouseEnabled = !0, t.mouseThrough = !0, this.subUIs.push(e);
        }
        CreatView(e) {
            let t = S.Instance.GetPrefab(e);
            return null == t ? null : this.CreatViewByPrefab(t);
        }
        CreatViewByPrefab(e) {
            let t = e.create();
            return this.owner.addChild(t), t;
        }
        CreatFGUIView(e, t) {
            let i = fairygui.UIPackage.createObject(e, t);
            return fairygui.GRoot.inst.addChild(i), i.sortingOrder = 1e4 - this.order, i.setSize(fairygui.GRoot.inst.width, fairygui.GRoot.inst.height),
                i;
        }
        CreatFGUIViewByView(e) {
            return fairygui.GRoot.inst.addChild(e), e.sortingOrder = 1e4 - this.order, e.setSize(fairygui.GRoot.inst.width, fairygui.GRoot.inst.height),
                e;
        }
        ShowUI(e) {
            h.Instance().UI_Show(e);
        }
        HideUI(e) {
            h.Instance().UI_Hide(e);
        }
        LoadUI(e) {
            h.Instance().UI_Load(e);
        }
        UnLoadUI(e) {
            h.Instance().UI_UnLoad(e);
        }
        InitSubUI() { }
        Show() {
            this.uiEtimer = [], this.isShow = !0;
        }
        Hide() {
            this.uiEtimer = [], this.isShow = !1;
        }
        AddTimerCall(e, t, i) {
            let o = new m();
            o.time = e, o.target = t, o.fun = i, this.uiEtimer.push(o);
        }
        DealTimerUpdate() {
            for (let e = 0; e < this.uiEtimer.length; e++) this.uiEtimer[e].time -= o.TimeDeltaNoScale,
                this.uiEtimer[e].time <= 0 && (this.uiEtimer[e].fun.call(this.uiEtimer[e].target),
                    this.uiEtimer.splice(e, 1));
        }
    }
    class L extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "CoverUI");
        }
        onConstruct() {
            this.m_c1 = this.getControllerAt(0),
                this.m_Bg = this.getChildAt(0),
                this.m_n187 = this.getChildAt(1),
                this.m_TouchArea = this.getChildAt(2),
                this.m_n167 = this.getChildAt(3),
                this.m_settingBtn = this.getChildAt(4),
                this.m_btn_skin = this.getChildAt(5),
                this.m_btn_shop = this.getChildAt(6),
                this.m_btn_addDesktop = this.getChildAt(7),
                this.m_btn_NewPlayerBox = this.getChildAt(8),
                this.m_btn_SignUI = this.getChildAt(9),
                this.m_btn_rankWorld = this.getChildAt(10),
                this.m_btn_rankFriend = this.getChildAt(11),
                this.m_n189 = this.getChildAt(12);
                this.m_iBtn = this.getChildAt(13);
        }
    }
    L.URL = "ui://lcl1uligvwu5149";
    class v extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "SetUI");
        }
        onConstruct() {
            this.m_c_p = this.getControllerAt(0), this.m_c_type_music = this.getControllerAt(1),
                this.m_c_type_shake = this.getControllerAt(2), this.m_IsPause = this.getControllerAt(3),
                this.m_c1 = this.getControllerAt(4), this.m_Bg = this.getChildAt(0), this.m_n180 = this.getChildAt(1),
                this.m_n192 = this.getChildAt(2), this.m_n198 = this.getChildAt(3), this.m_n202 = this.getChildAt(4),
                this.m_n203 = this.getChildAt(5), this.m_n196 = this.getChildAt(6), this.m_btn_close = this.getChildAt(7),
                this.m_n172 = this.getChildAt(8), this.m_n173 = this.getChildAt(9), this.m_btn_shake = this.getChildAt(10),
                this.m_btn_music = this.getChildAt(11), this.m_btn_gm = this.getChildAt(12), this.m_n185 = this.getChildAt(13),
                this.m_n186 = this.getChildAt(14), this.m_btn_go = this.getChildAt(15), this.m_btn_cover = this.getChildAt(16),
                this.m_n193 = this.getChildAt(17), this.m_n200 = this.getChildAt(18), this.m_btn_zc = this.getChildAt(19),
                this.m_n201 = this.getChildAt(20), this.m_n191 = this.getChildAt(21), this.m_t0 = this.getTransitionAt(0),
                this.m_t1 = this.getTransitionAt(1);
        }
    }
    v.URL = "ui://lcl1uligpy0n3y3lg";
    class A extends l {
        constructor() {
            super(...arguments), this.ModuleName = "声音模块", this.isMusicOn = !0, this.isSoundOn = !0,
                this.isVibratesOn = !0, this.nowMusic = "", this.sounds = [], this.music = null,
                this.isMusicPlaying = !1, this.musicFadeSpeed = 0, this.onceTime = 0, this.time = 0,
                this.playtime = 0;
        }
        Init() {
            if (A.Instance = this, super.Init(), "HasSave" != Laya.LocalStorage.getItem("AudioSet") && (Laya.LocalStorage.setItem("AudioSet", "HasSave"),
                Laya.LocalStorage.setItem("Music", "true"), Laya.LocalStorage.setItem("Sound", "true"),
                Laya.LocalStorage.setItem("VibratesOn", "true")), null == Laya.LocalStorage.getItem("Music") && Laya.LocalStorage.setItem("Music", "true"),
                null == Laya.LocalStorage.getItem("Sound") && Laya.LocalStorage.setItem("Sound", "true"),
                null == Laya.LocalStorage.getItem("VibratesOn") && Laya.LocalStorage.setItem("VibratesOn", "true"),
                this.isMusicOn = "true" == Laya.LocalStorage.getItem("Music"), this.isSoundOn = "true" == Laya.LocalStorage.getItem("Sound"),
                this.isVibratesOn = "true" == Laya.LocalStorage.getItem("VibratesOn"), this.FreshAudioSet(),
                this.InitOver(), s.IS_WECHAT_PLATFORM) {
                s.WX.onShow(function () { });
            }
            Laya.timer.frameLoop(1, this, this.update);
        }
        MusicFade(e, t) {
            this.musicFadeSpeed = t, Laya.SoundManager.setMusicVolume(e);
        }
        update() {
            this.time += o.TimeDeltaNoScale, this.time > 1e4 && (this.time = 0), 0 != this.musicFadeSpeed && (this.musicFadeSpeed > 0 ? Laya.SoundManager.musicVolume < 1 ? Laya.SoundManager.setMusicVolume(Math.min(1, Laya.SoundManager.musicVolume + this.musicFadeSpeed * o.TimeDeltaNoScale)) : this.musicFadeSpeed = 0 : Laya.SoundManager.musicVolume > 0 ? Laya.SoundManager.setMusicVolume(Math.max(0, Laya.SoundManager.musicVolume + this.musicFadeSpeed * o.TimeDeltaNoScale)) : (this.musicFadeSpeed = 0,
                Laya.SoundManager.musicVolume = 1, this.StopMusic()));
        }
        FreshAudioSet() {
            this.isSoundOn ? Laya.SoundManager.soundMuted = !1 : Laya.SoundManager.soundMuted = !0,
                this.isMusicOn ? (Laya.SoundManager.musicMuted = !1, this.PlayMusicAgain()) : Laya.SoundManager.musicMuted = !0;
        }
        SetVibrates(e) {
            e ? Laya.LocalStorage.setItem("VibratesOn", "true") : Laya.LocalStorage.setItem("VibratesOn", "false"),
                this.isVibratesOn = e;
        }
        SetSound(e) {
            e ? Laya.LocalStorage.setItem("Sound", "true") : Laya.LocalStorage.setItem("Sound", "false"),
                this.isSoundOn = e, this.FreshAudioSet();
        }
        SetMusic(e) {
            e ? Laya.LocalStorage.setItem("Music", "true") : Laya.LocalStorage.setItem("Music", "false"),
                this.isMusicOn = e, this.FreshAudioSet();
        }
        SetALL(e) {
            this.SetSound(e), this.SetMusic(e);
        }
        PlayOnce(e, t = 1, i = 0) {
            if (this.isSoundOn) if (0 == i) {
                Laya.SoundManager.playSound(e, 1);
            } else Laya.timer.once(1e3 * i, this, function () {
                Laya.SoundManager.playSound(e, 1);
            });
        }
        PlayLoop(e, t = !1) {
            this.isSoundOn && Laya.SoundManager.playSound(e, 0);
        }
        OptimizePlayOnce(e, t = 1) {
            this.isSoundOn && this.time - this.onceTime > .1 && (this.onceTime = this.time,
                Laya.SoundManager.playSound(e, 1));
        }
        OptimizePlayOnceDelay(e, t) {
            let i = this;
            Laya.timer.once(1e3 * t, this, function () {
                i.OptimizePlayOnce(e);
            });
        }
        ClearItemByAudioClip(e) {
            if (this.sounds.length > 0) for (let t = this.sounds.length - 1; t >= 0; t--) this.sounds[t].audioClip == e && this.sounds.splice(t, 1);
        }
        Stop(e) {
            Laya.SoundManager.stopSound(e);
        }
        PlayMusic(e) {
            this.isMusicOn && (i.Warn("播放音乐"), this.StopMusic(), Laya.SoundManager.destroySound(this.nowMusic),
                Laya.SoundManager.playMusic(e)), this.nowMusic = e, this.isMusicPlaying = !0, Laya.SoundManager.setMusicVolume(1);
        }
        PlayMusicByLoad(e) {
            let t = this;
            this.isMusicOn && Laya.loader.create(e, Laya.Handler.create(this, function () {
                i.Warn("加载成功", e), Laya.SoundManager.playMusic(e), Laya.SoundManager.musicMuted = !0,
                    Laya.timer.once(1e3, this, function () {
                        t.FreshAudioSet();
                    });
            })), this.nowMusic = e, this.isMusicPlaying = !0;
        }
        PlayMusicAgain() {
            "" != this.nowMusic && (this.isMusicOn && (i.Warn("重新播放音乐"), this.PlayMusic(this.nowMusic)),
                this.isMusicPlaying = !0);
        }
        StopMusic() {
            try {
                s.IS_WECHAT_PLATFORM && this.WXStopMusic(), Laya.SoundManager.stopMusic(), this.isMusicPlaying = !1;
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error("StopMusic error:" + e);
            }
        }
        StopAll() {
            try {
                s.IS_WECHAT_PLATFORM && this.WXStopMusic(), Laya.SoundManager.stopAllSound(), this.isMusicPlaying = !1;
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error("StopAll error:" + e);
            }
        }
        CreatSound(e) {
            var t = Laya.Pool.getItem(e);
            if (null == t) {
                t = s.WX.createInnerAudioContext(), this.sounds.push(t), t.src = e;
                let i = this;
                t.onEnded(() => {
                    i.ClearItemByAudioClip(t);
                });
            }
            return t;
        }
        WXPlayMusic(e) {
            null != this.innerAuioContext && (this.innerAuioContext.stop(), this.innerAuioContext.destroy()),
                this.innerAuioContext = s.WX.createInnerAudioContext(), this.innerAuioContext.autoplay = !0,
                this.innerAuioContext.src = a.httpResServerPath + e, this.innerAuioContext.loop = !0,
                this.innerAuioContext.play();
        }
        WXStopMusic() {
            null != this.innerAuioContext && (this.innerAuioContext.stop(), this.innerAuioContext.destroy());
        }
    }
    class U {
        static get _Deflate() {
            return Zlib.Deflate;
        }
        static get _Inflate() {
            return Zlib.Inflate;
        }
        static get CompressionType_Deflate_None() {
            return U._Deflate.CompressionType.NONE;
        }
        static get CompressionType_Deflate_Fixed() {
            return U._Deflate.CompressionType.FIXED;
        }
        static get CompressionType_Deflate_DYNAMIC() {
            return U._Deflate.CompressionType.DYNAMIC;
        }
        static Deflate(e, t = U._Deflate.CompressionType.DYNAMIC) {
            return new U._Deflate(e, {
                compressionType: t
            }).compress();
        }
        static Inflate(e) {
            return new U._Inflate(e).decompress();
        }
        static StringToUint8Array(e) {
            for (var t = [], i = 0, o = e.length; i < o; ++i) t.push(e.charCodeAt(i));
            return new Uint8Array(t);
        }
        static Uint8ArrayToString(e) {
            for (var t = "", i = 0; i < e.length; i++) t += String.fromCharCode(e[i]);
            return t;
        }
    }
    class P {
        static Adapter(e, t) {
            for (; e.dataVersion < t;) {
                let t = e.dataVersion + 1;
                (e = P.AdapterDeal(e, t)).dataVersion = t;
            }
            return e;
        }
        static AdapterDeal(e, t) {
            switch (console.log("数据仓库适配处理", t), t) {
                case 1:
                    return P.AdapterDeal_1(e);

                case 2:
                    return P.AdapterDeal_2(e);

                default:
                    return console.error("未找到对应的数据仓库适配器", t), e;
            }
        }
        static AdapterDeal_1(e) {
            return e.logQueue = [], e;
        }
        static AdapterDeal_2(e) {
            return e.region = "", e;
        }
    }
    class G {
        constructor(e, t, i) {
            this._cv = "0.0.0", this._sv = "0.0.0", this._uid = "", this._sid = 0, this._e = "",
                this._ts = 0, this._sn = 0, this._d = "", this._e = e, this._ts = D.GetNowTS(),
                this._sn = ++G.SN, this.__forceFlush = t, this.__overwrite = i;
        }
        ToJson() {
            let e = {}, t = {}, i = Object.keys(this);
            for (let o = 0; o < i.length; o++) {
                let n = i[o], s = this[n];
                -1 == n.indexOf("__") && null != s && "function" != typeof s && (-1 == n.indexOf("_") ? t[n] = s : e[n] = s);
            }
            return e._d = t, e;
        }
    }
    G.SN = 0;
    class T {
        constructor() {
            this.projectID = "", this.openID = "", this.logs = [], this.tags = {};
        }
        ToJson() {
            return {
                __topic__: this.projectID,
                __source__: this.openID,
                __logs__: this.logs,
                __tags__: this.tags
            };
        }
    }
    class x {
        constructor(e) {
            this.dataVersion = e, this.dataSaveTS = 0, this.openID = "", this.sessionID = 0,
                this.logQueue = [], this.hasRegister = !1, this.region = "", this.hasSystemInfo = !1;
        }
    }
    class D extends l {
        constructor() {
            super(...arguments), this.ModuleName = "数据上报模块", this.enabled = !1, this.isInShow = !0,
                this.dataHubLockFlag = !1, this.dataHubFlushCursor = -1, this.forceFlushFlag = !1,
                this.lastFlushTS = 0, this.lastResportOnlineDurationTS = 0, this.loadResStartTime = {};
        }
        Init() {
            D.Instance = this, super.Init(), this.InitOver(), a.DataReportModuleSW ? this.InitPlatform() : console.warn("数据上报功能未启用!");
        }
        InitPlatform() {
            if (this.lastResportOnlineDurationTS = D.GetNowTS(), a.IsInWebTest) this.enabled = !1; else {
                switch (a.Platform) {
                    case s.WECHAT:
                        this.enabled = !0, this.InitPlatform_WX();
                        break;

                    case s.QQ:
                        this.enabled = !0, this.InitPlatform_QQ();
                        break;

                    case s.VIVO:
                    case s.OPPO:
                        break;

                    case s.TT:
                        this.InitPlatform_TT();
                        break;

                    case s.ANDROID:
                        this.enabled = !0, this.InitPlatform_ANDROID();
                        break;

                    case s.IOS:
                        this.InitPlatform_IOS();
                        break;

                    default:
                        this.enabled = !1, console.warn("平台暂未实现");
                }
                this.enabled ? this.Load() : console.warn("数据上报功能由于平台原因未启用!"), console.log("开启数据统计:" + a.Platform),
                    this.IsNative_Android() && (a.Platform = s.ANDROID), this.IsNative_Ios() && (a.Platform = s.IOS),
                    Laya.timer.loop(1e3, this, function () {
                        try {
                            D.Instance.Update();
                        } catch (e) {
                            e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                            console.error(e);
                        }
                    });
            }
        }
        get nowPlatform() {
            let e = window.wx;
            return a.Platform == s.QQ ? e = window.qq : a.Platform == s.WECHAT ? e = window.wx : a.Platform == s.OPPO ? e = window.qg : a.Platform == s.VIVO ? e = window.qg : a.Platform == s.TT && (e = window.tt),
                e;
        }
        InitPlatform_WX() {
            // this.nowPlatform.onShow(() => this.OnShow()), this.nowPlatform.onHide(() => this.OnHide());
        }
        InitPlatform_QQ() {
            // this.nowPlatform.onShow(() => this.OnShow()), this.nowPlatform.onHide(() => this.OnHide());
        }
        InitPlatform_VIVO() {
            // this.nowPlatform.onShow(() => this.OnShow()), this.nowPlatform.onHide(() => this.OnHide());
        }
        InitPlatform_OPPO() {
            // this.nowPlatform.onShow(() => this.OnShow()), this.nowPlatform.onHide(() => this.OnHide());
        }
        InitPlatform_TT() {
            // this.nowPlatform.onShow(() => this.OnShow()), this.nowPlatform.onHide(() => this.OnHide());
        }
        InitPlatform_ANDROID() {
            let e = this;
            window.nativeCallJs_onShow_CallBack = function () {
                e.OnShow();
            }, window.nativeCallJs_onHide_CallBack = function () {
                e.OnHide(), console.log("nativeCallJs_onHide_CallBack data");
            }, window.onLoadVideoErr_CallBack = function (e, t) {
                D.Instance.Report_AD_Video_LoadFail(e, t);
            }, window.onLoadBannerErr_CallBack = function (e, t) {
                D.Instance.Report_AD_Banner_LoadFail(e, t);
            }, window.onInterstitialAdLoadErr_CallBack = function (e, t) {
                D.Instance.Report_AD_Interstitial_LoadFail(e, t);
            };
        }
        InitPlatform_IOS() {
            this.InitPlatform_ANDROID();
        }
        IsNative_Android() {
            if (!window.conchConfig) return !1;
            if ("Conch-android" == window.conchConfig.getOS()) return !0;
        }
        IsNative_Ios() {
            if (!window.conchConfig) return !1;
            if ("Conch-ios" == window.conchConfig.getOS()) return !0;
        }
        WX_InitUserInfo(e, t = 3, o = null, n = null) {
            if (this.enabled) try {
                if (this.datahub.openID) o && o(this.datahub.openID); else {
                    let r = this;
                    if (--t < 0) return void (n && n());
                    let l = function (e) {
                        e ? (console.log("成功获取OpenID:", e), D.Instance.InitUserInfo(e), o && o(e)) : h("[ERROR] OpenID Is Null");
                    }, h = function (i) {
                        console.error(i), Laya.timer.once(3e3, r, function () {
                            r.WX_InitUserInfo(e, t);
                        });
                    };
                    s.WX.login({
                        success: t => {
                            i.Warn("Wechat登录成功", t);
                            let o = t.code, n = a.DataReportModule_GetOpenID_WX_URL, s = JSON.stringify({
                                appid: e,
                                code: o
                            });
                            console.log("请求获取OpenID:", n, s);
                            let r = new Laya.HttpRequest();
                            r.on(Laya.Event.COMPLETE, this, function (e) {
                                console.log(JSON.stringify(e)), e.status ? l(e.data) : h("[ERROR] " + JSON.stringify(e));
                            }), r.on(Laya.Event.ERROR, this, function (e) {
                                h("[ERROR] " + JSON.stringify(e));
                            }), r.send(n, s, "post", "json", ["Content-Type", "application/json"]);
                        },
                        fail: () => {
                            h("[ERROR] WX login Fail!");
                        }
                    });
                }
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e);
            }
        }
        static GetNowTS() {
            return Date.now();
        }
        encodeDataHub() {
            return JSON.stringify(this.datahub);
        }
        decodeDataHub(e) {
            return JSON.parse(e);
        }
        Load() {
            let e = Laya.LocalStorage.getItem(D.Config_LocalStorageName);
            e ? (this.datahub = this.decodeDataHub(e), this.datahub = P.Adapter(this.datahub, D.Config_LocalStorageVersion),
                this.datahub.sessionID++, this.Save()) : (this.datahub = new x(a.DataReportModule_DataHubVersion),
                    this.Save()), i.Warn(this.datahub);
        }
        Save() {
            this.datahub.dataSaveTS = D.GetNowTS(), this.datahub.dataVersion = a.DataReportModule_DataHubVersion,
                Laya.LocalStorage.setItem(D.Config_LocalStorageName, this.encodeDataHub());
        }
        InitUserInfo(e) {
            this.enabled && (this.datahub.openID = e, this.Save());
        }
        Update() {
            if (this.enabled && (this.isInShow && this.Report_OnlineDuration(!1), !this.dataHubLockFlag && this.datahub.openID)) {
                let e = D.GetNowTS();
                if (this.datahub.logQueue.length > 0) {
                    if (e > this.lastFlushTS + a.DataReportModule_AutoFlushDurationMs && (this.lastFlushTS = e,
                        this.forceFlushFlag = !0), this.forceFlushFlag) {
                        this.dataHubLockFlag = !0, this.forceFlushFlag = !1;
                        let e = new T();
                        e.projectID = a.DataProjectName, e.openID = this.datahub.openID, e.tags = {}, e.tags.v = D.Config_SdkVersion,
                            this.dataHubFlushCursor = 0;
                        let t = a.DataReportModule_MaxFlushConcurrentLogByteLen;
                        for (let i = 0; i < this.datahub.logQueue.length; i++) {
                            this.dataHubFlushCursor++;
                            let o = JSON.parse(JSON.stringify(this.datahub.logQueue[i]));
                            o._uid = this.datahub.openID, o._d = JSON.stringify(o._d);
                            let n = Object.keys(o);
                            for (let e = 0; e < n.length; e++) o[n[e]] += "";
                            if (e.logs.push(o), (t -= this.getStrByteLen(JSON.stringify(o))) <= 0) break;
                        }
                        let i = this;
                        this.SendData(e, 2, function () {
                            -1 != i.dataHubFlushCursor && (i.dataHubLockFlag = !1, i.forceFlushFlag = t <= 0,
                                i.datahub.logQueue = i.datahub.logQueue.slice(i.dataHubFlushCursor), i.Save(), i.dataHubFlushCursor = -1);
                        }, function (e) {
                            i.dataHubFlushCursor = -1, i.dataHubLockFlag = !1, console.log("数据上报失败!", e);
                        });
                    }
                } else this.lastFlushTS = e;
            }
        }
        OnHide() {
            this.isInShow = !1;
            try {
                this.Report_OnlineDuration(!0), this.forceFlushFlag = !0, this.Update();
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e);
            }
        }
        OnShow() {
            this.isInShow = !0;
            try {
                this.lastResportOnlineDurationTS = D.GetNowTS();
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e);
            }
        }
        ReportData(e) {
            if (this.enabled) try {
                if (e._cv = a.v, e._sv = D.Config_SdkVersion, e._sid = this.datahub.sessionID, e.__overwrite) for (let t = 0; t < this.datahub.logQueue.length; t++) this.datahub.logQueue[t]._e == e._e && (this.datahub.logQueue.splice(t, 1),
                    t--);
                this.datahub.logQueue.push(e.ToJson()), this.Save(), e.__forceFlush && (this.forceFlushFlag = !0);
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e);
            }
        }
        static _xhr_holder_delele(e) {
            var t = D._xhr_holder, i = t.indexOf(e);
            i >= 0 && (t[i] = t[t.length - 1], t.pop());
        }
        SendData(e, t = 2, i, o) {
            t--;
            let n = JSON.stringify(e.ToJson()), s = this, r = function () {
                t > 0 && s.SendData(e, t, i, o);
            }, l = new Laya.HttpRequest();
            D._xhr_holder.push(l), l.on(Laya.Event.COMPLETE, this, function (e) {
                try {
                    "" == e ? i(e) : o("[ERROR] " + JSON.stringify(e));
                } catch (t) {
                    t = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(t);
                    o("[ERROR] " + JSON.stringify(e));
                } finally {
                    D._xhr_holder_delele(l);
                }
            }), l.on(Laya.Event.ERROR, this, function (e) {
                D._xhr_holder_delele(l), o("[ERROR] " + JSON.stringify(e)), r(), t <= 0 && o && o(JSON.stringify(e));
            });
            let h, d = [];
            if (d.push("x-log-apiversion", "0.6.0"), d.push("x-log-bodyrawsize", "" + this.getStrByteLen(n)),
                a.DataReportModule_ReportCompress && t > 0) {
                d.push("Content-Type", "application/octet-stream"), d.push("x-log-compresstype", "deflate");
                try {
                    h = U.Deflate(U.StringToUint8Array(this.ch2Unicode(n)));
                } catch (e) {
                    e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                    return console.warn("压缩出错", e), void r();
                }
            } else d.push("Content-Type", "application/json"), h = n;
            console.log("dataReport:" + n), l.send(a.DataReportModule_LoghubUrl, h, "post", "text", d);
        }
        ch2Unicode(e) {
            if (e) {
                for (var t = "", i = 0; i < e.length; i++) {
                    var o = e.charAt(i);
                    /[\u4e00-\u9fa5]/.test(o) ? t += "\\u" + o.charCodeAt(0).toString(16) : t += o;
                }
                return t;
            }
        }
        getStrByteLen(e) {
            for (var t = 0, i = e.length, o = -1, n = 0; n < i; n++) t += (o = e.charCodeAt(n)) >= 0 && o <= 128 ? 1 : 2;
            return t;
        }
        Report_CustomEvent(e, t = null) {
            console.log("测试", e);
            try {
                this.ReportData(new b(e, null != t ? t : ""));
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e);
            }
        }
        Report_UserAttr(e) {
            try {
                this.ReportData(new R(e));
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e);
            }
        }
        Report_Register(e, t = "", i = "", o = "", n = "") {
            this.enabled && (this.datahub.hasRegister || (this.datahub.hasRegister = !0, this.ReportData(new N(e, t, i, o, n))));
        }
        Report_Login(e, t = "", i = "", o = "", n = "") {
            this.enabled && (i = i || "", o = o || "", n = n || "", this.datahub.hasRegister || this.Report_Register(e, t, i, o, n),
                this.ReportData(new M(e, t, i, o, n)));
        }
        IsNeedReport_SystemInfo() {
            return !!this.enabled && 0 == this.datahub.hasSystemInfo;
        }
        Report_SystemInfo(e, t = "Unknow", i = "Unknow", o = "Unknow", n = -1, s = "Unkown", a = "Unkown", r = -1, l = -1, h = -1, d = -1, m = -1) {
            this.enabled && (this.datahub.hasSystemInfo = !0, this.ReportData(new O(e, t, i, o, n, s, a, r, l, h, d, m)));
        }
        IsNeedReport_Region() {
            return !!this.enabled && "" == this.datahub.region;
        }
        Report_Region(e, t = "Unknow") {
            if (this.enabled) try {
                this.datahub.region = e + "|" + t, this.ReportData(new k(this.datahub.region));
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.warn("Report_Region Error", e);
            }
        }
        ANDROID__Report_SystemInfo(e) {
            this.WX_Report_SystemInfo(e);
        }
        WX_Report_SystemInfo(e) {
            this.enabled && ("ios" == e.platform && (-1 != e.model.indexOf("iPhone 6") || -1 != e.model.indexOf("iPhone 5") ? e.benchmarkLevel = 0 : e.benchmarkLevel = 20),
                this.Report_SystemInfo(e.platform, e.system, e.version, e.sdkVersion, e.benchmarkLevel, e.brand, e.model, e.pixelRatio, e.screenWidth, e.screenHeight, e.windowWidth, e.windowHeight));
        }
        QQ_Report_SystemInfo(e) {
            this.enabled && ("ios" == e.platform && (-1 != e.model.indexOf("iPhone 6") || -1 != e.model.indexOf("iPhone 5") ? e.benchmarkLevel = 0 : e.benchmarkLevel = 20),
                this.Report_SystemInfo(e.platform, e.system, e.version, e.SDKVersion, e.benchmarkLevel, e.brand, e.model, e.pixelRatio, e.screenWidth, e.screenHeight, e.windowWidth, e.windowHeight));
        }
        Report_MemoryWarning(e) {
            this.ReportData(new E(e));
        }
        WX_Report_MemoryWarning(e) {
            let t = 15;
            e && e.level && (t = e.level), this.Report_MemoryWarning(t);
        }
        Report_OnlineDuration(e) {
            if (!this.enabled) return;
            let t = D.GetNowTS();
            if (e || t > this.lastResportOnlineDurationTS + a.DataReportModule_OnlineDurationReportCDMs) {
                let e = Math.max(0, Math.min(a.DataReportModule_OnlineDurationReportCDMs, t - this.lastResportOnlineDurationTS));
                this.lastResportOnlineDurationTS = t;
                try {
                    if (!this.dataHubLockFlag && this.datahub.logQueue.length > 0) {
                        let t = this.datahub.logQueue[this.datahub.logQueue.length - 1];
                        if (t._e == c.OnlineDuration) {
                            return t._d.duration += e, void this.Save();
                        }
                    }
                    this.ReportData(new B(e));
                } catch (e) {
                    e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                    console.error(e);
                }
            }
        }
        Report_AD_Video_Load(e) {
            this.ReportData(new V(e));
        }
        Report_AD_Video_LoadFail(e, t) {
            this.ReportData(new H(e, JSON.stringify(t)));
        }
        Report_AD_Video_Play(e) {
            this.ReportData(new F(e));
        }
        Report_AD_Video_Giveup(e) {
            this.ReportData(new W(e));
        }
        Report_AD_Video_Reward(e) {
            this.ReportData(new z(e));
        }
        Report_AD_Video_Close(e) {
            this.ReportData(new j(e));
        }
        Report_AD_Banner_Load(e) { }
        Report_AD_Banner_LoadSucc(e) {
            this.ReportData(new K(e));
        }
        Report_AD_Banner_LoadFail(e, t) {
            this.ReportData(new J(e, JSON.stringify(t)));
        }
        Report_AD_Interstitial_Load(e) {
            try {
                if (!this.dataHubLockFlag && this.datahub.logQueue.length > 0) {
                    let t = this.datahub.logQueue[this.datahub.logQueue.length - 1];
                    if (t._e == c.AD_Interstitial_Load) {
                        let i = t;
                        if (i._d.pos == e) return i._d.count++, void this.Save();
                    }
                }
                this.ReportData(new Y(e));
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e);
            }
        }
        Report_AD_Interstitial_LoadSucc(e) {
            this.ReportData(new X(e));
        }
        Report_AD_Interstitial_LoadFail(e, t) {
            this.ReportData(new q(e, JSON.stringify(t)));
        }
        Report_AD_Interstitial_Close(e) {
            this.ReportData(new Z(e));
        }
        Report_AD_Grid_Load(e) {
            try {
                if (!this.dataHubLockFlag && this.datahub.logQueue.length > 0) {
                    let t = this.datahub.logQueue[this.datahub.logQueue.length - 1];
                    if (t._e == c.AD_Grid_Load) {
                        let i = t;
                        if (i._d.pos == e) return i._d.count++, void this.Save();
                    }
                }
                this.ReportData(new Q(e));
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e);
            }
        }
        Report_AD_Grid_LoadSucc(e) {
            this.ReportData(new $(e));
        }
        Report_AD_Grid_LoadFail(e, t) {
            this.ReportData(new ee(e, JSON.stringify(t)));
        }
        Report_AD_Custom_Load(e) {
            try {
                if (!this.dataHubLockFlag && this.datahub.logQueue.length > 0) {
                    let t = this.datahub.logQueue[this.datahub.logQueue.length - 1];
                    if (t._e == c.AD_Custom_Load) {
                        let i = t;
                        if (i._d.pos == e) return i._d.count++, void this.Save();
                    }
                }
                this.ReportData(new te(e));
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e);
            }
        }
        Report_AD_Custom_LoadSucc(e) {
            this.ReportData(new ie(e));
        }
        Report_AD_Custom_LoadFail(e, t) {
            this.ReportData(new oe(e, JSON.stringify(t)));
        }
        Report_Share_Call(e) {
            this.ReportData(new ne(e));
        }
        Report_Share_Reward(e) {
            this.ReportData(new se(e));
        }
        Report_Extension_Click(e, t, i) {
            try {
                if (!this.dataHubLockFlag && this.datahub.logQueue.length > 0) {
                    let e = this.datahub.logQueue[this.datahub.logQueue.length - 1];
                    if (e._e == c.Extension_Click) {
                        let i = e;
                        if (i._d.appid == t) return i._d.count++, void this.Save();
                    }
                }
                this.ReportData(new ae(e, t, i));
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e);
            }
        }
        Report_Extension_Export(e, t, i) {
            this.ReportData(new re(e, t, i));
        }
        Report_LoadRes_Start(e) {
            this.ReportData(new le(e)), this.loadResStartTime[e] = D.GetNowTS();
        }
        Report_LoadRes_Complete(e) {
            let t = 0;
            this.loadResStartTime[e] && (t = D.GetNowTS() - this.loadResStartTime[e]), this.ReportData(new he(e, t));
        }
        Report_Level_Start(e) {
            this.ReportData(new de(e));
        }
        Report_Level_End(e, t, i, o) {
            this.ReportData(new me(e, t, i, o));
        }
        Report_Prop_Get(e, t, i, o) {
            this.ReportData(new ce(e, t, i, o));
        }
        Report_Prop_Cost(e, t, i, o) {
            this.ReportData(new ue(e, t, i, o));
        }
        Report_Prop_LevelUp(e, t, i, o) {
            this.ReportData(new pe(e, t, i, o));
        }
        Report_UI_Show(e, t = "") {
            this.ReportData(new ge(e, t));
        }
        Report_UI_Click(e) {
            this.ReportData(new Ie(e));
        }
    }
    D.Config_LocalStorageName = "DataReport_" + a.ProjectCode, D.Config_LocalStorageVersion = 2,
        D.Config_SdkVersion = "1.1.3", D._xhr_holder = [], function (e) {
            e.CustomEvent = "CustomEvent", e.UserAttr = "UserAttr", e.Register = "Register",
                e.Region = "Region", e.Login = "Login", e.SystemInfo = "SystemInfo", e.MemoryWarning = "MemoryWarning",
                e.OnlineDuration = "OnlineDuration", e.RewardBtn_Show = "RewardBtn_Show", e.RewardBtn_Click = "RewardBtn_Click",
                e.AD_Video_Load = "AD_Video_Load", e.AD_Video_LoadFail = "AD_Video_LoadFail", e.AD_Video_Play = "AD_Video_Play",
                e.AD_Video_Giveup = "AD_Video_Giveup", e.AD_Video_Reward = "AD_Video_Reward", e.AD_Video_Close = "AD_Video_Close",
                e.AD_Banner_Load = "AD_Banner_Load", e.AD_Banner_LoadSucc = "AD_Banner_LoadSucc",
                e.AD_Banner_LoadFail = "AD_Banner_LoadFail", e.AD_Interstitial_Load = "AD_Interstitial_Load",
                e.AD_Interstitial_LoadSucc = "AD_Interstitial_LoadSucc", e.AD_Interstitial_LoadFail = "AD_Interstitial_LoadFail",
                e.AD_Interstitial_Close = "AD_Interstitial_Close", e.AD_Grid_Load = "AD_Grid_Load",
                e.AD_Grid_LoadSucc = "AD_Grid_LoadSucc", e.AD_Grid_LoadFail = "AD_Grid_LoadFail",
                e.AD_Custom_Load = "AD_Custom_Load", e.AD_Custom_LoadSucc = "AD_Custom_LoadSucc",
                e.AD_Custom_LoadFail = "AD_Custom_LoadFail", e.Share_Call = "Share_Call", e.Share_Reward = "Share_Reward",
                e.Extension_Show = "Extension_Show", e.Extension_Click = "Extension_Click", e.Extension_Export = "Extension_Export",
                e.LoadRes_Start = "LoadRes_Start", e.LoadRes_Complete = "LoadRes_Complete", e.Level_Start = "Level_Start",
                e.Level_End = "Level_End", e.Prop_Get = "Prop_Get", e.Prop_Cost = "Prop_Cost", e.Prop_LevelUp = "Prop_LevelUp",
                e.UI_Show = "UI_Show", e.UI_Click = "UI_Click";
        }(c || (c = {}));
    class b extends G {
        constructor(e, t) {
            super(c.CustomEvent, !1, !1), this.name = "" + e.slice(0, 50), this.args = "" + t.slice(0, 1024);
        }
    }
    class R extends G {
        constructor(e) {
            super(c.UserAttr, !1, !0), this.userData = JSON.stringify(e), this.userData.length > 51200 && (this.userData = this.userData.substring(0, 51200),
                console.warn("警告！用户属性长度超过51,200字节,数据被截断."));
        }
    }
    class N extends G {
        constructor(e, t, i, o, n) {
            super(c.Register, !0, !1), this.sceneID = "" + e, this.channelID = "" + t, this.fromAPPID = "" + i,
                this.inviter = "" + o, this.invitePos = "" + n;
        }
    }
    class M extends G {
        constructor(e, t, i, o, n) {
            super(c.Login, !0, !1), this.sceneID = "" + e, this.channelID = "" + t, this.fromAPPID = "" + i,
                this.inviter = "" + o, this.invitePos = "" + n;
        }
    }
    class k extends G {
        constructor(e) {
            super(c.Region, !0, !1), this.region = "" + e;
        }
    }
    class O extends G {
        constructor(e, t, i, o, n, s, a, r, l, h, d, m) {
            super(c.SystemInfo, !0, !1), this.platform = "" + e, this.system = "" + t, this.version = "" + i,
                this.sdkVersion = "" + o, this.benchmarkLevel = n, this.brand = "" + s, this.model = "" + a,
                this.pixelRatio = r, this.screenWidth = l, this.screenHeight = h, this.windowWidth = d,
                this.windowHeight = m;
        }
    }
    class E extends G {
        constructor(e) {
            super(c.MemoryWarning, !0, !1), this.level = e;
        }
    }
    class B extends G {
        constructor(e) {
            super(c.OnlineDuration, !1, !1), this.duration = e;
        }
    }
    class V extends G {
        constructor(e) {
            super(c.AD_Video_Load, !0, !0), this.pos = "" + e;
        }
    }
    class H extends G {
        constructor(e, t) {
            super(c.AD_Video_LoadFail, !0, !0), this.pos = "" + e, this.err = "" + t;
        }
    }
    class F extends G {
        constructor(e) {
            super(c.AD_Video_Play, !0, !1), this.pos = "" + e;
        }
    }
    class W extends G {
        constructor(e) {
            super(c.AD_Video_Giveup, !0, !1), this.pos = "" + e;
        }
    }
    class z extends G {
        constructor(e) {
            super(c.AD_Video_Reward, !0, !1), this.pos = "" + e;
        }
    }
    class j extends G {
        constructor(e) {
            super(c.AD_Video_Close, !0, !1), this.pos = "" + e;
        }
    }
    class K extends G {
        constructor(e) {
            super(c.AD_Banner_LoadSucc, !1, !1), this.pos = "" + e;
        }
    }
    class J extends G {
        constructor(e, t) {
            super(c.AD_Banner_LoadFail, !1, !1), this.pos = "" + e, this.err = "" + t;
        }
    }
    class Y extends G {
        constructor(e) {
            super(c.AD_Interstitial_Load, !1, !1), this.pos = "" + e, this.count = 1;
        }
    }
    class X extends G {
        constructor(e) {
            super(c.AD_Interstitial_LoadSucc, !1, !1), this.pos = "" + e;
        }
    }
    class q extends G {
        constructor(e, t) {
            super(c.AD_Interstitial_LoadFail, !1, !1), this.pos = "" + e, this.err = "" + t;
        }
    }
    class Z extends G {
        constructor(e) {
            super(c.AD_Interstitial_Close, !1, !1), this.pos = "" + e;
        }
    }
    class Q extends G {
        constructor(e) {
            super(c.AD_Grid_Load, !1, !1), this.pos = "" + e, this.count = 1;
        }
    }
    class $ extends G {
        constructor(e) {
            super(c.AD_Grid_LoadSucc, !1, !1), this.pos = "" + e;
        }
    }
    class ee extends G {
        constructor(e, t) {
            super(c.AD_Grid_LoadFail, !1, !1), this.pos = "" + e, this.err = "" + t;
        }
    }
    class te extends G {
        constructor(e) {
            super(c.AD_Custom_Load, !1, !1), this.pos = "" + e, this.count = 1;
        }
    }
    class ie extends G {
        constructor(e) {
            super(c.AD_Custom_LoadSucc, !1, !1), this.pos = "" + e;
        }
    }
    class oe extends G {
        constructor(e, t) {
            super(c.AD_Custom_LoadFail, !1, !1), this.pos = "" + e, this.err = "" + t;
        }
    }
    class ne extends G {
        constructor(e) {
            super(c.Share_Call, !1, !1), this.pos = "" + e;
        }
    }
    class se extends G {
        constructor(e) {
            super(c.Share_Reward, !0, !1), this.pos = "" + e;
        }
    }
    class ae extends G {
        constructor(e, t, i) {
            super(c.Extension_Click, !1, !1), this.name = "" + e, this.appid = "" + t, this.pos = "" + i,
                this.count = 1;
        }
    }
    class re extends G {
        constructor(e, t, i) {
            super(c.Extension_Export, !0, !1), this.name = "" + e, this.appid = "" + t, this.pos = "" + i;
        }
    }
    class le extends G {
        constructor(e) {
            super(c.LoadRes_Start, !0, !1), this.id = "" + e;
        }
    }
    class he extends G {
        constructor(e, t) {
            super(c.LoadRes_Complete, !0, !1), this.id = "" + e, this.usedTime = t;
        }
    }
    class de extends G {
        constructor(e) {
            super(c.Level_Start, !0, !1), this.level = "" + e;
        }
    }
    class me extends G {
        constructor(e, t, i, o) {
            super(c.Level_End, !0, !1), this.level = "" + e, this.passFlag = t, this.usedTime = i,
                this.avgFPS = o;
        }
    }
    class ce extends G {
        constructor(e, t, i, o) {
            super(c.Prop_Get, !1, !1), this.id = "" + e, this.method = "" + t, this.delta = i,
                this.sum = o;
        }
    }
    class ue extends G {
        constructor(e, t, i, o) {
            super(c.Prop_Cost, !1, !1), this.id = "" + e, this.method = "" + t, this.delta = i,
                this.sum = o;
        }
    }
    class pe extends G {
        constructor(e, t, i, o) {
            super(c.Prop_LevelUp, !1, !1), this.id = "" + e, this.method = t, this.delta = i,
                this.sum = o;
        }
    }
    class ge extends G {
        constructor(e, t) {
            super(c.UI_Show, !1, !0), this.id = "" + e, this.from = t;
        }
    }
    class Ie extends G {
        constructor(e) {
            super(c.UI_Click, !1, !0), this.id = "" + e;
        }
    }
    window.nativeCallJs_onShow_CallBack, window.nativeCallJs_onHide_CallBack, window.nativeCallJs_onShow = function () {
        window.nativeCallJs_onShow_CallBack && window.nativeCallJs_onShow_CallBack();
    }, window.nativeCallJs_onHide = function () {
        window.nativeCallJs_onHide_CallBack && window.nativeCallJs_onHide_CallBack();
    }, window.onLoadVideoErr = function (e) {
        window.onLoadVideoErr_CallBack && window.onLoadVideoErr_CallBack("default", e);
    }, window.onLoadBannerErr = function (e) {
        window.onLoadBannerErr_CallBack && window.onLoadBannerErr_CallBack("default", e);
    }, window.onInterstitialAdLoadErr = function (e) {
        window.onInterstitialAdLoadErr_CallBack && window.onInterstitialAdLoadErr_CallBack("default", e);
    };
    class Ce {
        constructor() {
            this.userID = "", this.userIcon = "", this.userName = "", this.userSex = "", this.userBirthday = "",
                this.userphoneNum = "", this.userlocation = "", this.brand = "未知", this.model = "",
                this.pixelRatio = 1, this.screenWidth = 540, this.screenHeight = 960, this.windowWidth = 540,
                this.windowHeight = 960, this.language = "", this.coreVersion = "", this.system = "",
                this.platform = "", this.screenRatio = 1.78, this.appName = "Douyin";
        }
    }
    class ye {
        constructor() {
            this.platformData = new Ce(), this.isInRecording = !1, this.shareOpenId = "", this.shareId = "";
        }
        Init() { }
        GetChanleId() {
            return "";
        }
        LoadConfig() { }
        OnShow(e) { }
        OnHide() { }
        GetSystemInfo() { }
        GetSystem() {
            return "";
        }
        GetAuthorize() { }
        GetUserData(e, t) { }
        Login(e, t, i) { }
        BannerAdShow(e = 1) { }
        BannerAd_up_Show(e = 0, t = 0) { }
        BannerAdHide() { }
        WatchVideo(e, t, i = null, o = null) { }
        ShareBase(e, t, i) { }
        CustomerService() { }
        VibrateShort() { }
        VibrateLong() { }
        NavigateToMiniProgram(e, t, i, o) { }
        ShowInterstitialAd() { }
        ShowFlotIconAd(e, t) { }
        HideFlotIconAd() { }
        StartRecord() { }
        EndRecord() { }
        ShareVideo(e, t, i) { }
        IsHaveVideoShare() {
            return !1;
        }
        recordScreenStart() { }
        recordScreenEnd() { }
        shareRecordVideo(e, t) { }
    }
    class _e extends l {
        constructor() {
            super(...arguments), this.ModuleName = "SDk模块", this.useTheConfig1 = !1, this.fySDK = window.sdkFy,
                this.nowShareTimeList = [], this.nowShareRateList = [], this.nowTag = "", this.list1 = [],
                this.list2 = [], this.list3 = [], this.list4 = [], this.list5 = [];
        }
        Init() {
            _e.Instance = this, super.Init(), this.InitOver(), Laya.timer.once(1e3, this, this.GetLoadConfig),
                this.LoadFy();
        }
        LoadFy() {
            "fy" == a.HeZuoFang && this.fySDK.getFyhd().startSdk({
                callback: function (e) {
                    console.log("初始化参数");
                },
                is_pro: 0
            });
        }
        fySdk_up1() {
            if ("fy" != a.HeZuoFang) return;
            let e = this.fySDK;
            var t = {
                openid: Ni.openId
            };
            e.getFyhd().loginData(t, function () {
                console.log("fy授权up");
            });
        }
        fySdk_up2() {
            if ("fy" != a.HeZuoFang) return;
            let e = this.fySDK;
            var t = {
                openid: Ni.openId
            };
            e.getFyhd().valueuser(t, function () {
                console.log("fy有效up");
            });
        }
        fySdk_up3(e) {
            if ("fy" != a.HeZuoFang) return;
            let t = this.fySDK;
            var i = {
                ad_type: e,
                openid: Ni.openId
            };
            t.getFyhd().advertisement(i, function () {
                console.log("fy事件", i.ad_type);
            });
        }
        static User_GetConfig(e, t, i, o = null, n = !1) {
            let s = a.v;
            console.warn("User_GetIosConfig:", e, s), Cn.NetModule().Request({
                ProjectID: e,
                Version: s
            }, _e.GetIosConfig(), t, i, o, n);
        }
        StatisticsEvent(e, t = "", i = -1, o = "key") {
            !a.IsInWebTest && (s.WECHAT, a.Platform);
        }
        GetShareStrategy(e) {
            return !1;
        }
        DayShareStrategy_Add(e, t) {
            if (t) {
                let t = (parseInt(Laya.LocalStorage.getItem(e + "ShareCount")) + 1).toString();
                Laya.LocalStorage.setItem(e + "ShareCount", t);
            } else {
                let t = (parseInt(Laya.LocalStorage.getItem(e + "VideoCount")) + 1).toString();
                Laya.LocalStorage.setItem(e + "VideoCount", t);
            }
        }
        GetConfig1() {
            return this.config1;
        }
        GetConfig2() {
            return this.config2;
        }
        GetGameConfig() { }
        GetLoadConfig() {
            if (a.Platform != s.WECHAT || a.IsInWebTest) return;
            let e = [];
            e.push(a.VersionKey), e.push(a.GameAuditSwitchKey), e.push(a.GameLineSwitchKey),
                e.push(a.MpCheckChannelKey);
        }
        IoGameSDK_up() { }
    }
    _e.GetIosConfig = function () {
        return a.Platform == s.QQ ? ""//https://ipv6.sh.fcapi.dianli100.com/IOG_Config/GetConfig
            : "";//https://get-config-iog-config-iorutdvgxn.cn-shanghai.fcapp.run
    }, function (e) {
        e.revive = "revive", e.Cannon = "Cannon", e.JetPack = "JetPack", e.buyLuckBox = "BuyLuckBox",
            e.GetHeightBox = "GetHeightBox", e.GetNewPlayerBox = "GetNewPlayerBox", e.GetSignBox = "GetSignBox",
            e.TrySkin = "TrySkin", e.compound = "compound", e.GetSkinDebris = "GetSkinDebris";
    }(u || (u = {})), function (e) {
        e.revive = "复活", e.Cannon = "大炮", e.JetPack = "可乐", e.PauseTime = "冻结", e.Road = "机关重组",
            e.Skin = "获取皮肤", e.buyLuckBox = "宝箱", e.TrySkin = "试用皮肤", e.compound = "合成";
    }(p || (p = {}));
    class fe {
        constructor() {
            this.TouchOnOff = !1, this.BannerValidTimes = "0", this.NoTouchBox = [], this.cheatBoxNewOld = "0",
                this.BannerOnOff = !1, this.BannerTime = "0", this.NoTouchBanner = "0", this.NoGoldShowBanner = !1,
                this.BoxBannerSwitch = "0", this.RedirectAuditSwitch = !1, this.RedirectLineSwitch = !1,
                this.RedirectGameAuditSwitch = !1, this.RedirectGameLineSwitch = !1;
        }
    }
    class Se {
        constructor() {
            this.hexcase = 0, this.b64pad = "", this.chrsz = 8;
        }
        static get instance() {
            return null == Se._instance && (Se._instance = new Se()), Se._instance;
        }
        static Hex(e) {
            return Se.instance.hex_md5(e);
        }
        hex_md5(e) {
            return this.binl2hex(this.core_md5(this.str2binl(e), e.length * this.chrsz));
        }
        b64_md5(e) {
            return this.binl2b64(this.core_md5(this.str2binl(e), e.length * this.chrsz));
        }
        str_md5(e) {
            return this.binl2str(this.core_md5(this.str2binl(e), e.length * this.chrsz));
        }
        hex_hmac_md5(e, t) {
            return this.binl2hex(this.core_hmac_md5(e, t));
        }
        b64_hmac_md5(e, t) {
            return this.binl2b64(this.core_hmac_md5(e, t));
        }
        str_hmac_md5(e, t) {
            return this.binl2str(this.core_hmac_md5(e, t));
        }
        md5_vm_test() {
            return "900150983cd24fb0d6963f7d28e17f72" == this.hex_md5("abc");
        }
        core_md5(e, t) {
            e[t >> 5] |= 128 << t % 32, e[14 + (t + 64 >>> 9 << 4)] = t;
            for (var i = 1732584193, o = -271733879, n = -1732584194, s = 271733878, a = 0; a < e.length; a += 16) {
                var r = i, l = o, h = n, d = s;
                i = this.md5_ff(i, o, n, s, e[a + 0], 7, -680876936), s = this.md5_ff(s, i, o, n, e[a + 1], 12, -389564586),
                    n = this.md5_ff(n, s, i, o, e[a + 2], 17, 606105819), o = this.md5_ff(o, n, s, i, e[a + 3], 22, -1044525330),
                    i = this.md5_ff(i, o, n, s, e[a + 4], 7, -176418897), s = this.md5_ff(s, i, o, n, e[a + 5], 12, 1200080426),
                    n = this.md5_ff(n, s, i, o, e[a + 6], 17, -1473231341), o = this.md5_ff(o, n, s, i, e[a + 7], 22, -45705983),
                    i = this.md5_ff(i, o, n, s, e[a + 8], 7, 1770035416), s = this.md5_ff(s, i, o, n, e[a + 9], 12, -1958414417),
                    n = this.md5_ff(n, s, i, o, e[a + 10], 17, -42063), o = this.md5_ff(o, n, s, i, e[a + 11], 22, -1990404162),
                    i = this.md5_ff(i, o, n, s, e[a + 12], 7, 1804603682), s = this.md5_ff(s, i, o, n, e[a + 13], 12, -40341101),
                    n = this.md5_ff(n, s, i, o, e[a + 14], 17, -1502002290), o = this.md5_ff(o, n, s, i, e[a + 15], 22, 1236535329),
                    i = this.md5_gg(i, o, n, s, e[a + 1], 5, -165796510), s = this.md5_gg(s, i, o, n, e[a + 6], 9, -1069501632),
                    n = this.md5_gg(n, s, i, o, e[a + 11], 14, 643717713), o = this.md5_gg(o, n, s, i, e[a + 0], 20, -373897302),
                    i = this.md5_gg(i, o, n, s, e[a + 5], 5, -701558691), s = this.md5_gg(s, i, o, n, e[a + 10], 9, 38016083),
                    n = this.md5_gg(n, s, i, o, e[a + 15], 14, -660478335), o = this.md5_gg(o, n, s, i, e[a + 4], 20, -405537848),
                    i = this.md5_gg(i, o, n, s, e[a + 9], 5, 568446438), s = this.md5_gg(s, i, o, n, e[a + 14], 9, -1019803690),
                    n = this.md5_gg(n, s, i, o, e[a + 3], 14, -187363961), o = this.md5_gg(o, n, s, i, e[a + 8], 20, 1163531501),
                    i = this.md5_gg(i, o, n, s, e[a + 13], 5, -1444681467), s = this.md5_gg(s, i, o, n, e[a + 2], 9, -51403784),
                    n = this.md5_gg(n, s, i, o, e[a + 7], 14, 1735328473), o = this.md5_gg(o, n, s, i, e[a + 12], 20, -1926607734),
                    i = this.md5_hh(i, o, n, s, e[a + 5], 4, -378558), s = this.md5_hh(s, i, o, n, e[a + 8], 11, -2022574463),
                    n = this.md5_hh(n, s, i, o, e[a + 11], 16, 1839030562), o = this.md5_hh(o, n, s, i, e[a + 14], 23, -35309556),
                    i = this.md5_hh(i, o, n, s, e[a + 1], 4, -1530992060), s = this.md5_hh(s, i, o, n, e[a + 4], 11, 1272893353),
                    n = this.md5_hh(n, s, i, o, e[a + 7], 16, -155497632), o = this.md5_hh(o, n, s, i, e[a + 10], 23, -1094730640),
                    i = this.md5_hh(i, o, n, s, e[a + 13], 4, 681279174), s = this.md5_hh(s, i, o, n, e[a + 0], 11, -358537222),
                    n = this.md5_hh(n, s, i, o, e[a + 3], 16, -722521979), o = this.md5_hh(o, n, s, i, e[a + 6], 23, 76029189),
                    i = this.md5_hh(i, o, n, s, e[a + 9], 4, -640364487), s = this.md5_hh(s, i, o, n, e[a + 12], 11, -421815835),
                    n = this.md5_hh(n, s, i, o, e[a + 15], 16, 530742520), o = this.md5_hh(o, n, s, i, e[a + 2], 23, -995338651),
                    i = this.md5_ii(i, o, n, s, e[a + 0], 6, -198630844), s = this.md5_ii(s, i, o, n, e[a + 7], 10, 1126891415),
                    n = this.md5_ii(n, s, i, o, e[a + 14], 15, -1416354905), o = this.md5_ii(o, n, s, i, e[a + 5], 21, -57434055),
                    i = this.md5_ii(i, o, n, s, e[a + 12], 6, 1700485571), s = this.md5_ii(s, i, o, n, e[a + 3], 10, -1894986606),
                    n = this.md5_ii(n, s, i, o, e[a + 10], 15, -1051523), o = this.md5_ii(o, n, s, i, e[a + 1], 21, -2054922799),
                    i = this.md5_ii(i, o, n, s, e[a + 8], 6, 1873313359), s = this.md5_ii(s, i, o, n, e[a + 15], 10, -30611744),
                    n = this.md5_ii(n, s, i, o, e[a + 6], 15, -1560198380), o = this.md5_ii(o, n, s, i, e[a + 13], 21, 1309151649),
                    i = this.md5_ii(i, o, n, s, e[a + 4], 6, -145523070), s = this.md5_ii(s, i, o, n, e[a + 11], 10, -1120210379),
                    n = this.md5_ii(n, s, i, o, e[a + 2], 15, 718787259), o = this.md5_ii(o, n, s, i, e[a + 9], 21, -343485551),
                    i = this.safe_add(i, r), o = this.safe_add(o, l), n = this.safe_add(n, h), s = this.safe_add(s, d);
            }
            return Array(i, o, n, s);
        }
        md5_cmn(e, t, i, o, n, s) {
            return this.safe_add(this.bit_rol(this.safe_add(this.safe_add(t, e), this.safe_add(o, s)), n), i);
        }
        md5_ff(e, t, i, o, n, s, a) {
            return this.md5_cmn(t & i | ~t & o, e, t, n, s, a);
        }
        md5_gg(e, t, i, o, n, s, a) {
            return this.md5_cmn(t & o | i & ~o, e, t, n, s, a);
        }
        md5_hh(e, t, i, o, n, s, a) {
            return this.md5_cmn(t ^ i ^ o, e, t, n, s, a);
        }
        md5_ii(e, t, i, o, n, s, a) {
            return this.md5_cmn(i ^ (t | ~o), e, t, n, s, a);
        }
        core_hmac_md5(e, t) {
            var i = this.str2binl(e);
            i.length > 16 && (i = this.core_md5(i, e.length * this.chrsz));
            for (var o = Array(16), n = Array(16), s = 0; s < 16; s++) o[s] = 909522486 ^ i[s],
                n[s] = 1549556828 ^ i[s];
            var a = this.core_md5(o.concat(this.str2binl(t)), 512 + t.length * this.chrsz);
            return this.core_md5(n.concat(a), 640);
        }
        safe_add(e, t) {
            var i = (65535 & e) + (65535 & t);
            return (e >> 16) + (t >> 16) + (i >> 16) << 16 | 65535 & i;
        }
        bit_rol(e, t) {
            return e << t | e >>> 32 - t;
        }
        str2binl(e) {
            for (var t = Array(), i = (1 << this.chrsz) - 1, o = 0; o < e.length * this.chrsz; o += this.chrsz) t[o >> 5] |= (e.charCodeAt(o / this.chrsz) & i) << o % 32;
            return t;
        }
        binl2str(e) {
            for (var t = "", i = (1 << this.chrsz) - 1, o = 0; o < 32 * e.length; o += this.chrsz) t += String.fromCharCode(e[o >> 5] >>> o % 32 & i);
            return t;
        }
        binl2hex(e) {
            for (var t = this.hexcase ? "0123456789ABCDEF" : "0123456789abcdef", i = "", o = 0; o < 4 * e.length; o++) i += t.charAt(e[o >> 2] >> o % 4 * 8 + 4 & 15) + t.charAt(e[o >> 2] >> o % 4 * 8 & 15);
            return i;
        }
        binl2b64(e) {
            for (var t = "", i = 0; i < 4 * e.length; i += 3) for (var o = (e[i >> 2] >> i % 4 * 8 & 255) << 16 | (e[i + 1 >> 2] >> (i + 1) % 4 * 8 & 255) << 8 | e[i + 2 >> 2] >> (i + 2) % 4 * 8 & 255, n = 0; n < 4; n++) 8 * i + 6 * n > 32 * e.length ? t += this.b64pad : t += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(o >> 6 * (3 - n) & 63);
            return t;
        }
    }
    !function (e) {
        e.Log = "Log", e.Warn = "Warn", e.Error = "Error";
    }(g || (g = {})), function (e) {
        e[e.BlackList = 0] = "BlackList", e[e.WhiteList = 1] = "WhiteList";
    }(I || (I = {}));
    class we extends l {
        constructor() {
            super(...arguments), this.ModuleName = "日志模块", this.userID = "Unknow", this.os = "Unknow",
                this.device = "Unknow", this.platformVersion = "Unknow", this.platformSDKVersion = "Unknow",
                this.enable = !1, this.logReportTsDict = {}, this.logContextList = [], this.logStoreNameList = [],
                this.nowLogStoreChange = !1, this.Config_TagFilterType = I.WhiteList, this.Config_TagFilterList = ["*"],
                this.Config_UserFilterList = ["*"], this.Config_UploadContextMaxLenght = 200,
                this.Config_CollectContextMaxLenght = 1e3, this.Config_LogMaxSize = 20480, this.Config_LogStoreMaxCount = 20;
        }
        Init() {
            if (we.Instance = this, super.Init(), this.InitOver(), a.LogModuleSW && (this.InitPlatform(),
                a.LogModule_LoadLogHubConfig && this.GetConfig(!0)), this.enable) {
                console.log = (i = console.log, function () {
                    if (a.LogModule_ShowConsole) try {
                        i.call(console, ...arguments);
                    } catch (e) {
                        e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                        console.warn("console.log error", e);
                    }
                    if (a.LogModule_CollectConsoleContext) {
                        let e = "[Object]";
                        try {
                            e = JSON.stringify(arguments);
                        } catch (e) {
                            e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                            console.warn("CollectConsoleContextError", e);
                        }
                        we.Instance.Log(e.slice(0, we.Instance.Config_LogMaxSize));
                    }
                }), console.warn = (t = console.warn, function () {
                    if (a.LogModule_ShowConsole) try {
                        t.call(console, ...arguments);
                    } catch (e) {
                        e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                        console.warn("console.warn error", e);
                    }
                    if (a.LogModule_CollectConsoleContext) {
                        let e = "[Object]";
                        try {
                            e = JSON.stringify(arguments);
                        } catch (e) {
                            e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                            console.warn("CollectConsoleContextError", e);
                        }
                        we.Instance.Warn(e.slice(0, we.Instance.Config_LogMaxSize));
                    }
                }), console.error = (e = console.error, function () {
                    if (a.LogModule_ShowConsole) try {
                        e.call(console, ...arguments);
                    } catch (e) {
                        e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                        console.warn("console.error error", e);
                    }
                    if (a.LogModule_CollectConsoleContext) {
                        let e = "[Object]";
                        try {
                            e = JSON.stringify(arguments);
                        } catch (e) {
                            e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                            console.warn("CollectConsoleContextError", e);
                        }
                        we.Instance.Error(e.slice(0, we.Instance.Config_LogMaxSize));
                    }
                });
            }
            var e, t, i;
            if (a.LogModule_Test) {
                let e = this;
                setTimeout(() => {
                    e.Test1();
                }, 3e3), setTimeout(() => {
                    e.Test2();
                }, 5e3);
            }
            if (this.nowStoreName = this.GetNowTS().toString(), this.logStoreNameList = [this.nowStoreName],
                a.LogModule_LocalStorage) try {
                    let e = JSON.parse(Laya.LocalStorage.getItem(we.localStorageName_Main));
                    if (e && (this.logStoreNameList = this.logStoreNameList.concat(e)), this.logStoreNameList.length > this.Config_LogStoreMaxCount && Laya.LocalStorage.removeItem(we.localStorageName_StorePrefix + this.logStoreNameList.pop()),
                        Laya.LocalStorage.setItem(we.localStorageName_Main, JSON.stringify(this.logStoreNameList)),
                        a.LogModule_LocalStorage_AutoSave > 0) {
                        let e = this;
                        setInterval(function () {
                            e.onLocalStorageUpdate();
                        }, a.LogModule_LocalStorage_AutoSave);
                    }
                } catch (e) {
                    e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                    console.warn("Log本地存储初始化错误", e);
                }
        }
        onLocalStorageUpdate() {
            try {
                this.nowLogStoreChange && (Laya.LocalStorage.setItem(we.localStorageName_StorePrefix + this.nowStoreName, JSON.stringify(this.GetContextList(this.nowStoreName))),
                    this.nowLogStoreChange = !1);
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.warn("Log本地存储更新错误", e);
            }
        }
        InitPlatform() {
            let e = this;
            switch (a.Platform) {
                case s.WECHAT:
                    if (!a.IsInWebTest) {
                        this.enable = !0, s.WX.onError(function (t) {
                            console.error(t), e.Error(e.ErrorToStr(t), "Uncaught", !0);
                        });
                        break;
                    }
                    this.enable = !0, window.onerror = function (t, i, o, n, s) {
                        e.Error(e.ErrorToStr(s), "Uncaught", !0);
                    };

                case s.H5:
                    this.enable = !0, window.onerror = function (t, i, o, n, s) {
                        e.Error(e.ErrorToStr(s), "Uncaught", !0);
                    };
                    break;

                case s.TT:
                    this.enable = !0, s.Tt.onError && s.Tt.onError(function (t) {
                        e.Error(t, "Uncaught", !0);
                    });
                    break;

                case s.OPPO:
                    console.log("InitPlatform :", s.OPPO), this.enable = !0, s.Oppo.onError && s.Oppo.onError(function (t) {
                        console.error(t), e.Error(e.ErrorToStr(t), "Uncaught", !0);
                    });
                    break;

                case s.ANDROID:
                    console.log("InitPlatform :", s.ANDROID), this.enable = !0, window.onerror = function (t, i, o, n, s) {
                        e.Error(e.ErrorToStr(s), "Uncaught", !0);
                    };
                    break;

                case s.IOS:
                    console.log("InitPlatform :", s.IOS), this.enable = !0, window.onerror = function (t, i, o, n, s) {
                        e.Error(e.ErrorToStr(s), "Uncaught", !0);
                    };
                    break;

                case s.KUAISHOU:
                    console.log("InitPlatform :", s.KUAISHOU), this.enable = !0, window.onerror = function (t, i, o, n, s) {
                        e.Error(e.ErrorToStr(s), "Uncaught", !0);
                    };
            }
        }
        SetSystemInfo(e) {
            switch (a.Platform) {
                case s.WECHAT:
                    this.os = e.platform ? e.platform : "Unknow", this.device = e.model ? e.model : "Unknow",
                        this.platformVersion = e.version ? e.version : "Unknow", this.platformSDKVersion = e.SDKVersion ? e.SDKVersion : "Unknow";
                    break;

                case s.ANDROID:
                    if (e) try {
                        e = JSON.parse(e), this.os = e.os ? e.os : "Unknow", this.device = e.phonemodel ? e.phonemodel : "Unknow",
                            this.platformVersion = e.osversion ? e.osversion : "Unknow";
                    } catch (e) {
                        e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                        console.warn("LogModule SetSystemInfo Error", e);
                    }
            }
        }
        SetUserID(e) {
            this.userID = "" + e;
        }
        Log(e, t = "Default", i = !1) {
            this.AddContext("[Log]" + e), i && this.Report(g.Log, e, t);
        }
        Warn(e, t = "Default", i = !1) {
            this.AddContext("[Warn]" + e), i && this.Report(g.Warn, e, t);
        }
        Error(e, t = "Default", i = !1) {
            this.AddContext("[Error]" + e), i && this.Report(g.Error, e, t);
        }
        AddContext(e) {
            for (this.logContextList.push("(" + we.GetNowFormatDateTime() + ")" + e); this.logContextList.length > this.Config_CollectContextMaxLenght;) this.logContextList.splice(0, 1);
            this.nowLogStoreChange = !0;
        }
        GetContextList(e) {
            if (e == this.nowStoreName) return this.logContextList;
            {
                let t = JSON.parse(Laya.LocalStorage.getItem(we.localStorageName_StorePrefix + e));
                return t || (t = []), t;
            }
        }
        ErrorToStr(e) {
            return e.stack ? e.stack : e.message;
        }
        static GetNowFormatDateTime(e = new Date()) {
            let t = e.getFullYear(), i = e.getMonth() + 1, o = i < 10 ? "0" + i : i, n = e.getDate(), s = n < 10 ? "0" + n : n, a = e.getHours(), r = a < 10 ? "0" + a : a, l = e.getMinutes(), h = l < 10 ? "0" + l : l, d = e.getSeconds();
            return t + "-" + o + "-" + s + " " + r + ":" + h + ":" + (d < 10 ? "0" + d : d);
        }
        GetConfig(e) {
            if (this.enable) {
                let t = a.LogModule_LogHUbConfigPath + (e ? a.v : "Common") + ".json", i = "", o = new Laya.HttpRequest(), n = this;
                o.on(Laya.Event.COMPLETE, this, function (e) {
                    console.log("获取LogConfig成功!", e);
                    try {
                        null != e.T && (n.Config_TagFilterType = e.T ? I.WhiteList : I.BlackList), null != e.L && (n.Config_TagFilterList = e.L ? e.L.split("|") : []),
                            null != e.U && (n.Config_UserFilterList = e.U ? e.U.split("|") : []), null != e.C && (n.Config_UploadContextMaxLenght = e.C ? e.C : 200),
                            null != e.M && (n.Config_CollectContextMaxLenght = e.M ? e.M : 1e3), null != e.S && (n.Config_LogMaxSize = e.S ? e.S : 20480),
                            null != e.B && (n.Config_LogStoreMaxCount = e.B ? e.B : 20);
                    } catch (e) {
                        e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                        console.warn(e);
                    }
                }), o.on(Laya.Event.ERROR, this, function (t) {
                    console.log("获取LogConfig失败!", t), e && this.GetConfig(!1);
                }), console.log("获取LogConfig", t), o.send(t, JSON.stringify(i), "get", "json");
            }
        }
        Report(e, t, i) {
            if (this.enable && a.LogModule_AutoReport) {
                if (this.Config_TagFilterType == I.BlackList) {
                    if (this.Config_TagFilterList.indexOf("*") > -1 || this.Config_TagFilterList.indexOf(i) > -1) return void console.log("Tag在黑名单中", i, this.Config_TagFilterList);
                } else if (-1 == this.Config_TagFilterList.indexOf("*") && -1 == this.Config_TagFilterList.indexOf(i)) return void console.log("Tag在白名单外", i, this.Config_TagFilterList);
                -1 != this.Config_UserFilterList.indexOf("*") || -1 != this.Config_UserFilterList.indexOf(this.userID) ? (a.LogModule_LocalStorage && (this.nowLogStoreChange = !0,
                    this.onLocalStorageUpdate()), this.UploadLog(e, t, i)) : console.log("User在白名单外", this.userID, this.Config_UserFilterList);
            }
        }
        UploadLog(e, t, i, o = this.nowStoreName, n = 2, s = null, r = null) {
            try {
                n--, t = "" + t;
                let l = a.LogModule_LogHubServerPath, h = Se.Hex(t), d = this.logReportTsDict[h];
                null == d && (d = 0);
                let m = this.GetNowTS();
                if (m > d + we.sameLogReportCDMsTime) {
                    this.logReportTsDict[h] = m;
                    let d = {
                        __topic__: "Log",
                        __source__: this.userID,
                        __logs__: [{
                            UID: this.userID,
                            OS: this.os,
                            Dev: this.device,
                            CV: a.v,
                            PV: this.platformVersion,
                            PSV: this.platformSDKVersion,
                            Type: e,
                            MD5: h,
                            Data: t,
                            Tags: i,
                            Context: JSON.stringify(this.GetContextList(o).concat().reverse().slice(0, this.Config_UploadContextMaxLenght)),
                            TS: "" + m
                        }],
                        __tags__: {
                            V: "" + a.LogModule_LogHubVersion
                        }
                    }, c = function () {
                        n > 0 && (u.logReportTsDict[h] = 0, u.UploadLog(e, t, i, o, n, s, r));
                    }, u = this, p = new Laya.HttpRequest(), g = !1;
                    p.on(Laya.Event.COMPLETE, this, function (e) {
                        console.log("上报Log成功!", e), g || s && s();
                    }), p.on(Laya.Event.ERROR, this, function (e) {
                        g = !0, c(), r && r(JSON.stringify(e));
                    });
                    let I, C = JSON.stringify(d), y = [];
                    if (y.push("x-log-apiversion", "0.6.0"), y.push("x-log-bodyrawsize", "" + this.getStrByteLen(C)),
                        a.LogModule_ReportCompress && n > 0) {
                        y.push("Content-Type", "application/octet-stream"), y.push("x-log-compresstype", "deflate");
                        try {
                            I = U.Deflate(U.StringToUint8Array(this.ch2Unicode(C)));
                        } catch (e) {
                            e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                            return console.warn("压缩出错", e), void c();
                        }
                    } else y.push("Content-Type", "application/json"), I = C;
                    p.send(l, I, "post", "text", y);
                }
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.warn(e);
            }
        }
        ch2Unicode(e) {
            if (e) {
                for (var t = "", i = 0; i < e.length; i++) {
                    var o = e.charAt(i);
                    /[\u4e00-\u9fa5]/.test(o) ? t += "\\u" + o.charCodeAt(0).toString(16) : t += o;
                }
                return t;
            }
        }
        getStrByteLen(e) {
            for (var t = 0, i = e.length, o = -1, n = 0; n < i; n++) t += (o = e.charCodeAt(n)) >= 0 && o <= 128 ? 1 : 2;
            return t;
        }
        Test1() {
            window.LogModule.Test1();
        }
        Test2() {
            try {
                window.LogModule.Test2();
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                this.Error(this.ErrorToStr(e));
            }
        }
        GetNowTS() {
            return Date.now();
        }
    }
    we.localStorageName_Main = "LogHub_" + a.ProjectCode, we.localStorageName_StorePrefix = "LogHub_" + a.ProjectCode + "_Store_",
        we.sameLogReportCDMsTime = 5e3, we.sdkVersion = "1.0.6";
    class Le {
        constructor() {
            this.call = new e();
        }
        Register(e, t) {
            this.call.AddCallBack(e, t);
        }
        Trigger(e, ...t) {
            this.call.Call(e, ...t);
        }
        Remove(e, t) {
            this.call.RemoveCallBack(e, t);
        }
        Clear() {
            this.call.CleanAllCallBack();
        }
        ClearCallTarget(e) {
            this.call.RemoveCallTarget(e);
        }
    }
    class ve { }
    ve.Mouse_Down = "Mouse_Down", ve.Mouse_Over = "Mouse_Over", ve.Mouse_Move = "Mouse_Move",
        ve.Mouse_Delete = "Mouse_Delete", ve.gameEvent = new Le(), ve.onMouse = new Le(),
        ve.onTriggerEnter = new Le(), ve.OnAppHideAndShow = new Le();
    class Ae { }
    Ae.CameraRoot = "CameraRoot", Ae.Cannon = "Cannon", Ae.Cola2 = "Cola2", Ae.Cube = "Cube",
        Ae.EffSave1 = "EffSave1", Ae.EffSave2 = "EffSave2", Ae.EffSave3 = "EffSave3", Ae.EffSave4 = "EffSave4",
        Ae.Hero = "Hero", Ae.Hero3 = "Hero3", Ae.Hero5 = "Hero5", Ae.Hero6 = "Hero6", Ae.Hero7 = "Hero7",
        Ae.Hero10 = "Hero10", Ae.HeroSkinBG = "HeroSkinBG", Ae.item_effSkin = "item_effSkin",
        Ae.item_ReviveQuan = "item_ReviveQuan", Ae.item_SkinDebris = "item_SkinDebris",
        Ae.JumpEffect = "JumpEffect", Ae.JumpEffect2 = "JumpEffect2", Ae.LandEffect = "LandEffect",
        Ae.MoveAI = "MoveAI", Ae.MoveAI3 = "MoveAI3", Ae.OnlyUpRule = "OnlyUpRule", Ae.Rule = "Rule",
        Ae.WinConEffect = "WinConEffect";
    class Ue { }
    Ue.CameraRoot = "CameraRoot", Ue.Cannon = "Cannon", Ue.Cola2 = "Cola2", Ue.Cube = "Cube",
        Ue.EffSave1 = "EffSave1", Ue.EffSave2 = "EffSave2", Ue.EffSave3 = "EffSave3", Ue.EffSave4 = "EffSave4",
        Ue.Hero = "Hero", Ue.Hero3 = "Hero3", Ue.Hero5 = "Hero5", Ue.Hero6 = "Hero6", Ue.Hero7 = "Hero7",
        Ue.Hero10 = "Hero10", Ue.HeroSkinBG = "HeroSkinBG", Ue.item_effSkin = "item_effSkin",
        Ue.item_ReviveQuan = "item_ReviveQuan", Ue.item_SkinDebris = "item_SkinDebris",
        Ue.JumpEffect = "JumpEffect", Ue.JumpEffect2 = "JumpEffect2", Ue.LandEffect = "LandEffect",
        Ue.MoveAI = "MoveAI", Ue.MoveAI3 = "MoveAI3", Ue.WinConEffect = "WinConEffect",
        Ue.AllPrefabList = ["CameraRoot", "Cannon", "Cola2", "Cube", "EffSave1", "EffSave2", "EffSave3", "EffSave4", "Hero", "Hero3", "Hero5", "Hero6", "Hero7", "Hero10", "HeroSkinBG", "item_effSkin", "item_ReviveQuan", "item_SkinDebris", "JumpEffect", "JumpEffect2", "LandEffect", "MoveAI", "MoveAI3", "WinConEffect"];
    class Pe {
        static GetRes(e) {
            switch (e) {
                case Ue.CameraRoot:
                    return this.CameraRoot;

                case Ue.Cannon:
                    return this.Cannon;

                case Ue.Cola2:
                    return this.Cola2;

                case Ue.Cube:
                    return this.Cube;

                case Ue.EffSave1:
                    return this.EffSave1;

                case Ue.EffSave2:
                    return this.EffSave2;

                case Ue.EffSave3:
                    return this.EffSave3;

                case Ue.EffSave4:
                    return this.EffSave4;

                case Ue.Hero:
                    return this.Hero;

                case Ue.Hero3:
                    return this.Hero3;

                case Ue.Hero5:
                    return this.Hero5;

                case Ue.Hero6:
                    return this.Hero6;

                case Ue.Hero7:
                    return this.Hero7;

                case Ue.Hero10:
                    return this.Hero10;

                case Ue.HeroSkinBG:
                    return this.HeroSkinBG;

                case Ue.item_effSkin:
                    return this.item_effSkin;

                case Ue.item_ReviveQuan:
                    return this.item_ReviveQuan;

                case Ue.item_SkinDebris:
                    return this.item_SkinDebris;

                case Ue.JumpEffect:
                    return this.JumpEffect;

                case Ue.JumpEffect2:
                    return this.JumpEffect2;

                case Ue.LandEffect:
                    return this.LandEffect;

                case Ue.MoveAI:
                    return this.MoveAI;

                case Ue.MoveAI3:
                    return this.MoveAI3;

                case Ue.WinConEffect:
                    return this.WinConEffect;
            }
        }
    }
    Pe.PrefabJson = "3DRes/EcsPrefabRes/Conventional/Prefab.json", Pe.CameraRoot = "3DRes/EcsPrefabRes/Conventional/CameraRoot.lh",
        Pe.Cannon = "3DRes/EcsPrefabRes/Conventional/Cannon.lh", Pe.Cola2 = "3DRes/EcsPrefabRes/Conventional/Cola2.lh",
        Pe.Cube = "3DRes/EcsPrefabRes/Conventional/Cube.lh", Pe.EffSave1 = "3DRes/EcsPrefabRes/Conventional/EffSave1.lh",
        Pe.EffSave2 = "3DRes/EcsPrefabRes/Conventional/EffSave2.lh", Pe.EffSave3 = "3DRes/EcsPrefabRes/Conventional/EffSave3.lh",
        Pe.EffSave4 = "3DRes/EcsPrefabRes/Conventional/EffSave4.lh", Pe.Hero = "3DRes/EcsPrefabRes/Conventional/Hero.lh",
        Pe.Hero3 = "3DRes/EcsPrefabRes/Conventional/Hero3.lh", Pe.Hero5 = "3DRes/EcsPrefabRes/Conventional/Hero5.lh",
        Pe.Hero6 = "3DRes/EcsPrefabRes/Conventional/Hero6.lh", Pe.Hero7 = "3DRes/EcsPrefabRes/Conventional/Hero7.lh",
        Pe.Hero10 = "3DRes/EcsPrefabRes/Conventional/Hero10.lh", Pe.HeroSkinBG = "3DRes/EcsPrefabRes/Conventional/HeroSkinBG.lh",
        Pe.item_effSkin = "3DRes/EcsPrefabRes/Conventional/item_effSkin.lh", Pe.item_ReviveQuan = "3DRes/EcsPrefabRes/Conventional/item_ReviveQuan.lh",
        Pe.item_SkinDebris = "3DRes/EcsPrefabRes/Conventional/item_SkinDebris.lh", Pe.JumpEffect = "3DRes/EcsPrefabRes/Conventional/JumpEffect.lh",
        Pe.JumpEffect2 = "3DRes/EcsPrefabRes/Conventional/JumpEffect2.lh", Pe.LandEffect = "3DRes/EcsPrefabRes/Conventional/LandEffect.lh",
        Pe.MoveAI = "3DRes/EcsPrefabRes/Conventional/MoveAI.lh", Pe.MoveAI3 = "3DRes/EcsPrefabRes/Conventional/MoveAI3.lh",
        Pe.WinConEffect = "3DRes/EcsPrefabRes/Conventional/WinConEffect.lh";
    class Ge {
        constructor() {
            this._componentId = 0, this.isActive = !0;
        }
        get componentId() {
            return this._componentId;
        }
        InitComponentId(e) {
            this._componentId = e;
        }
    }
    Ge._id = 0;
    class Te extends Ge {
        constructor() {
            super(...arguments), this.isInCameraArea = !0, this.pos = new Laya.Vector3(0, 0, 0),
                this.scale = new Laya.Vector3(1, 1, 1), this.rotation = new Laya.Vector3(0, 0, 0);
        }
        SetPos(e) {
            this.pos.x = e.x, this.pos.y = e.y, this.pos.z = e.z;
        }
        SetPos2(e, t, i) {
            this.pos.x = e, this.pos.y = t, this.pos.z = i;
        }
        SetRotation(e) {
            this.rotation.x = e.x, this.rotation.y = e.y, this.rotation.z = e.z;
        }
        SetRotation2(e, t, i) {
            this.rotation.x = e, this.rotation.y = t, this.rotation.z = i;
        }
        SetScale(e, t, i) {
            this.scale.x = e, this.scale.y = t, this.scale.z = i;
        }
    }
    class xe extends Ge {
        constructor() {
            super(...arguments), this.state = "InGame", this.followTargetId = -1, this.zDis = 10,
                this.offset = new Laya.Vector3(0, 0, 0), this.angleX = 2, this.angleY = 0, this.feildOfView = 60,
                this.useShake = !1, this.shakeTime = .5, this.shakeValue = .1, this.bgPath = "",
                this.angleOffset = new Laya.Vector3(0, 0, 0);
        }
        BigShake(e = .5, t = .1) {
            this.shakeTime = e, this.shakeValue = t, this.useShake = !0;
        }
    }
    xe.state_InGame = "InGame", xe.state_Win = "Win", xe.state_Failed = "Failed", xe.state_Free = "Free",
        xe.state_Revive = "Revive", xe.state_ReviveRight = "state_ReviveRight", xe.state_DianTi = "state_DianTi";
    class De extends Ge {
        constructor() {
            super(...arguments), this.angleY = 0, this.angleX = 0, this.targetId = -1, this.step = 0,
                this.startY = 0, this.time = 0, this.pointList = [];
        }
    }
    class be extends Ge {
        constructor() {
            super(...arguments), this.effectId = -1, this.keepTime = 5, this.flashTime = .1,
                this.topY = 0, this.ySpeed = 0, this.fly = !1, this.isfloat = !1, this.floatKeepTime = 0,
                this.SpeedUpValue = 4;
        }
    }
    class Re extends Ge { }
    class Ne extends Ge {
        constructor() {
            super(...arguments), this.effectId = -1, this.iseffect = !0, this.floatKeepTime = 10,
                this.KeepTime = 10, this.SpeedUpValue = 3, this.ThisPropName = "Size";
        }
    }
    class Me extends Ge {
        constructor() {
            super(...arguments), this.effectId = -1, this.floatKeepTime = 10, this.SpeedKeepTime = 99999,
                this.SpeedUpValue = 3, this.ThisPropName = "Speed", this.flashTime = .2;
        }
    }
    class ke extends Ge {
        constructor() {
            super(...arguments), this.skinTime = 0, this.heroUId = -1, this.isSkinPos = !1,
                this.skinPos = new Laya.Vector3(0, 0, 0), this.ReHeartStep = 0, this.ReHeartTime = 0,
                this.ReliveEnd = !1, this.IsPlayerJump = !1, this.AirSprintGoValue = 1.8, this.IsUseAirSprint = !1,
                this.IsAirSprintEnd = !1, this.IsKeepAirPlay = !1, this.HeroIsHaveIceFloor = !1,
                this.HeroInNextLevel = !1, this.HeroInNextLevelNumber = 0, this.HeroHaveJumpKeyNumber = 0,
                this.HeroAllJumpKeyNumber = 1, this.propList = [], this.Istanhuang = !1, this.IsAIPlayer = !1,
                this.IsAIMove = !1, this.IsOnMovePlatform = !1, this.UseCannon = !1, this.CannonPower = new Laya.Vector3(0, 0, 0),
                this.UseJetpack = !1, this.GivePower = new Laya.Vector3(0, 0, 0), this.UsePower = !1,
                this.isOnNote = !1, this.nowLevelId = -1, this.dir = new Laya.Vector3(0, 0, 0),
                this.addSpeed = new Laya.Vector3(0, 0, 0), this.moveSpeed = 0, this.DefmoveSpeed = 7,
                this.moveSpeedUpValue = 0, this.jackSpeedUpValue = 0, this.force = 50, this.TimeSaling = 1,
                this.HpMax = 2, this.HpNow = 2, this.IsSavePos = !1, this.atkY = 30, this.atkY_move = 30,
                this.atkY_spring = 50, this.angle = 0, this.viewYangle = 0, this.viewXangle = 0,
                this.upEndTime = 0, this.upupTime = 0, this.upupRoationY = 0, this.jumpTime = .5,
                this.jumpTrigger = 0, this.jumpFailAllowTime = 0, this.flyroadStage = 0, this.flyroadTime = 0,
                this.fallTime = 0, this.UpYes = !1, this.idleTime = 0, this.idleIndex = 0, this.idleIsLoop = !0,
                this.clipSpeed_Run = 1, this.fallY = 0, this.fallYMax = 1.3, this.state = "IdleAndMove",
                this.isAtk = !1, this.targetPos = new Laya.Vector3(0, 0, 0), this.modelTarget = -1,
                this.nowCheckPoint = 0, this.nowCheckPointPosition = new Laya.Vector3(0, 0, 0),
                this.useInput = !1, this.playIndex = 0, this.ctrlYSpeed = !1, this.ySpeed = 0, this.runClip = "Run",
                this.idleClip = "Idle", this.fallClip = "Fall", this.jumpClip = "Jump", this.DieClip = "Die1",
                this.idleClip2 = "Idle2", this.idleClip3 = "Idle3", this.useTime = 0, this.jumpKey = 32,
                this.TimeDownKey = 75, this.TimeNormal = 73, this.TimeUpKey = 76, this.Pointtype1 = 80,
                this.banLogic = !1, this.intersectionPoint = new Laya.Vector3(0, 0, 0), this.addX = 0,
                this.addZ = 0, this.movePosMy = new Laya.Vector3(0, 0, 0), this.moveaddY = 0;
        }
    }
    ke.State_IdleAndMove = "IdleAndMove", ke.State_Air = "Air", ke.State_Dead = "Dead",
        ke.State_Finish = "Finish", ke.State_Ice = "Ice", ke.State_Free = "Free", ke.State_AirSprint = "AirSprint",
        ke.State_Reheart = "Reheart", ke.State_UsePower = "UsePower", ke.State_UpUp = "State_UpUp",
        ke.State_UpEnd = "State_UpEnd", ke.State_pos = "State_pos", ke.State_Skin = "State_Skin";
    class Oe extends Ge { }
    class Ee extends Ge {
        constructor() {
            super(...arguments), this.keepTime = 3, this.igronTimeScale = !1;
        }
    }
    class Be extends Ge {
        constructor() {
            super(...arguments), this.followTargetId = 0, this.offset = new Laya.Vector3(0, 0, 0),
                this.followPos = !0, this.followScale = !0, this.followrotation = !0, this.moveTotargetOffset = !1,
                this.targetOffset = new Laya.Vector3(0, 0, 0), this.OffsetMoveSpeed = 0, this.usePosLerp = !1,
                this.posLerpSpeed = 2;
        }
    }
    class Ve extends Ge {
        constructor() {
            super(...arguments), this.parent = null;
        }
    }
    class He extends Ge {
        constructor() {
            super(...arguments), this.spName = "", this.spPath = "", this.isSpLoad = !1, this.isCamera = !1,
                this.render = !0, this.banCull = !1, this.updateTransfrom = !0, this.updateRotation = !0,
                this.updateScale = !0, this.useLerp = !1, this.lerpStart = !1, this.sourePos = new Laya.Vector3(0, 0, 0),
                this.lerpPos = [], this.addYByPosZ = !1, this.sortRender = !1, this.loadMat = !1;
        }
    }
    class Fe extends Ge {
        constructor() {
            super(...arguments), this.spName = "", this.packName = "", this.defaultSprite = "",
                this.clipName = "", this.isAnimation = !1, this.loop = !1, this.anchor = new Laya.Vector2(0, 0),
                this.offset = new Laya.Vector2(0, 0), this.rootPos = new Laya.Vector2(0, 0), this.rootRotaion = 0,
                this.reloadByPath = "", this.isSpLoad = !1, this.baseScale = 1, this.baseZorder = 0,
                this.render = !0, this.updateTransfrom = !0, this.updateRotation = !0, this.updateScale = !0,
                this.useLerp = !1, this.lerpPos = [], this.localPos = new Laya.Vector3(0, 0, 0),
                this.addYByPosZ = !1;
        }
        Play(e, t) { }
        GetSp() {
            return this.sp;
        }
    }
    class We extends Ge {
        constructor() {
            super(...arguments), this.spName = "", this.spPath = "", this.defaultClip = "",
                this.loop = !0, this.isEasyMode = !1, this.isSpLoad = !1, this.baseScale = 1, this.baseZorder = 0,
                this.render = !0, this.updateTransfrom = !0, this.updateRotation = !0, this.updateScale = !0,
                this.useLerp = !1, this.lerpPos = [], this.localPos = new Laya.Vector3(0, 0, 0),
                this.addYByPosZ = !1;
        }
        SetRootX(e) {
            this.root.x = e;
        }
        GetRootRotation() {
            return this.isEasyMode, this.root.rotation;
        }
        SetRootRotation(e) {
            this.isEasyMode ? this.root.setRotation(e) : this.root.rotation = e;
        }
        Play(e, t, i = !0) {
            this.sp.play(e, t);
        }
        LoadRoot() {
            this.isEasyMode ? this.root = this.sp._rootBone : this.root = this.sp.getBoneByName("root");
        }
        CopyNew() {
            let e = new We();
            return e.spName = this.spName, e.spPath = this.spPath, e.defaultClip = this.defaultClip,
                e.loop = this.loop, e.isEasyMode = this.isEasyMode, e.baseScale = this.baseScale,
                e.baseZorder = this.baseZorder, e.render = this.render, e.updateTransfrom = this.updateTransfrom,
                e.updateRotation = this.updateRotation, e.updateScale = this.updateScale, e.useLerp = this.useLerp,
                e.addYByPosZ = this.addYByPosZ, e;
        }
    }
    class ze extends Ge {
        constructor() {
            super(...arguments), this.vec = new Laya.Vector3(0, 0, 0), this.angleVec = new Laya.Vector3(0, 0, 0),
                this.useGravity = !0, this.igroneTimeScale = !1, this.useBounce = !1, this.bounce = 0,
                this.bounceY = 0;
        }
    }
    class je extends Ge {
        constructor() {
            super(...arguments), this.floatDis = 0, this.list = [], this.moveSpeed = 0, this.touchMoveSpeed = 0,
                this.oldFloatDis = 0;
        }
    }
    class Ke extends Ge { }
    class Je extends Ge {
        constructor() {
            super(...arguments), this.rank = 0;
        }
    }
    class Ye extends Ge {
        constructor() {
            super(...arguments), this.list = [], this.isShow = !1, this.showReady = !1, this.index = 0;
        }
    }
    class Xe extends Ge {
        constructor() {
            super(...arguments), this.levelName = "", this.deadYPos = -7, this.startZ = 0, this.endZ = 0,
                this.index = 0;
        }
    }
    class qe extends Ge {
        constructor() {
            super(...arguments), this.pointrange = .5, this.AIWaitTimeForStargame = 2, this.LoadNum = 0,
                this.FinishSave = !1, this.FinishLoad = !1, this.LastPos = new Laya.Vector3(0, 0, 0),
                this.NextPosVector3 = new Laya.Vector3(0, 0, 0), this.AINearPoint = new Laya.Vector3(0, 0, 0),
                this.UseAI = !0, this.AINearPointDataList = [], this.AIPointList = [], this.changePoint = !1,
                this.AINowPoint = [0, 0, 0], this.Start = !0, this.NeedNewLevel = !0, this.AiReadPointNumber = 0,
                this.AiReadPointTime = 0, this.IsWaiting = !1, this.IsCanRevive = !1, this.NearMovePointStar = null,
                this.NearMovePointEnd = null, this.Neardis = null, this.AIIsJumpforNearMovePointStar = 0,
                this.AIForCannonNum = 0, this.Waydata = [], this.AIStopTime = 20, this.AIFindWayTime = 20,
                this.TimeForTen = 10, this.AIGoNextPointUsseTime = 1, this.RandomWayNum1 = 0, this.RandomWayNum2 = 0,
                this.RandomWayNum3 = 0, this.RandomWayNum4 = 0, this.RandomWay = [0, 0], this.RandomAllWayNumber = 0,
                this.IsCopyWay = !1, this.CopyWay = "", this.MovePlankLastpos = new Laya.Vector3(0, 0, 0),
                this.CreateCannonTime = 1, this.JeckName = "Cola2", this.Cannoname = "Cannon", this.dir = new Laya.Vector3(0, 0, 0),
                this.vec = new Laya.Vector3(0, 0, 0), this.vec2 = new Laya.Vector2(0, 0), this.moveSpeed = 8,
                this.waitDieTime = 5;
        }
    }
    class Ze extends Ge {
        constructor() {
            super(...arguments), this.UseMoveWayName = "", this.UseMovePointName = "", this.NowAIMovePointNum = 0,
                this.NextAIMovePointNum = 0, this.MoveAINextPointPos = new Laya.Vector3(0, 0, 0),
                this.pointrange = 1, this.Start = !0, this.UseMoveAI = !0, this.AIMoveWayNameList = [],
                this.AIMoveWayPointList = [], this.dir = new Laya.Vector3(0, 0, 0), this.vec = new Laya.Vector3(0, 0, 0),
                this.vec2 = new Laya.Vector2(0, 0), this.moveSpeed = 7, this.YValue = 0, this.AIMoveData = [];
        }
    }
    class Qe extends Ge {
        constructor() {
            super(...arguments), this.effectId = -1, this.effectId2 = -1, this.AirSprintkeepTime = 99999,
                this.flashTime = .2, this.ySpeed = 0, this.isHaveAirSprint = 0, this.ThisPropName = "AirSprint";
        }
    }
    class $e extends Ge {
        constructor() {
            super(...arguments), this.oldRender = !1, this.nowClipName = "", this.isCanUseNext = !1,
                this.useClipName = "", this.useSpeed = 1, this.useCross = .2, this.nextUseClipName = "",
                this.nextSpeed = 1, this.nextCross = .2, this.nextPlayTime = 1, this.nowSpeed = 1,
                this.animatorSpeedScale = 1, this.banKeepTime = 0;
        }
        SetAnimation(e = 1, t = "", i = .2, o = 1, n = "", s = .1, a = 1, r = 1) {
            if (this.banKeepTime <= 0) {
                let l = e;
                this.useClipName = t, this.useCross = i * l, this.useSpeed = o * l, this.nextUseClipName = n,
                    this.nextCross = s * l, this.nextSpeed = a * l, this.nextPlayTime = r;
            }
        }
    }
    class et extends Ge {
        constructor() {
            super(...arguments), this.id = 0, this.speed = 10;
        }
    }
    class tt extends Ge {
        constructor() {
            super(...arguments), this.layerList = [], this.layerMoveScale = [], this.layeroldPos = [],
                this.hasInit = !1;
        }
    }
    class it extends Ge {
        constructor() {
            super(...arguments), this.fsmName = "", this.ban = !1;
        }
    }
    class ot extends Ge {
        constructor() {
            super(...arguments), this.buffList = [], this.speedScale = 1, this.ban = !1;
        }
    }
    class nt extends Ge {
        constructor() {
            super(...arguments), this.effectId = -1, this.iseffect = !0, this.floatKeepTime = 10,
                this.KeepTime = 99999, this.SpeedUpValue = 9;
        }
    }
    class st extends Ge {
        constructor() {
            super(...arguments), this.id = 0, this.lv = 1;
        }
    }
    class at extends Ge {
        constructor() {
            super(...arguments), this.expoDark = 0, this.iceColor = 0, this.poisonColor = 0,
                this.filters = [];
        }
    }
    class rt extends Ge { }
    class lt extends Ge {
        constructor() {
            super(...arguments), this.effectId = -1;
        }
    }
    class ht extends Ge {
        constructor() {
            super(...arguments), this.gamepropsname = " ";
        }
    }
    class dt extends Ge {
        constructor() {
            super(...arguments), this.fsmName = "Rule1", this.isReachMap = !1, this.isMapChunkOver = !1,
                this.isClearEnemy = !1, this.isReachBossLine = !1;
        }
    }
    class mt extends Ge {
        constructor() {
            super(...arguments), this.effectId = -1, this.effectId2 = -1, this.ThisPropName = "Heart",
                this.UseHeartEndToRemove = !1;
        }
    }
    class ct extends Ge {
        constructor() {
            super(...arguments), this.effectId = -1, this.IceFloorKeepTime = 999999, this.IceFloorNumber = 10,
                this.ThisPropName = "IceFloor", this.flashTime = .2;
        }
    }
    class ut extends Ge {
        constructor() {
            super(...arguments), this.effectId = -1, this.JumpHeightkeepTime = 99999, this.ISkeepSkill = !0,
                this.ySpeed = 0, this.ThisPropName = "JumpHeight", this.flashTime = .2;
        }
    }
    class pt extends Ge {
        constructor() {
            super(...arguments), this.effectId = -1, this.keepTime = 99999, this.ISkeepSkill = !0,
                this.IsRemoveOtherProp = !1, this.ySpeed = 0, this.isHaveJumpTwice = 0, this.floatKeepTime = 0,
                this.ThisPropName = "JumpTwice", this.flashTime = .2;
        }
    }
    class gt extends Ge {
        constructor() {
            super(...arguments), this.effectId = -1, this.effectId2 = -1, this.keepTime = 99999,
                this.flashTime = .2, this.KeepAirValue = -.7, this.ThisPropName = "KeepAir", this.IsEndKeepAir = !1,
                this.IsUseOtherProp = !1;
        }
    }
    class It extends Ge {
        constructor() {
            super(...arguments), this.levelName = "", this.deadYPos = -7, this.startZ = 0, this.endZ = 0,
                this.index = 0, this.isStart = !1, this.isEnd = !1, this.pathList = [], this.pathL = [],
                this.NewpathL = [], this.CommonpathList = [], this.JumppathList = [], this.WaitpathList = [],
                this.FloorpathList = [], this.FloorpathList2 = [], this.FloorpathList3 = [], this.LeavepathList = [],
                this.WaitPointValue = 6.1, this.FloorPointValue = 5.5, this.FloorPointValue2 = 9.5,
                this.FloorPointValue3 = 9.5, this.LeavePointValue = 10;
        }
    }
    class Ct extends Ge {
        constructor() {
            super(...arguments), this.layerMoveScale = new Laya.Vector2(), this.layeroldPos = new Laya.Vector2();
        }
    }
    class yt extends Ge {
        constructor() {
            super(...arguments), this.mapList = [], this.maxLenght = 3;
        }
    }
    class _t extends Ge {
        constructor() {
            super(...arguments), this.id = "", this.isLocal = !1, this.oldPos = new Laya.Vector3(0, 0, 0),
                this.oldState = 0, this.needpos = new Laya.Vector3(0, 0, 0), this.needReach = !1,
                this.belongID = "", this.Reset = !1;
        }
    }
    class ft extends Ge {
        constructor() {
            super(...arguments), this.id = 0;
        }
    }
    class St extends Ge {
        constructor() {
            super(...arguments), this.skinID = "", this.skinLv = 1, this.isSkin = !0, this.skinLvEffIsOn = !0,
                this.changeFace = "";
        }
    }
    class wt extends Ge {
        constructor() {
            super(...arguments), this.prefabName = "", this.type = "Normal", this.poolName = "",
                this.path = "", this.needCreatPool = !1, this.creatPrefab = !1, this.changeToHero = !1;
        }
    }
    wt.type_Normal = "Normal", wt.type_Spine = "Spine";
    class Lt extends Ge {
        constructor() {
            super(...arguments), this.shadow = -1, this.visible = !0, this.baseScale = 1;
        }
    }
    class vt extends Ge { }
    class At extends Ge {
        constructor() {
            super(...arguments), this.skillList = [], this.skillCdScale = 1, this.skillDmgScale = 1,
                this.triggerSkllId = "", this.banTrigger = 0, this.speedScale = 1, this.startInitSkill = [],
                this.freshUI = !1;
        }
        IsBanSkillTrigger() {
            return this.banTrigger > 0;
        }
    }
    class Ut extends Ge {
        constructor() {
            super(...arguments), this.pos = new Laya.Vector3(0, 0, 0), this.skinId = "", this.skinLv = 1;
        }
    }
    class Pt extends Ge {
        constructor() {
            super(...arguments), this.targetId = -1;
        }
    }
    class Gt extends Ge {
        constructor() {
            super(...arguments), this.showSound = "", this.destorySound = "", this.usePos = !0,
                this.delay = 0, this.optimize = !0;
        }
    }
    class Tt extends Ge {
        constructor() {
            super(...arguments), this.effectId = -1, this.isfloat = !1, this.floatKeepTime = 0;
        }
    }
    class xt extends Ge {
        constructor() {
            super(...arguments), this.effectId = -1, this.TimeSlowNumber = 10, this.ThisPropName = "TimeSlow",
                this.flashTime = .2;
        }
    }
    class Dt extends Ge { }
    class bt {
        static ComponentIdInit() {
            Ee.id = 0, Be.id = 1, Ve.id = 2, He.id = 3, Fe.id = 4, We.id = 5, ze.id = 6, Te.id = 7,
                je.id = 8, Ke.id = 9, Je.id = 10, Ye.id = 11, Xe.id = 12, qe.id = 13, Ze.id = 14,
                Qe.id = 15, $e.id = 16, et.id = 17, tt.id = 18, it.id = 19, ot.id = 20, xe.id = 21,
                De.id = 22, nt.id = 23, st.id = 24, at.id = 25, rt.id = 26, lt.id = 27, ht.id = 28,
                dt.id = 29, mt.id = 30, ct.id = 31, be.id = 32, ut.id = 33, pt.id = 34, gt.id = 35,
                It.id = 36, Re.id = 37, Ct.id = 38, yt.id = 39, _t.id = 40, ft.id = 41, St.id = 42,
                wt.id = 43, Lt.id = 44, vt.id = 45, Ne.id = 46, At.id = 47, Ut.id = 48, Pt.id = 49,
                Gt.id = 50, Me.id = 51, Tt.id = 52, xt.id = 53, ke.id = 54, Dt.id = 55, Oe.id = 56;
        }
        static GetComponentJson(e, t) {
            switch (e) {
                case this.AutoDestoryComponent:
                    {
                        let e = {};
                        return e.keepTime = t.keepTime, e.igronTimeScale = t.igronTimeScale, e;
                    }

                case this.FollowComponent:
                    {
                        let e = {};
                        return e.followTargetId = t.followTargetId, e.offset = t.offset, e.followPos = t.followPos,
                            e.followScale = t.followScale, e.followrotation = t.followrotation, e.moveTotargetOffset = t.moveTotargetOffset,
                            e.targetOffset = t.targetOffset, e.OffsetMoveSpeed = t.OffsetMoveSpeed, e.usePosLerp = t.usePosLerp,
                            e.posLerpSpeed = t.posLerpSpeed, e;
                    }

                case this.GroupComponent:
                    return {};

                case this.Render3DComponent:
                    {
                        let e = {};
                        return e.spName = t.spName, e.spPath = t.spPath, e.isSpLoad = t.isSpLoad, e.isCamera = t.isCamera,
                            e.render = t.render, e.banCull = t.banCull, e.updateTransfrom = t.updateTransfrom,
                            e.updateRotation = t.updateRotation, e.updateScale = t.updateScale, e.useLerp = t.useLerp,
                            e.lerpStart = t.lerpStart, e.sourePos = t.sourePos, e.lerpPos = t.lerpPos, e.addYByPosZ = t.addYByPosZ,
                            e.sortRender = t.sortRender, e.loadMat = t.loadMat, e;
                    }

                case this.RenderLaya2DComponent:
                    {
                        let e = {};
                        return e.spName = t.spName, e.packName = t.packName, e.defaultSprite = t.defaultSprite,
                            e.clipName = t.clipName, e.isAnimation = t.isAnimation, e.loop = t.loop, e.anchor = t.anchor,
                            e.offset = t.offset, e.rootPos = t.rootPos, e.rootRotaion = t.rootRotaion, e.reloadByPath = t.reloadByPath,
                            e.isSpLoad = t.isSpLoad, e.baseScale = t.baseScale, e.baseZorder = t.baseZorder,
                            e.render = t.render, e.updateTransfrom = t.updateTransfrom, e.updateRotation = t.updateRotation,
                            e.updateScale = t.updateScale, e.useLerp = t.useLerp, e.lerpPos = t.lerpPos, e.localPos = t.localPos,
                            e.addYByPosZ = t.addYByPosZ, e;
                    }

                case this.RenderSpine2DComponent:
                    {
                        let e = {};
                        return e.spName = t.spName, e.spPath = t.spPath, e.defaultClip = t.defaultClip,
                            e.loop = t.loop, e.isEasyMode = t.isEasyMode, e.isSpLoad = t.isSpLoad, e.baseScale = t.baseScale,
                            e.baseZorder = t.baseZorder, e.render = t.render, e.updateTransfrom = t.updateTransfrom,
                            e.updateRotation = t.updateRotation, e.updateScale = t.updateScale, e.useLerp = t.useLerp,
                            e.lerpPos = t.lerpPos, e.localPos = t.localPos, e.addYByPosZ = t.addYByPosZ, e;
                    }

                case this.RigidBodyComponent:
                    {
                        let e = {};
                        return e.vec = t.vec, e.angleVec = t.angleVec, e.useGravity = t.useGravity, e.igroneTimeScale = t.igroneTimeScale,
                            e.useBounce = t.useBounce, e.bounce = t.bounce, e.bounceY = t.bounceY, e;
                    }

                case this.TransformComponent:
                    {
                        let e = {};
                        return e.isInCameraArea = t.isInCameraArea, e.pos = t.pos, e.scale = t.scale, e.rotation = t.rotation,
                            e;
                    }

                case this.Cover3DSFViewComponent:
                    {
                        let e = {};
                        return e.floatDis = t.floatDis, e.list = t.list, e.moveSpeed = t.moveSpeed, e.touchMoveSpeed = t.touchMoveSpeed,
                            e.oldFloatDis = t.oldFloatDis, e;
                    }

                case this.CoverPlayerHudComponent:
                    return {};

                case this.ProvinceHudComponent:
                    {
                        let e = {};
                        return e.rank = t.rank, e;
                    }

                case this.ProvincePlatformComponent:
                    {
                        let e = {};
                        return e.list = t.list, e.isShow = t.isShow, e.showReady = t.showReady, e.index = t.index,
                            e;
                    }

                case this.AddSpeedItemComponent:
                    {
                        let e = {};
                        return e.levelName = t.levelName, e.deadYPos = t.deadYPos, e.startZ = t.startZ,
                            e.endZ = t.endZ, e.index = t.index, e;
                    }

                case this.AIComponent:
                    {
                        let e = {};
                        return e.pointrange = t.pointrange, e.AIWaitTimeForStargame = t.AIWaitTimeForStargame,
                            e.LoadNum = t.LoadNum, e.FinishSave = t.FinishSave, e.FinishLoad = t.FinishLoad,
                            e.LastPos = t.LastPos, e.NextPosVector3 = t.NextPosVector3, e.AINearPoint = t.AINearPoint,
                            e.UseAI = t.UseAI, e.AINearPointDataList = t.AINearPointDataList, e.changePoint = t.changePoint,
                            e.AINowPoint = t.AINowPoint, e.AiReadPointNumber = t.AiReadPointNumber, e.AiReadPointTime = t.AiReadPointTime,
                            e.IsWaiting = t.IsWaiting, e.IsCanRevive = t.IsCanRevive, e.AIIsJumpforNearMovePointStar = t.AIIsJumpforNearMovePointStar,
                            e.AIForCannonNum = t.AIForCannonNum, e.AIStopTime = t.AIStopTime, e.AIGoNextPointUsseTime = t.AIGoNextPointUsseTime,
                            e.RandomWayNum1 = t.RandomWayNum1, e.RandomWayNum2 = t.RandomWayNum2, e.RandomWayNum3 = t.RandomWayNum3,
                            e.RandomWayNum4 = t.RandomWayNum4, e.RandomWay = t.RandomWay, e.IsCopyWay = t.IsCopyWay,
                            e.CopyWay = t.CopyWay, e.MovePlankLastpos = t.MovePlankLastpos, e.CreateCannonTime = t.CreateCannonTime,
                            e.JeckName = t.JeckName, e.Cannoname = t.Cannoname, e.dir = t.dir, e.vec = t.vec,
                            e.vec2 = t.vec2, e.moveSpeed = t.moveSpeed, e.waitDieTime = t.waitDieTime, e;
                    }

                case this.AIMoveComponent:
                    {
                        let e = {};
                        return e.UseMoveWayName = t.UseMoveWayName, e.UseMovePointName = t.UseMovePointName,
                            e.NowAIMovePointNum = t.NowAIMovePointNum, e.NextAIMovePointNum = t.NextAIMovePointNum,
                            e.MoveAINextPointPos = t.MoveAINextPointPos, e.pointrange = t.pointrange, e.Start = t.Start,
                            e.UseMoveAI = t.UseMoveAI, e.AIMoveWayNameList = t.AIMoveWayNameList, e.AIMoveWayPointList = t.AIMoveWayPointList,
                            e.dir = t.dir, e.vec = t.vec, e.vec2 = t.vec2, e.moveSpeed = t.moveSpeed, e.YValue = t.YValue,
                            e;
                    }

                case this.AirSprintComponent:
                    {
                        let e = {};
                        return e.effectId = t.effectId, e.effectId2 = t.effectId2, e.AirSprintkeepTime = t.AirSprintkeepTime,
                            e.flashTime = t.flashTime, e.ySpeed = t.ySpeed, e.isHaveAirSprint = t.isHaveAirSprint,
                            e.ThisPropName = t.ThisPropName, e;
                    }

                case this.AnimatorComponent:
                    {
                        let e = {};
                        return e.oldRender = t.oldRender, e.nowClipName = t.nowClipName, e.isCanUseNext = t.isCanUseNext,
                            e.useClipName = t.useClipName, e.useSpeed = t.useSpeed, e.useCross = t.useCross,
                            e.nextUseClipName = t.nextUseClipName, e.nextSpeed = t.nextSpeed, e.nextCross = t.nextCross,
                            e.nextPlayTime = t.nextPlayTime, e.nowSpeed = t.nowSpeed, e.animatorSpeedScale = t.animatorSpeedScale,
                            e.banKeepTime = t.banKeepTime, e;
                    }

                case this.BedComponent:
                    {
                        let e = {};
                        return e.id = t.id, e.speed = t.speed, e;
                    }

                case this.BgMoveComponent:
                    {
                        let e = {};
                        return e.layerList = t.layerList, e.layerMoveScale = t.layerMoveScale, e.layeroldPos = t.layeroldPos,
                            e.hasInit = t.hasInit, e;
                    }

                case this.BTFSMComponent:
                    {
                        let e = {};
                        return e.fsmName = t.fsmName, e.ban = t.ban, e;
                    }

                case this.BuffComponent:
                    {
                        let e = {};
                        return e.speedScale = t.speedScale, e.ban = t.ban, e;
                    }

                case this.CameraComponent:
                    {
                        let e = {};
                        return e.state = t.state, e.followTargetId = t.followTargetId, e.zDis = t.zDis,
                            e.offset = t.offset, e.angleX = t.angleX, e.angleY = t.angleY, e.feildOfView = t.feildOfView,
                            e.useShake = t.useShake, e.shakeTime = t.shakeTime, e.shakeValue = t.shakeValue,
                            e.bgPath = t.bgPath, e.angleOffset = t.angleOffset, e;
                    }

                case this.CannonComponent:
                    {
                        let e = {};
                        return e.angleY = t.angleY, e.angleX = t.angleX, e.targetId = t.targetId, e.step = t.step,
                            e.startY = t.startY, e.time = t.time, e;
                    }

                case this.CreateFollowerItemsComponent:
                    {
                        let e = {};
                        return e.effectId = t.effectId, e.iseffect = t.iseffect, e.floatKeepTime = t.floatKeepTime,
                            e.KeepTime = t.KeepTime, e.SpeedUpValue = t.SpeedUpValue, e;
                    }

                case this.EffSkinLevelComponent:
                    {
                        let e = {};
                        return e.id = t.id, e.lv = t.lv, e;
                    }

                case this.FiltersComponent:
                    {
                        let e = {};
                        return e.expoDark = t.expoDark, e.iceColor = t.iceColor, e.poisonColor = t.poisonColor,
                            e;
                    }

                case this.FinishTargetComponent:
                    return {};

                case this.FlyingRoadComponent:
                    {
                        let e = {};
                        return e.effectId = t.effectId, e;
                    }

                case this.GamePropsComponent:
                    {
                        let e = {};
                        return e.gamepropsname = t.gamepropsname, e;
                    }

                case this.GameRuleComponent:
                    {
                        let e = {};
                        return e.fsmName = t.fsmName, e.isReachMap = t.isReachMap, e.isMapChunkOver = t.isMapChunkOver,
                            e.isClearEnemy = t.isClearEnemy, e.isReachBossLine = t.isReachBossLine, e;
                    }

                case this.HeartComponent:
                    {
                        let e = {};
                        return e.effectId = t.effectId, e.effectId2 = t.effectId2, e.ThisPropName = t.ThisPropName,
                            e.UseHeartEndToRemove = t.UseHeartEndToRemove, e;
                    }

                case this.IceFloorComponet:
                    {
                        let e = {};
                        return e.effectId = t.effectId, e.IceFloorKeepTime = t.IceFloorKeepTime, e.IceFloorNumber = t.IceFloorNumber,
                            e.ThisPropName = t.ThisPropName, e.flashTime = t.flashTime, e;
                    }

                case this.JetpackComponent:
                    {
                        let e = {};
                        return e.effectId = t.effectId, e.keepTime = t.keepTime, e.flashTime = t.flashTime,
                            e.topY = t.topY, e.ySpeed = t.ySpeed, e.fly = t.fly, e.isfloat = t.isfloat, e.floatKeepTime = t.floatKeepTime,
                            e.SpeedUpValue = t.SpeedUpValue, e;
                    }

                case this.JumpHeightComponent:
                    {
                        let e = {};
                        return e.effectId = t.effectId, e.JumpHeightkeepTime = t.JumpHeightkeepTime, e.ISkeepSkill = t.ISkeepSkill,
                            e.ySpeed = t.ySpeed, e.ThisPropName = t.ThisPropName, e.flashTime = t.flashTime,
                            e;
                    }

                case this.JumpTwiceComponent:
                    {
                        let e = {};
                        return e.effectId = t.effectId, e.keepTime = t.keepTime, e.ISkeepSkill = t.ISkeepSkill,
                            e.IsRemoveOtherProp = t.IsRemoveOtherProp, e.ySpeed = t.ySpeed, e.isHaveJumpTwice = t.isHaveJumpTwice,
                            e.floatKeepTime = t.floatKeepTime, e.ThisPropName = t.ThisPropName, e.flashTime = t.flashTime,
                            e;
                    }

                case this.KeepAirComponent:
                    {
                        let e = {};
                        return e.effectId = t.effectId, e.effectId2 = t.effectId2, e.keepTime = t.keepTime,
                            e.flashTime = t.flashTime, e.KeepAirValue = t.KeepAirValue, e.ThisPropName = t.ThisPropName,
                            e.IsEndKeepAir = t.IsEndKeepAir, e.IsUseOtherProp = t.IsUseOtherProp, e;
                    }

                case this.LevelComponent:
                    {
                        let e = {};
                        return e.levelName = t.levelName, e.deadYPos = t.deadYPos, e.startZ = t.startZ,
                            e.endZ = t.endZ, e.index = t.index, e.isStart = t.isStart, e.isEnd = t.isEnd, e.CommonpathList = t.CommonpathList,
                            e.JumppathList = t.JumppathList, e.WaitpathList = t.WaitpathList, e.FloorpathList = t.FloorpathList,
                            e.FloorpathList2 = t.FloorpathList2, e.FloorpathList3 = t.FloorpathList3, e.LeavepathList = t.LeavepathList,
                            e.WaitPointValue = t.WaitPointValue, e.FloorPointValue = t.FloorPointValue, e.FloorPointValue2 = t.FloorPointValue2,
                            e.FloorPointValue3 = t.FloorPointValue3, e.LeavePointValue = t.LeavePointValue,
                            e;
                    }

                case this.LocalPlayerComponent:
                    return {};

                case this.MapBgMoveComponent:
                    {
                        let e = {};
                        return e.layerMoveScale = t.layerMoveScale, e.layeroldPos = t.layeroldPos, e;
                    }

                case this.MapComponent:
                    {
                        let e = {};
                        return e.mapList = t.mapList, e.maxLenght = t.maxLenght, e;
                    }

                case this.MultiplayerComponent:
                    {
                        let e = {};
                        return e.id = t.id, e.isLocal = t.isLocal, e.oldPos = t.oldPos, e.oldState = t.oldState,
                            e.needpos = t.needpos, e.needReach = t.needReach, e.belongID = t.belongID, e.Reset = t.Reset,
                            e;
                    }

                case this.NewComponent:
                    {
                        let e = {};
                        return e.id = t.id, e;
                    }

                case this.PlayerSkinComponent:
                    {
                        let e = {};
                        return e.skinID = t.skinID, e.skinLv = t.skinLv, e.isSkin = t.isSkin, e.skinLvEffIsOn = t.skinLvEffIsOn,
                            e.changeFace = t.changeFace, e;
                    }

                case this.PreLoadComponent:
                    {
                        let e = {};
                        return e.prefabName = t.prefabName, e.type = t.type, e.poolName = t.poolName, e.path = t.path,
                            e.needCreatPool = t.needCreatPool, e.creatPrefab = t.creatPrefab, e.changeToHero = t.changeToHero,
                            e;
                    }

                case this.ShadowComponent:
                    {
                        let e = {};
                        return e.shadow = t.shadow, e.visible = t.visible, e.baseScale = t.baseScale, e;
                    }

                case this.ShakeCameraComponent:
                    return {};

                case this.SizeComponent:
                    {
                        let e = {};
                        return e.effectId = t.effectId, e.iseffect = t.iseffect, e.floatKeepTime = t.floatKeepTime,
                            e.KeepTime = t.KeepTime, e.SpeedUpValue = t.SpeedUpValue, e.ThisPropName = t.ThisPropName,
                            e;
                    }

                case this.SkillComponent:
                    {
                        let e = {};
                        return e.skillCdScale = t.skillCdScale, e.skillDmgScale = t.skillDmgScale, e.triggerSkllId = t.triggerSkllId,
                            e.banTrigger = t.banTrigger, e.speedScale = t.speedScale, e.startInitSkill = t.startInitSkill,
                            e.freshUI = t.freshUI, e;
                    }

                case this.SkinDebrisComponent:
                    {
                        let e = {};
                        return e.pos = t.pos, e;
                    }

                case this.SmothFollowComponent:
                    {
                        let e = {};
                        return e.targetId = t.targetId, e;
                    }

                case this.SoundComponent:
                    {
                        let e = {};
                        return e.showSound = t.showSound, e.destorySound = t.destorySound, e.usePos = t.usePos,
                            e.delay = t.delay, e.optimize = t.optimize, e;
                    }

                case this.SpeedComponent:
                    {
                        let e = {};
                        return e.effectId = t.effectId, e.floatKeepTime = t.floatKeepTime, e.SpeedKeepTime = t.SpeedKeepTime,
                            e.SpeedUpValue = t.SpeedUpValue, e.ThisPropName = t.ThisPropName, e.flashTime = t.flashTime,
                            e;
                    }

                case this.TestComponent:
                    {
                        let e = {};
                        return e.effectId = t.effectId, e.isfloat = t.isfloat, e.floatKeepTime = t.floatKeepTime,
                            e;
                    }

                case this.TimeSlowComponet:
                    {
                        let e = {};
                        return e.effectId = t.effectId, e.TimeSlowNumber = t.TimeSlowNumber, e.ThisPropName = t.ThisPropName,
                            e.flashTime = t.flashTime, e;
                    }

                case this.UnitComponent:
                    {
                        let e = {};
                        return e.skinTime = t.skinTime, e.heroUId = t.heroUId, e.isSkinPos = t.isSkinPos,
                            e.skinPos = t.skinPos, e.ReHeartStep = t.ReHeartStep, e.ReHeartTime = t.ReHeartTime,
                            e.ReliveEnd = t.ReliveEnd, e.IsPlayerJump = t.IsPlayerJump, e.AirSprintGoValue = t.AirSprintGoValue,
                            e.IsUseAirSprint = t.IsUseAirSprint, e.IsAirSprintEnd = t.IsAirSprintEnd, e.IsKeepAirPlay = t.IsKeepAirPlay,
                            e.HeroIsHaveIceFloor = t.HeroIsHaveIceFloor, e.HeroInNextLevel = t.HeroInNextLevel,
                            e.HeroInNextLevelNumber = t.HeroInNextLevelNumber, e.HeroHaveJumpKeyNumber = t.HeroHaveJumpKeyNumber,
                            e.HeroAllJumpKeyNumber = t.HeroAllJumpKeyNumber, e.propList = t.propList, e.Istanhuang = t.Istanhuang,
                            e.IsAIPlayer = t.IsAIPlayer, e.IsAIMove = t.IsAIMove, e.IsOnMovePlatform = t.IsOnMovePlatform,
                            e.UseCannon = t.UseCannon, e.CannonPower = t.CannonPower, e.UseJetpack = t.UseJetpack,
                            e.GivePower = t.GivePower, e.UsePower = t.UsePower, e.isOnNote = t.isOnNote, e.nowLevelId = t.nowLevelId,
                            e.dir = t.dir, e.addSpeed = t.addSpeed, e.moveSpeed = t.moveSpeed, e.DefmoveSpeed = t.DefmoveSpeed,
                            e.moveSpeedUpValue = t.moveSpeedUpValue, e.jackSpeedUpValue = t.jackSpeedUpValue,
                            e.force = t.force, e.TimeSaling = t.TimeSaling, e.HpMax = t.HpMax, e.HpNow = t.HpNow,
                            e.IsSavePos = t.IsSavePos, e.atkY = t.atkY, e.atkY_move = t.atkY_move, e.atkY_spring = t.atkY_spring,
                            e.angle = t.angle, e.viewYangle = t.viewYangle, e.viewXangle = t.viewXangle, e.upEndTime = t.upEndTime,
                            e.upupTime = t.upupTime, e.upupRoationY = t.upupRoationY, e.jumpTime = t.jumpTime,
                            e.jumpTrigger = t.jumpTrigger, e.jumpFailAllowTime = t.jumpFailAllowTime, e.flyroadStage = t.flyroadStage,
                            e.flyroadTime = t.flyroadTime, e.fallTime = t.fallTime, e.UpYes = t.UpYes, e.idleTime = t.idleTime,
                            e.idleIndex = t.idleIndex, e.idleIsLoop = t.idleIsLoop, e.clipSpeed_Run = t.clipSpeed_Run,
                            e.fallY = t.fallY, e.fallYMax = t.fallYMax, e.state = t.state, e.isAtk = t.isAtk,
                            e.targetPos = t.targetPos, e.modelTarget = t.modelTarget, e.nowCheckPoint = t.nowCheckPoint,
                            e.nowCheckPointPosition = t.nowCheckPointPosition, e.useInput = t.useInput, e.playIndex = t.playIndex,
                            e.ctrlYSpeed = t.ctrlYSpeed, e.ySpeed = t.ySpeed, e.runClip = t.runClip, e.idleClip = t.idleClip,
                            e.fallClip = t.fallClip, e.jumpClip = t.jumpClip, e.DieClip = t.DieClip, e.idleClip2 = t.idleClip2,
                            e.idleClip3 = t.idleClip3, e.useTime = t.useTime, e.jumpKey = t.jumpKey, e.TimeDownKey = t.TimeDownKey,
                            e.TimeNormal = t.TimeNormal, e.TimeUpKey = t.TimeUpKey, e.Pointtype1 = t.Pointtype1,
                            e.banLogic = t.banLogic, e.intersectionPoint = t.intersectionPoint, e.addX = t.addX,
                            e.addZ = t.addZ, e.movePosMy = t.movePosMy, e.moveaddY = t.moveaddY, e;
                    }

                case this.LayaColliderComponent:
                case this.LayaRigidBodyComponent:
                    return {};
            }
            return null;
        }
        static LoadComponentJson(e, t, i) {
            switch (e) {
                case this.AutoDestoryComponent:
                    {
                        let e = t.GetComponent(Ee);
                        e.keepTime = i.keepTime, e.igronTimeScale = i.igronTimeScale;
                    }
                    break;

                case this.FollowComponent:
                    {
                        let e = t.GetComponent(Be);
                        e.followTargetId = i.followTargetId, e.offset = new Laya.Vector3(i.offset.x, i.offset.y, i.offset.z),
                            e.followPos = i.followPos, e.followScale = i.followScale, e.followrotation = i.followrotation,
                            e.moveTotargetOffset = i.moveTotargetOffset, e.targetOffset = new Laya.Vector3(i.targetOffset.x, i.targetOffset.y, i.targetOffset.z),
                            e.OffsetMoveSpeed = i.OffsetMoveSpeed, e.usePosLerp = i.usePosLerp, e.posLerpSpeed = i.posLerpSpeed;
                    }
                    break;

                case this.GroupComponent:
                    t.GetComponent(Ve);
                    break;

                case this.Render3DComponent:
                    {
                        let e = t.GetComponent(He);
                        e.spName = i.spName, e.spPath = i.spPath, e.isSpLoad = i.isSpLoad, e.isCamera = i.isCamera,
                            e.render = i.render, e.banCull = i.banCull, e.updateTransfrom = i.updateTransfrom,
                            e.updateRotation = i.updateRotation, e.updateScale = i.updateScale, e.useLerp = i.useLerp,
                            e.lerpStart = i.lerpStart, e.sourePos = new Laya.Vector3(i.sourePos.x, i.sourePos.y, i.sourePos.z);
                        for (let t = 0; t < i.lerpPos.lenght; t++) e.lerpPos.push(new Laya.Vector3(i.lerpPos[t].x, i.lerpPos[t].y, i.lerpPos[t].z));
                        e.addYByPosZ = i.addYByPosZ, e.sortRender = i.sortRender, e.loadMat = i.loadMat;
                    }
                    break;

                case this.RenderLaya2DComponent:
                    {
                        let e = t.GetComponent(Fe);
                        e.spName = i.spName, e.packName = i.packName, e.defaultSprite = i.defaultSprite,
                            e.clipName = i.clipName, e.isAnimation = i.isAnimation, e.loop = i.loop, e.anchor = new Laya.Vector2(i.anchor.x, i.anchor.y),
                            e.offset = new Laya.Vector2(i.offset.x, i.offset.y), e.rootPos = new Laya.Vector2(i.rootPos.x, i.rootPos.y),
                            e.rootRotaion = i.rootRotaion, e.reloadByPath = i.reloadByPath, e.isSpLoad = i.isSpLoad,
                            e.baseScale = i.baseScale, e.baseZorder = i.baseZorder, e.render = i.render, e.updateTransfrom = i.updateTransfrom,
                            e.updateRotation = i.updateRotation, e.updateScale = i.updateScale, e.useLerp = i.useLerp;
                        for (let t = 0; t < i.lerpPos.lenght; t++) e.lerpPos.push(new Laya.Vector3(i.lerpPos[t].x, i.lerpPos[t].y, i.lerpPos[t].z));
                        e.localPos = new Laya.Vector3(i.localPos.x, i.localPos.y, i.localPos.z), e.addYByPosZ = i.addYByPosZ;
                    }
                    break;

                case this.RenderSpine2DComponent:
                    {
                        let e = t.GetComponent(We);
                        e.spName = i.spName, e.spPath = i.spPath, e.defaultClip = i.defaultClip, e.loop = i.loop,
                            e.isEasyMode = i.isEasyMode, e.isSpLoad = i.isSpLoad, e.baseScale = i.baseScale,
                            e.baseZorder = i.baseZorder, e.render = i.render, e.updateTransfrom = i.updateTransfrom,
                            e.updateRotation = i.updateRotation, e.updateScale = i.updateScale, e.useLerp = i.useLerp;
                        for (let t = 0; t < i.lerpPos.lenght; t++) e.lerpPos.push(new Laya.Vector3(i.lerpPos[t].x, i.lerpPos[t].y, i.lerpPos[t].z));
                        e.localPos = new Laya.Vector3(i.localPos.x, i.localPos.y, i.localPos.z), e.addYByPosZ = i.addYByPosZ;
                    }
                    break;

                case this.RigidBodyComponent:
                    {
                        let e = t.GetComponent(ze);
                        e.vec = new Laya.Vector3(i.vec.x, i.vec.y, i.vec.z), e.angleVec = new Laya.Vector3(i.angleVec.x, i.angleVec.y, i.angleVec.z),
                            e.useGravity = i.useGravity, e.igroneTimeScale = i.igroneTimeScale, e.useBounce = i.useBounce,
                            e.bounce = i.bounce, e.bounceY = i.bounceY;
                    }
                    break;

                case this.TransformComponent:
                    {
                        let e = t.GetComponent(Te);
                        e.isInCameraArea = i.isInCameraArea, e.pos = new Laya.Vector3(i.pos.x, i.pos.y, i.pos.z),
                            e.scale = new Laya.Vector3(i.scale.x, i.scale.y, i.scale.z), e.rotation = new Laya.Vector3(i.rotation.x, i.rotation.y, i.rotation.z);
                    }
                    break;

                case this.Cover3DSFViewComponent:
                    {
                        let e = t.GetComponent(je);
                        e.floatDis = i.floatDis, e.list = i.list, e.moveSpeed = i.moveSpeed, e.touchMoveSpeed = i.touchMoveSpeed,
                            e.oldFloatDis = i.oldFloatDis;
                    }
                    break;

                case this.CoverPlayerHudComponent:
                    t.GetComponent(Ke);
                    break;

                case this.ProvinceHudComponent:
                    t.GetComponent(Je).rank = i.rank;
                    break;

                case this.ProvincePlatformComponent:
                    {
                        let e = t.GetComponent(Ye);
                        e.list = i.list, e.isShow = i.isShow, e.showReady = i.showReady, e.index = i.index;
                    }
                    break;

                case this.AddSpeedItemComponent:
                    {
                        let e = t.GetComponent(Xe);
                        e.levelName = i.levelName, e.deadYPos = i.deadYPos, e.startZ = i.startZ, e.endZ = i.endZ,
                            e.index = i.index;
                    }
                    break;

                case this.AIComponent:
                    {
                        let e = t.GetComponent(qe);
                        e.pointrange = i.pointrange, e.AIWaitTimeForStargame = i.AIWaitTimeForStargame,
                            e.LoadNum = i.LoadNum, e.FinishSave = i.FinishSave, e.FinishLoad = i.FinishLoad,
                            e.LastPos = new Laya.Vector3(i.LastPos.x, i.LastPos.y, i.LastPos.z), e.NextPosVector3 = new Laya.Vector3(i.NextPosVector3.x, i.NextPosVector3.y, i.NextPosVector3.z),
                            e.AINearPoint = new Laya.Vector3(i.AINearPoint.x, i.AINearPoint.y, i.AINearPoint.z),
                            e.UseAI = i.UseAI, e.AINearPointDataList = i.AINearPointDataList, e.changePoint = i.changePoint,
                            e.AINowPoint = i.AINowPoint, e.AiReadPointNumber = i.AiReadPointNumber, e.AiReadPointTime = i.AiReadPointTime,
                            e.IsWaiting = i.IsWaiting, e.IsCanRevive = i.IsCanRevive, e.AIIsJumpforNearMovePointStar = i.AIIsJumpforNearMovePointStar,
                            e.AIForCannonNum = i.AIForCannonNum, e.AIStopTime = i.AIStopTime, e.AIGoNextPointUsseTime = i.AIGoNextPointUsseTime,
                            e.RandomWayNum1 = i.RandomWayNum1, e.RandomWayNum2 = i.RandomWayNum2, e.RandomWayNum3 = i.RandomWayNum3,
                            e.RandomWayNum4 = i.RandomWayNum4, e.RandomWay = i.RandomWay, e.IsCopyWay = i.IsCopyWay,
                            e.CopyWay = i.CopyWay, e.MovePlankLastpos = new Laya.Vector3(i.MovePlankLastpos.x, i.MovePlankLastpos.y, i.MovePlankLastpos.z),
                            e.CreateCannonTime = i.CreateCannonTime, e.JeckName = i.JeckName, e.Cannoname = i.Cannoname,
                            e.dir = new Laya.Vector3(i.dir.x, i.dir.y, i.dir.z), e.vec = new Laya.Vector3(i.vec.x, i.vec.y, i.vec.z),
                            e.vec2 = new Laya.Vector2(i.vec2.x, i.vec2.y), e.moveSpeed = i.moveSpeed, e.waitDieTime = i.waitDieTime;
                    }
                    break;

                case this.AIMoveComponent:
                    {
                        let e = t.GetComponent(Ze);
                        e.UseMoveWayName = i.UseMoveWayName, e.UseMovePointName = i.UseMovePointName, e.NowAIMovePointNum = i.NowAIMovePointNum,
                            e.NextAIMovePointNum = i.NextAIMovePointNum, e.MoveAINextPointPos = new Laya.Vector3(i.MoveAINextPointPos.x, i.MoveAINextPointPos.y, i.MoveAINextPointPos.z),
                            e.pointrange = i.pointrange, e.Start = i.Start, e.UseMoveAI = i.UseMoveAI, e.AIMoveWayNameList = i.AIMoveWayNameList;
                        for (let t = 0; t < i.AIMoveWayPointList.lenght; t++) e.AIMoveWayPointList.push(new Laya.Vector3(i.AIMoveWayPointList[t].x, i.AIMoveWayPointList[t].y, i.AIMoveWayPointList[t].z));
                        e.dir = new Laya.Vector3(i.dir.x, i.dir.y, i.dir.z), e.vec = new Laya.Vector3(i.vec.x, i.vec.y, i.vec.z),
                            e.vec2 = new Laya.Vector2(i.vec2.x, i.vec2.y), e.moveSpeed = i.moveSpeed, e.YValue = i.YValue;
                    }
                    break;

                case this.AirSprintComponent:
                    {
                        let e = t.GetComponent(Qe);
                        e.effectId = i.effectId, e.effectId2 = i.effectId2, e.AirSprintkeepTime = i.AirSprintkeepTime,
                            e.flashTime = i.flashTime, e.ySpeed = i.ySpeed, e.isHaveAirSprint = i.isHaveAirSprint,
                            e.ThisPropName = i.ThisPropName;
                    }
                    break;

                case this.AnimatorComponent:
                    {
                        let e = t.GetComponent($e);
                        e.oldRender = i.oldRender, e.nowClipName = i.nowClipName, e.isCanUseNext = i.isCanUseNext,
                            e.useClipName = i.useClipName, e.useSpeed = i.useSpeed, e.useCross = i.useCross,
                            e.nextUseClipName = i.nextUseClipName, e.nextSpeed = i.nextSpeed, e.nextCross = i.nextCross,
                            e.nextPlayTime = i.nextPlayTime, e.nowSpeed = i.nowSpeed, e.animatorSpeedScale = i.animatorSpeedScale,
                            e.banKeepTime = i.banKeepTime;
                    }
                    break;

                case this.BedComponent:
                    {
                        let e = t.GetComponent(et);
                        e.id = i.id, e.speed = i.speed;
                    }
                    break;

                case this.BgMoveComponent:
                    {
                        let e = t.GetComponent(tt);
                        e.layerList = i.layerList;
                        for (let t = 0; t < i.layerMoveScale.lenght; t++) e.layerMoveScale.push(new Laya.Vector2(i.layerMoveScale[t].x, i.layerMoveScale[t].y));
                        for (let t = 0; t < i.layeroldPos.lenght; t++) e.layeroldPos.push(new Laya.Vector2(i.layeroldPos[t].x, i.layeroldPos[t].y));
                        e.hasInit = i.hasInit;
                    }
                    break;

                case this.BTFSMComponent:
                    {
                        let e = t.GetComponent(it);
                        e.fsmName = i.fsmName, e.ban = i.ban;
                    }
                    break;

                case this.BuffComponent:
                    {
                        let e = t.GetComponent(ot);
                        e.speedScale = i.speedScale, e.ban = i.ban;
                    }
                    break;

                case this.CameraComponent:
                    {
                        let e = t.GetComponent(xe);
                        e.state = i.state, e.followTargetId = i.followTargetId, e.zDis = i.zDis, e.offset = new Laya.Vector3(i.offset.x, i.offset.y, i.offset.z),
                            e.angleX = i.angleX, e.angleY = i.angleY, e.feildOfView = i.feildOfView, e.useShake = i.useShake,
                            e.shakeTime = i.shakeTime, e.shakeValue = i.shakeValue, e.bgPath = i.bgPath, e.angleOffset = new Laya.Vector3(i.angleOffset.x, i.angleOffset.y, i.angleOffset.z);
                    }
                    break;

                case this.CannonComponent:
                    {
                        let e = t.GetComponent(De);
                        e.angleY = i.angleY, e.angleX = i.angleX, e.targetId = i.targetId, e.step = i.step,
                            e.startY = i.startY, e.time = i.time;
                    }
                    break;

                case this.CreateFollowerItemsComponent:
                    {
                        let e = t.GetComponent(nt);
                        e.effectId = i.effectId, e.iseffect = i.iseffect, e.floatKeepTime = i.floatKeepTime,
                            e.KeepTime = i.KeepTime, e.SpeedUpValue = i.SpeedUpValue;
                    }
                    break;

                case this.EffSkinLevelComponent:
                    {
                        let e = t.GetComponent(st);
                        e.id = i.id, e.lv = i.lv;
                    }
                    break;

                case this.FiltersComponent:
                    {
                        let e = t.GetComponent(at);
                        e.expoDark = i.expoDark, e.iceColor = i.iceColor, e.poisonColor = i.poisonColor;
                    }
                    break;

                case this.FinishTargetComponent:
                    t.GetComponent(rt);
                    break;

                case this.FlyingRoadComponent:
                    t.GetComponent(lt).effectId = i.effectId;
                    break;

                case this.GamePropsComponent:
                    t.GetComponent(ht).gamepropsname = i.gamepropsname;
                    break;

                case this.GameRuleComponent:
                    {
                        let e = t.GetComponent(dt);
                        e.fsmName = i.fsmName, e.isReachMap = i.isReachMap, e.isMapChunkOver = i.isMapChunkOver,
                            e.isClearEnemy = i.isClearEnemy, e.isReachBossLine = i.isReachBossLine;
                    }
                    break;

                case this.HeartComponent:
                    {
                        let e = t.GetComponent(mt);
                        e.effectId = i.effectId, e.effectId2 = i.effectId2, e.ThisPropName = i.ThisPropName,
                            e.UseHeartEndToRemove = i.UseHeartEndToRemove;
                    }
                    break;

                case this.IceFloorComponet:
                    {
                        let e = t.GetComponent(ct);
                        e.effectId = i.effectId, e.IceFloorKeepTime = i.IceFloorKeepTime, e.IceFloorNumber = i.IceFloorNumber,
                            e.ThisPropName = i.ThisPropName, e.flashTime = i.flashTime;
                    }
                    break;

                case this.JetpackComponent:
                    {
                        let e = t.GetComponent(be);
                        e.effectId = i.effectId, e.keepTime = i.keepTime, e.flashTime = i.flashTime, e.topY = i.topY,
                            e.ySpeed = i.ySpeed, e.fly = i.fly, e.isfloat = i.isfloat, e.floatKeepTime = i.floatKeepTime,
                            e.SpeedUpValue = i.SpeedUpValue;
                    }
                    break;

                case this.JumpHeightComponent:
                    {
                        let e = t.GetComponent(ut);
                        e.effectId = i.effectId, e.JumpHeightkeepTime = i.JumpHeightkeepTime, e.ISkeepSkill = i.ISkeepSkill,
                            e.ySpeed = i.ySpeed, e.ThisPropName = i.ThisPropName, e.flashTime = i.flashTime;
                    }
                    break;

                case this.JumpTwiceComponent:
                    {
                        let e = t.GetComponent(pt);
                        e.effectId = i.effectId, e.keepTime = i.keepTime, e.ISkeepSkill = i.ISkeepSkill,
                            e.IsRemoveOtherProp = i.IsRemoveOtherProp, e.ySpeed = i.ySpeed, e.isHaveJumpTwice = i.isHaveJumpTwice,
                            e.floatKeepTime = i.floatKeepTime, e.ThisPropName = i.ThisPropName, e.flashTime = i.flashTime;
                    }
                    break;

                case this.KeepAirComponent:
                    {
                        let e = t.GetComponent(gt);
                        e.effectId = i.effectId, e.effectId2 = i.effectId2, e.keepTime = i.keepTime, e.flashTime = i.flashTime,
                            e.KeepAirValue = i.KeepAirValue, e.ThisPropName = i.ThisPropName, e.IsEndKeepAir = i.IsEndKeepAir,
                            e.IsUseOtherProp = i.IsUseOtherProp;
                    }
                    break;

                case this.LevelComponent:
                    {
                        let e = t.GetComponent(It);
                        e.levelName = i.levelName, e.deadYPos = i.deadYPos, e.startZ = i.startZ, e.endZ = i.endZ,
                            e.index = i.index, e.isStart = i.isStart, e.isEnd = i.isEnd, e.CommonpathList = i.CommonpathList,
                            e.JumppathList = i.JumppathList, e.WaitpathList = i.WaitpathList, e.FloorpathList = i.FloorpathList,
                            e.FloorpathList2 = i.FloorpathList2, e.FloorpathList3 = i.FloorpathList3, e.LeavepathList = i.LeavepathList,
                            e.WaitPointValue = i.WaitPointValue, e.FloorPointValue = i.FloorPointValue, e.FloorPointValue2 = i.FloorPointValue2,
                            e.FloorPointValue3 = i.FloorPointValue3, e.LeavePointValue = i.LeavePointValue;
                    }
                    break;

                case this.LocalPlayerComponent:
                    t.GetComponent(Re);
                    break;

                case this.MapBgMoveComponent:
                    {
                        let e = t.GetComponent(Ct);
                        e.layerMoveScale = new Laya.Vector2(i.layerMoveScale.x, i.layerMoveScale.y), e.layeroldPos = new Laya.Vector2(i.layeroldPos.x, i.layeroldPos.y);
                    }
                    break;

                case this.MapComponent:
                    {
                        let e = t.GetComponent(yt);
                        e.mapList = i.mapList, e.maxLenght = i.maxLenght;
                    }
                    break;

                case this.MultiplayerComponent:
                    {
                        let e = t.GetComponent(_t);
                        e.id = i.id, e.isLocal = i.isLocal, e.oldPos = new Laya.Vector3(i.oldPos.x, i.oldPos.y, i.oldPos.z),
                            e.oldState = i.oldState, e.needpos = new Laya.Vector3(i.needpos.x, i.needpos.y, i.needpos.z),
                            e.needReach = i.needReach, e.belongID = i.belongID, e.Reset = i.Reset;
                    }
                    break;

                case this.NewComponent:
                    t.GetComponent(ft).id = i.id;
                    break;

                case this.PlayerSkinComponent:
                    {
                        let e = t.GetComponent(St);
                        e.skinID = i.skinID, e.skinLv = i.skinLv, e.isSkin = i.isSkin, e.skinLvEffIsOn = i.skinLvEffIsOn,
                            e.changeFace = i.changeFace;
                    }
                    break;

                case this.PreLoadComponent:
                    {
                        let e = t.GetComponent(wt);
                        e.prefabName = i.prefabName, e.type = i.type, e.poolName = i.poolName, e.path = i.path,
                            e.needCreatPool = i.needCreatPool, e.creatPrefab = i.creatPrefab, e.changeToHero = i.changeToHero;
                    }
                    break;

                case this.ShadowComponent:
                    {
                        let e = t.GetComponent(Lt);
                        e.shadow = i.shadow, e.visible = i.visible, e.baseScale = i.baseScale;
                    }
                    break;

                case this.ShakeCameraComponent:
                    t.GetComponent(vt);
                    break;

                case this.SizeComponent:
                    {
                        let e = t.GetComponent(Ne);
                        e.effectId = i.effectId, e.iseffect = i.iseffect, e.floatKeepTime = i.floatKeepTime,
                            e.KeepTime = i.KeepTime, e.SpeedUpValue = i.SpeedUpValue, e.ThisPropName = i.ThisPropName;
                    }
                    break;

                case this.SkillComponent:
                    {
                        let e = t.GetComponent(At);
                        e.skillCdScale = i.skillCdScale, e.skillDmgScale = i.skillDmgScale, e.triggerSkllId = i.triggerSkllId,
                            e.banTrigger = i.banTrigger, e.speedScale = i.speedScale, e.startInitSkill = i.startInitSkill,
                            e.freshUI = i.freshUI;
                    }
                    break;

                case this.SkinDebrisComponent:
                    t.GetComponent(Ut).pos = new Laya.Vector3(i.pos.x, i.pos.y, i.pos.z);
                    break;

                case this.SmothFollowComponent:
                    t.GetComponent(Pt).targetId = i.targetId;
                    break;

                case this.SoundComponent:
                    {
                        let e = t.GetComponent(Gt);
                        e.showSound = i.showSound, e.destorySound = i.destorySound, e.usePos = i.usePos,
                            e.delay = i.delay, e.optimize = i.optimize;
                    }
                    break;

                case this.SpeedComponent:
                    {
                        let e = t.GetComponent(Me);
                        e.effectId = i.effectId, e.floatKeepTime = i.floatKeepTime, e.SpeedKeepTime = i.SpeedKeepTime,
                            e.SpeedUpValue = i.SpeedUpValue, e.ThisPropName = i.ThisPropName, e.flashTime = i.flashTime;
                    }
                    break;

                case this.TestComponent:
                    {
                        let e = t.GetComponent(Tt);
                        e.effectId = i.effectId, e.isfloat = i.isfloat, e.floatKeepTime = i.floatKeepTime;
                    }
                    break;

                case this.TimeSlowComponet:
                    {
                        let e = t.GetComponent(xt);
                        e.effectId = i.effectId, e.TimeSlowNumber = i.TimeSlowNumber, e.ThisPropName = i.ThisPropName,
                            e.flashTime = i.flashTime;
                    }
                    break;

                case this.UnitComponent:
                    {
                        let e = t.GetComponent(ke);
                        e.skinTime = i.skinTime, e.heroUId = i.heroUId, e.isSkinPos = i.isSkinPos, e.skinPos = new Laya.Vector3(i.skinPos.x, i.skinPos.y, i.skinPos.z),
                            e.ReHeartStep = i.ReHeartStep, e.ReHeartTime = i.ReHeartTime, e.ReliveEnd = i.ReliveEnd,
                            e.IsPlayerJump = i.IsPlayerJump, e.AirSprintGoValue = i.AirSprintGoValue, e.IsUseAirSprint = i.IsUseAirSprint,
                            e.IsAirSprintEnd = i.IsAirSprintEnd, e.IsKeepAirPlay = i.IsKeepAirPlay, e.HeroIsHaveIceFloor = i.HeroIsHaveIceFloor,
                            e.HeroInNextLevel = i.HeroInNextLevel, e.HeroInNextLevelNumber = i.HeroInNextLevelNumber,
                            e.HeroHaveJumpKeyNumber = i.HeroHaveJumpKeyNumber, e.HeroAllJumpKeyNumber = i.HeroAllJumpKeyNumber,
                            e.propList = i.propList, e.Istanhuang = i.Istanhuang, e.IsAIPlayer = i.IsAIPlayer,
                            e.IsAIMove = i.IsAIMove, e.IsOnMovePlatform = i.IsOnMovePlatform, e.UseCannon = i.UseCannon,
                            e.CannonPower = new Laya.Vector3(i.CannonPower.x, i.CannonPower.y, i.CannonPower.z),
                            e.UseJetpack = i.UseJetpack, e.GivePower = new Laya.Vector3(i.GivePower.x, i.GivePower.y, i.GivePower.z),
                            e.UsePower = i.UsePower, e.isOnNote = i.isOnNote, e.nowLevelId = i.nowLevelId, e.dir = new Laya.Vector3(i.dir.x, i.dir.y, i.dir.z),
                            e.addSpeed = new Laya.Vector3(i.addSpeed.x, i.addSpeed.y, i.addSpeed.z), e.moveSpeed = i.moveSpeed,
                            e.DefmoveSpeed = i.DefmoveSpeed, e.moveSpeedUpValue = i.moveSpeedUpValue, e.jackSpeedUpValue = i.jackSpeedUpValue,
                            e.force = i.force, e.TimeSaling = i.TimeSaling, e.HpMax = i.HpMax, e.HpNow = i.HpNow,
                            e.IsSavePos = i.IsSavePos, e.atkY = i.atkY, e.atkY_move = i.atkY_move, e.atkY_spring = i.atkY_spring,
                            e.angle = i.angle, e.viewYangle = i.viewYangle, e.viewXangle = i.viewXangle, e.upEndTime = i.upEndTime,
                            e.upupTime = i.upupTime, e.upupRoationY = i.upupRoationY, e.jumpTime = i.jumpTime,
                            e.jumpTrigger = i.jumpTrigger, e.jumpFailAllowTime = i.jumpFailAllowTime, e.flyroadStage = i.flyroadStage,
                            e.flyroadTime = i.flyroadTime, e.fallTime = i.fallTime, e.UpYes = i.UpYes, e.idleTime = i.idleTime,
                            e.idleIndex = i.idleIndex, e.idleIsLoop = i.idleIsLoop, e.clipSpeed_Run = i.clipSpeed_Run,
                            e.fallY = i.fallY, e.fallYMax = i.fallYMax, e.state = i.state, e.isAtk = i.isAtk,
                            e.targetPos = new Laya.Vector3(i.targetPos.x, i.targetPos.y, i.targetPos.z), e.modelTarget = i.modelTarget,
                            e.nowCheckPoint = i.nowCheckPoint, e.nowCheckPointPosition = new Laya.Vector3(i.nowCheckPointPosition.x, i.nowCheckPointPosition.y, i.nowCheckPointPosition.z),
                            e.useInput = i.useInput, e.playIndex = i.playIndex, e.ctrlYSpeed = i.ctrlYSpeed,
                            e.ySpeed = i.ySpeed, e.runClip = i.runClip, e.idleClip = i.idleClip, e.fallClip = i.fallClip,
                            e.jumpClip = i.jumpClip, e.DieClip = i.DieClip, e.idleClip2 = i.idleClip2, e.idleClip3 = i.idleClip3,
                            e.useTime = i.useTime, e.jumpKey = i.jumpKey, e.TimeDownKey = i.TimeDownKey, e.TimeNormal = i.TimeNormal,
                            e.TimeUpKey = i.TimeUpKey, e.Pointtype1 = i.Pointtype1, e.banLogic = i.banLogic,
                            e.intersectionPoint = new Laya.Vector3(i.intersectionPoint.x, i.intersectionPoint.y, i.intersectionPoint.z),
                            e.addX = i.addX, e.addZ = i.addZ, e.movePosMy = new Laya.Vector3(i.movePosMy.x, i.movePosMy.y, i.movePosMy.z),
                            e.moveaddY = i.moveaddY;
                    }
                    break;

                case this.LayaColliderComponent:
                    t.GetComponent(Dt);
                    break;

                case this.LayaRigidBodyComponent:
                    t.GetComponent(Oe);
            }
        }
        static GetComponentName(e) {
            switch (e) {
                case 0:
                    return this.AutoDestoryComponent;

                case 1:
                    return this.FollowComponent;

                case 2:
                    return this.GroupComponent;

                case 3:
                    return this.Render3DComponent;

                case 4:
                    return this.RenderLaya2DComponent;

                case 5:
                    return this.RenderSpine2DComponent;

                case 6:
                    return this.RigidBodyComponent;

                case 7:
                    return this.TransformComponent;

                case 8:
                    return this.Cover3DSFViewComponent;

                case 9:
                    return this.CoverPlayerHudComponent;

                case 10:
                    return this.ProvinceHudComponent;

                case 11:
                    return this.ProvincePlatformComponent;

                case 12:
                    return this.AddSpeedItemComponent;

                case 13:
                    return this.AIComponent;

                case 14:
                    return this.AIMoveComponent;

                case 15:
                    return this.AirSprintComponent;

                case 16:
                    return this.AnimatorComponent;

                case 17:
                    return this.BedComponent;

                case 18:
                    return this.BgMoveComponent;

                case 19:
                    return this.BTFSMComponent;

                case 20:
                    return this.BuffComponent;

                case 21:
                    return this.CameraComponent;

                case 22:
                    return this.CannonComponent;

                case 23:
                    return this.CreateFollowerItemsComponent;

                case 24:
                    return this.EffSkinLevelComponent;

                case 25:
                    return this.FiltersComponent;

                case 26:
                    return this.FinishTargetComponent;

                case 27:
                    return this.FlyingRoadComponent;

                case 28:
                    return this.GamePropsComponent;

                case 29:
                    return this.GameRuleComponent;

                case 30:
                    return this.HeartComponent;

                case 31:
                    return this.IceFloorComponet;

                case 32:
                    return this.JetpackComponent;

                case 33:
                    return this.JumpHeightComponent;

                case 34:
                    return this.JumpTwiceComponent;

                case 35:
                    return this.KeepAirComponent;

                case 36:
                    return this.LevelComponent;

                case 37:
                    return this.LocalPlayerComponent;

                case 38:
                    return this.MapBgMoveComponent;

                case 39:
                    return this.MapComponent;

                case 40:
                    return this.MultiplayerComponent;

                case 41:
                    return this.NewComponent;

                case 42:
                    return this.PlayerSkinComponent;

                case 43:
                    return this.PreLoadComponent;

                case 44:
                    return this.ShadowComponent;

                case 45:
                    return this.ShakeCameraComponent;

                case 46:
                    return this.SizeComponent;

                case 47:
                    return this.SkillComponent;

                case 48:
                    return this.SkinDebrisComponent;

                case 49:
                    return this.SmothFollowComponent;

                case 50:
                    return this.SoundComponent;

                case 51:
                    return this.SpeedComponent;

                case 52:
                    return this.TestComponent;

                case 53:
                    return this.TimeSlowComponet;

                case 54:
                    return this.UnitComponent;

                case 55:
                    return this.LayaColliderComponent;

                case 56:
                    return this.LayaRigidBodyComponent;
            }
            return "";
        }
        static AddComponentToEnity(e, t, i = null) {
            switch (t.name) {
                case this.AutoDestoryComponent:
                    {
                        let o = new Ee();
                        o.InitComponentId(Ee.id), o.keepTime = t.component.keepTime, o.igronTimeScale = t.component.igronTimeScale,
                            i && i.call(this, o), e.AddComponentAdv(Ee, o);
                    }
                    break;

                case this.FollowComponent:
                    {
                        let o = new Be();
                        o.InitComponentId(Be.id), o.followTargetId = t.component.followTargetId, o.offset = new Laya.Vector3(t.component.offset.x, t.component.offset.y, t.component.offset.z),
                            o.followPos = t.component.followPos, o.followScale = t.component.followScale, o.followrotation = t.component.followrotation,
                            o.moveTotargetOffset = t.component.moveTotargetOffset, o.targetOffset = new Laya.Vector3(t.component.targetOffset.x, t.component.targetOffset.y, t.component.targetOffset.z),
                            o.OffsetMoveSpeed = t.component.OffsetMoveSpeed, o.usePosLerp = t.component.usePosLerp,
                            o.posLerpSpeed = t.component.posLerpSpeed, i && i.call(this, o), e.AddComponentAdv(Be, o);
                    }
                    break;

                case this.GroupComponent:
                    {
                        let t = new Ve();
                        t.InitComponentId(Ve.id), i && i.call(this, t), e.AddComponentAdv(Ve, t);
                    }
                    break;

                case this.Render3DComponent:
                    {
                        let o = new He();
                        o.InitComponentId(He.id), o.spName = t.component.spName, o.spPath = t.component.spPath,
                            o.isSpLoad = t.component.isSpLoad, o.isCamera = t.component.isCamera, o.render = t.component.render,
                            o.banCull = t.component.banCull, o.updateTransfrom = t.component.updateTransfrom,
                            o.updateRotation = t.component.updateRotation, o.updateScale = t.component.updateScale,
                            o.useLerp = t.component.useLerp, o.lerpStart = t.component.lerpStart, o.sourePos = new Laya.Vector3(t.component.sourePos.x, t.component.sourePos.y, t.component.sourePos.z);
                        for (let e = 0; e < t.component.lerpPos.length; e++) o.lerpPos.push(new Laya.Vector3(t.component.lerpPos[e].x, t.component.lerpPos[e].y, t.component.lerpPos[e].z));
                        o.addYByPosZ = t.component.addYByPosZ, o.sortRender = t.component.sortRender, o.loadMat = t.component.loadMat,
                            i && i.call(this, o), e.AddComponentAdv(He, o);
                    }
                    break;

                case this.RenderLaya2DComponent:
                    {
                        let o = new Fe();
                        o.InitComponentId(Fe.id), o.spName = t.component.spName, o.packName = t.component.packName,
                            o.defaultSprite = t.component.defaultSprite, o.clipName = t.component.clipName,
                            o.isAnimation = t.component.isAnimation, o.loop = t.component.loop, o.anchor = new Laya.Vector2(t.component.anchor.x, t.component.anchor.y),
                            o.offset = new Laya.Vector2(t.component.offset.x, t.component.offset.y), o.rootPos = new Laya.Vector2(t.component.rootPos.x, t.component.rootPos.y),
                            o.rootRotaion = t.component.rootRotaion, o.reloadByPath = t.component.reloadByPath,
                            o.isSpLoad = t.component.isSpLoad, o.baseScale = t.component.baseScale, o.baseZorder = t.component.baseZorder,
                            o.render = t.component.render, o.updateTransfrom = t.component.updateTransfrom,
                            o.updateRotation = t.component.updateRotation, o.updateScale = t.component.updateScale,
                            o.useLerp = t.component.useLerp;
                        for (let e = 0; e < t.component.lerpPos.length; e++) o.lerpPos.push(new Laya.Vector3(t.component.lerpPos[e].x, t.component.lerpPos[e].y, t.component.lerpPos[e].z));
                        o.localPos = new Laya.Vector3(t.component.localPos.x, t.component.localPos.y, t.component.localPos.z),
                            o.addYByPosZ = t.component.addYByPosZ, i && i.call(this, o), e.AddComponentAdv(Fe, o);
                    }
                    break;

                case this.RenderSpine2DComponent:
                    {
                        let o = new We();
                        o.InitComponentId(We.id), o.spName = t.component.spName, o.spPath = t.component.spPath,
                            o.defaultClip = t.component.defaultClip, o.loop = t.component.loop, o.isEasyMode = t.component.isEasyMode,
                            o.isSpLoad = t.component.isSpLoad, o.baseScale = t.component.baseScale, o.baseZorder = t.component.baseZorder,
                            o.render = t.component.render, o.updateTransfrom = t.component.updateTransfrom,
                            o.updateRotation = t.component.updateRotation, o.updateScale = t.component.updateScale,
                            o.useLerp = t.component.useLerp;
                        for (let e = 0; e < t.component.lerpPos.length; e++) o.lerpPos.push(new Laya.Vector3(t.component.lerpPos[e].x, t.component.lerpPos[e].y, t.component.lerpPos[e].z));
                        o.localPos = new Laya.Vector3(t.component.localPos.x, t.component.localPos.y, t.component.localPos.z),
                            o.addYByPosZ = t.component.addYByPosZ, i && i.call(this, o), e.AddComponentAdv(We, o);
                    }
                    break;

                case this.RigidBodyComponent:
                    {
                        let o = new ze();
                        o.InitComponentId(ze.id), o.vec = new Laya.Vector3(t.component.vec.x, t.component.vec.y, t.component.vec.z),
                            o.angleVec = new Laya.Vector3(t.component.angleVec.x, t.component.angleVec.y, t.component.angleVec.z),
                            o.useGravity = t.component.useGravity, o.igroneTimeScale = t.component.igroneTimeScale,
                            o.useBounce = t.component.useBounce, o.bounce = t.component.bounce, o.bounceY = t.component.bounceY,
                            i && i.call(this, o), e.AddComponentAdv(ze, o);
                    }
                    break;

                case this.TransformComponent:
                    {
                        let o = new Te();
                        o.InitComponentId(Te.id), o.isInCameraArea = t.component.isInCameraArea, o.pos = new Laya.Vector3(t.component.pos.x, t.component.pos.y, t.component.pos.z),
                            o.scale = new Laya.Vector3(t.component.scale.x, t.component.scale.y, t.component.scale.z),
                            o.rotation = new Laya.Vector3(t.component.rotation.x, t.component.rotation.y, t.component.rotation.z),
                            i && i.call(this, o), e.AddComponentAdv(Te, o);
                    }
                    break;

                case this.Cover3DSFViewComponent:
                    {
                        let o = new je();
                        o.InitComponentId(je.id), o.floatDis = t.component.floatDis, o.list = t.component.list.concat(),
                            o.moveSpeed = t.component.moveSpeed, o.touchMoveSpeed = t.component.touchMoveSpeed,
                            o.oldFloatDis = t.component.oldFloatDis, i && i.call(this, o), e.AddComponentAdv(je, o);
                    }
                    break;

                case this.CoverPlayerHudComponent:
                    {
                        let t = new Ke();
                        t.InitComponentId(Ke.id), i && i.call(this, t), e.AddComponentAdv(Ke, t);
                    }
                    break;

                case this.ProvinceHudComponent:
                    {
                        let o = new Je();
                        o.InitComponentId(Je.id), o.rank = t.component.rank, i && i.call(this, o), e.AddComponentAdv(Je, o);
                    }
                    break;

                case this.ProvincePlatformComponent:
                    {
                        let o = new Ye();
                        o.InitComponentId(Ye.id), o.list = t.component.list.concat(), o.isShow = t.component.isShow,
                            o.showReady = t.component.showReady, o.index = t.component.index, i && i.call(this, o),
                            e.AddComponentAdv(Ye, o);
                    }
                    break;

                case this.AddSpeedItemComponent:
                    {
                        let o = new Xe();
                        o.InitComponentId(Xe.id), o.levelName = t.component.levelName, o.deadYPos = t.component.deadYPos,
                            o.startZ = t.component.startZ, o.endZ = t.component.endZ, o.index = t.component.index,
                            i && i.call(this, o), e.AddComponentAdv(Xe, o);
                    }
                    break;

                case this.AIComponent:
                    {
                        let o = new qe();
                        o.InitComponentId(qe.id), o.pointrange = t.component.pointrange, o.AIWaitTimeForStargame = t.component.AIWaitTimeForStargame,
                            o.LoadNum = t.component.LoadNum, o.FinishSave = t.component.FinishSave, o.FinishLoad = t.component.FinishLoad,
                            o.LastPos = new Laya.Vector3(t.component.LastPos.x, t.component.LastPos.y, t.component.LastPos.z),
                            o.NextPosVector3 = new Laya.Vector3(t.component.NextPosVector3.x, t.component.NextPosVector3.y, t.component.NextPosVector3.z),
                            o.AINearPoint = new Laya.Vector3(t.component.AINearPoint.x, t.component.AINearPoint.y, t.component.AINearPoint.z),
                            o.UseAI = t.component.UseAI, o.AINearPointDataList = t.component.AINearPointDataList.concat(),
                            o.changePoint = t.component.changePoint, o.AINowPoint = t.component.AINowPoint.concat(),
                            o.AiReadPointNumber = t.component.AiReadPointNumber, o.AiReadPointTime = t.component.AiReadPointTime,
                            o.IsWaiting = t.component.IsWaiting, o.IsCanRevive = t.component.IsCanRevive, o.AIIsJumpforNearMovePointStar = t.component.AIIsJumpforNearMovePointStar,
                            o.AIForCannonNum = t.component.AIForCannonNum, o.AIStopTime = t.component.AIStopTime,
                            o.AIGoNextPointUsseTime = t.component.AIGoNextPointUsseTime, o.RandomWayNum1 = t.component.RandomWayNum1,
                            o.RandomWayNum2 = t.component.RandomWayNum2, o.RandomWayNum3 = t.component.RandomWayNum3,
                            o.RandomWayNum4 = t.component.RandomWayNum4, o.RandomWay = t.component.RandomWay.concat(),
                            o.IsCopyWay = t.component.IsCopyWay, o.CopyWay = t.component.CopyWay, o.MovePlankLastpos = new Laya.Vector3(t.component.MovePlankLastpos.x, t.component.MovePlankLastpos.y, t.component.MovePlankLastpos.z),
                            o.CreateCannonTime = t.component.CreateCannonTime, o.JeckName = t.component.JeckName,
                            o.Cannoname = t.component.Cannoname, o.dir = new Laya.Vector3(t.component.dir.x, t.component.dir.y, t.component.dir.z),
                            o.vec = new Laya.Vector3(t.component.vec.x, t.component.vec.y, t.component.vec.z),
                            o.vec2 = new Laya.Vector2(t.component.vec2.x, t.component.vec2.y), o.moveSpeed = t.component.moveSpeed,
                            o.waitDieTime = t.component.waitDieTime, i && i.call(this, o), e.AddComponentAdv(qe, o);
                    }
                    break;

                case this.AIMoveComponent:
                    {
                        let o = new Ze();
                        o.InitComponentId(Ze.id), o.UseMoveWayName = t.component.UseMoveWayName, o.UseMovePointName = t.component.UseMovePointName,
                            o.NowAIMovePointNum = t.component.NowAIMovePointNum, o.NextAIMovePointNum = t.component.NextAIMovePointNum,
                            o.MoveAINextPointPos = new Laya.Vector3(t.component.MoveAINextPointPos.x, t.component.MoveAINextPointPos.y, t.component.MoveAINextPointPos.z),
                            o.pointrange = t.component.pointrange, o.Start = t.component.Start, o.UseMoveAI = t.component.UseMoveAI,
                            o.AIMoveWayNameList = t.component.AIMoveWayNameList.concat();
                        for (let e = 0; e < t.component.AIMoveWayPointList.length; e++) o.AIMoveWayPointList.push(new Laya.Vector3(t.component.AIMoveWayPointList[e].x, t.component.AIMoveWayPointList[e].y, t.component.AIMoveWayPointList[e].z));
                        o.dir = new Laya.Vector3(t.component.dir.x, t.component.dir.y, t.component.dir.z),
                            o.vec = new Laya.Vector3(t.component.vec.x, t.component.vec.y, t.component.vec.z),
                            o.vec2 = new Laya.Vector2(t.component.vec2.x, t.component.vec2.y), o.moveSpeed = t.component.moveSpeed,
                            o.YValue = t.component.YValue, i && i.call(this, o), e.AddComponentAdv(Ze, o);
                    }
                    break;

                case this.AirSprintComponent:
                    {
                        let o = new Qe();
                        o.InitComponentId(Qe.id), o.effectId = t.component.effectId, o.effectId2 = t.component.effectId2,
                            o.AirSprintkeepTime = t.component.AirSprintkeepTime, o.flashTime = t.component.flashTime,
                            o.ySpeed = t.component.ySpeed, o.isHaveAirSprint = t.component.isHaveAirSprint,
                            o.ThisPropName = t.component.ThisPropName, i && i.call(this, o), e.AddComponentAdv(Qe, o);
                    }
                    break;

                case this.AnimatorComponent:
                    {
                        let o = new $e();
                        o.InitComponentId($e.id), o.oldRender = t.component.oldRender, o.nowClipName = t.component.nowClipName,
                            o.isCanUseNext = t.component.isCanUseNext, o.useClipName = t.component.useClipName,
                            o.useSpeed = t.component.useSpeed, o.useCross = t.component.useCross, o.nextUseClipName = t.component.nextUseClipName,
                            o.nextSpeed = t.component.nextSpeed, o.nextCross = t.component.nextCross, o.nextPlayTime = t.component.nextPlayTime,
                            o.nowSpeed = t.component.nowSpeed, o.animatorSpeedScale = t.component.animatorSpeedScale,
                            o.banKeepTime = t.component.banKeepTime, i && i.call(this, o), e.AddComponentAdv($e, o);
                    }
                    break;

                case this.BedComponent:
                    {
                        let o = new et();
                        o.InitComponentId(et.id), o.id = t.component.id, o.speed = t.component.speed, i && i.call(this, o),
                            e.AddComponentAdv(et, o);
                    }
                    break;

                case this.BgMoveComponent:
                    {
                        let o = new tt();
                        o.InitComponentId(tt.id), o.layerList = t.component.layerList.concat();
                        for (let e = 0; e < t.component.layerMoveScale.length; e++) o.layerMoveScale.push(new Laya.Vector2(t.component.layerMoveScale[e].x, t.component.layerMoveScale[e].y));
                        for (let e = 0; e < t.component.layeroldPos.length; e++) o.layeroldPos.push(new Laya.Vector2(t.component.layeroldPos[e].x, t.component.layeroldPos[e].y));
                        o.hasInit = t.component.hasInit, i && i.call(this, o), e.AddComponentAdv(tt, o);
                    }
                    break;

                case this.BTFSMComponent:
                    {
                        let o = new it();
                        o.InitComponentId(it.id), o.fsmName = t.component.fsmName, o.ban = t.component.ban,
                            i && i.call(this, o), e.AddComponentAdv(it, o);
                    }
                    break;

                case this.BuffComponent:
                    {
                        let o = new ot();
                        o.InitComponentId(ot.id), o.speedScale = t.component.speedScale, o.ban = t.component.ban,
                            i && i.call(this, o), e.AddComponentAdv(ot, o);
                    }
                    break;

                case this.CameraComponent:
                    {
                        let o = new xe();
                        o.InitComponentId(xe.id), o.state = t.component.state, o.followTargetId = t.component.followTargetId,
                            o.zDis = t.component.zDis, o.offset = new Laya.Vector3(t.component.offset.x, t.component.offset.y, t.component.offset.z),
                            o.angleX = t.component.angleX, o.angleY = t.component.angleY, o.feildOfView = t.component.feildOfView,
                            o.useShake = t.component.useShake, o.shakeTime = t.component.shakeTime, o.shakeValue = t.component.shakeValue,
                            o.bgPath = t.component.bgPath, o.angleOffset = new Laya.Vector3(t.component.angleOffset.x, t.component.angleOffset.y, t.component.angleOffset.z),
                            i && i.call(this, o), e.AddComponentAdv(xe, o);
                    }
                    break;

                case this.CannonComponent:
                    {
                        let o = new De();
                        o.InitComponentId(De.id), o.angleY = t.component.angleY, o.angleX = t.component.angleX,
                            o.targetId = t.component.targetId, o.step = t.component.step, o.startY = t.component.startY,
                            o.time = t.component.time, i && i.call(this, o), e.AddComponentAdv(De, o);
                    }
                    break;

                case this.CreateFollowerItemsComponent:
                    {
                        let o = new nt();
                        o.InitComponentId(nt.id), o.effectId = t.component.effectId, o.iseffect = t.component.iseffect,
                            o.floatKeepTime = t.component.floatKeepTime, o.KeepTime = t.component.KeepTime,
                            o.SpeedUpValue = t.component.SpeedUpValue, i && i.call(this, o), e.AddComponentAdv(nt, o);
                    }
                    break;

                case this.EffSkinLevelComponent:
                    {
                        let o = new st();
                        o.InitComponentId(st.id), o.id = t.component.id, o.lv = t.component.lv, i && i.call(this, o),
                            e.AddComponentAdv(st, o);
                    }
                    break;

                case this.FiltersComponent:
                    {
                        let o = new at();
                        o.InitComponentId(at.id), o.expoDark = t.component.expoDark, o.iceColor = t.component.iceColor,
                            o.poisonColor = t.component.poisonColor, i && i.call(this, o), e.AddComponentAdv(at, o);
                    }
                    break;

                case this.FinishTargetComponent:
                    {
                        let t = new rt();
                        t.InitComponentId(rt.id), i && i.call(this, t), e.AddComponentAdv(rt, t);
                    }
                    break;

                case this.FlyingRoadComponent:
                    {
                        let o = new lt();
                        o.InitComponentId(lt.id), o.effectId = t.component.effectId, i && i.call(this, o),
                            e.AddComponentAdv(lt, o);
                    }
                    break;

                case this.GamePropsComponent:
                    {
                        let o = new ht();
                        o.InitComponentId(ht.id), o.gamepropsname = t.component.gamepropsname, i && i.call(this, o),
                            e.AddComponentAdv(ht, o);
                    }
                    break;

                case this.GameRuleComponent:
                    {
                        let o = new dt();
                        o.InitComponentId(dt.id), o.fsmName = t.component.fsmName, o.isReachMap = t.component.isReachMap,
                            o.isMapChunkOver = t.component.isMapChunkOver, o.isClearEnemy = t.component.isClearEnemy,
                            o.isReachBossLine = t.component.isReachBossLine, i && i.call(this, o), e.AddComponentAdv(dt, o);
                    }
                    break;

                case this.HeartComponent:
                    {
                        let o = new mt();
                        o.InitComponentId(mt.id), o.effectId = t.component.effectId, o.effectId2 = t.component.effectId2,
                            o.ThisPropName = t.component.ThisPropName, o.UseHeartEndToRemove = t.component.UseHeartEndToRemove,
                            i && i.call(this, o), e.AddComponentAdv(mt, o);
                    }
                    break;

                case this.IceFloorComponet:
                    {
                        let o = new ct();
                        o.InitComponentId(ct.id), o.effectId = t.component.effectId, o.IceFloorKeepTime = t.component.IceFloorKeepTime,
                            o.IceFloorNumber = t.component.IceFloorNumber, o.ThisPropName = t.component.ThisPropName,
                            o.flashTime = t.component.flashTime, i && i.call(this, o), e.AddComponentAdv(ct, o);
                    }
                    break;

                case this.JetpackComponent:
                    {
                        let o = new be();
                        o.InitComponentId(be.id), o.effectId = t.component.effectId, o.keepTime = t.component.keepTime,
                            o.flashTime = t.component.flashTime, o.topY = t.component.topY, o.ySpeed = t.component.ySpeed,
                            o.fly = t.component.fly, o.isfloat = t.component.isfloat, o.floatKeepTime = t.component.floatKeepTime,
                            o.SpeedUpValue = t.component.SpeedUpValue, i && i.call(this, o), e.AddComponentAdv(be, o);
                    }
                    break;

                case this.JumpHeightComponent:
                    {
                        let o = new ut();
                        o.InitComponentId(ut.id), o.effectId = t.component.effectId, o.JumpHeightkeepTime = t.component.JumpHeightkeepTime,
                            o.ISkeepSkill = t.component.ISkeepSkill, o.ySpeed = t.component.ySpeed, o.ThisPropName = t.component.ThisPropName,
                            o.flashTime = t.component.flashTime, i && i.call(this, o), e.AddComponentAdv(ut, o);
                    }
                    break;

                case this.JumpTwiceComponent:
                    {
                        let o = new pt();
                        o.InitComponentId(pt.id), o.effectId = t.component.effectId, o.keepTime = t.component.keepTime,
                            o.ISkeepSkill = t.component.ISkeepSkill, o.IsRemoveOtherProp = t.component.IsRemoveOtherProp,
                            o.ySpeed = t.component.ySpeed, o.isHaveJumpTwice = t.component.isHaveJumpTwice,
                            o.floatKeepTime = t.component.floatKeepTime, o.ThisPropName = t.component.ThisPropName,
                            o.flashTime = t.component.flashTime, i && i.call(this, o), e.AddComponentAdv(pt, o);
                    }
                    break;

                case this.KeepAirComponent:
                    {
                        let o = new gt();
                        o.InitComponentId(gt.id), o.effectId = t.component.effectId, o.effectId2 = t.component.effectId2,
                            o.keepTime = t.component.keepTime, o.flashTime = t.component.flashTime, o.KeepAirValue = t.component.KeepAirValue,
                            o.ThisPropName = t.component.ThisPropName, o.IsEndKeepAir = t.component.IsEndKeepAir,
                            o.IsUseOtherProp = t.component.IsUseOtherProp, i && i.call(this, o), e.AddComponentAdv(gt, o);
                    }
                    break;

                case this.LevelComponent:
                    {
                        let o = new It();
                        o.InitComponentId(It.id), o.levelName = t.component.levelName, o.deadYPos = t.component.deadYPos,
                            o.startZ = t.component.startZ, o.endZ = t.component.endZ, o.index = t.component.index,
                            o.isStart = t.component.isStart, o.isEnd = t.component.isEnd, o.CommonpathList = t.component.CommonpathList.concat(),
                            o.JumppathList = t.component.JumppathList.concat(), o.WaitpathList = t.component.WaitpathList.concat(),
                            o.FloorpathList = t.component.FloorpathList.concat(), o.FloorpathList2 = t.component.FloorpathList2.concat(),
                            o.FloorpathList3 = t.component.FloorpathList3.concat(), o.LeavepathList = t.component.LeavepathList.concat(),
                            o.WaitPointValue = t.component.WaitPointValue, o.FloorPointValue = t.component.FloorPointValue,
                            o.FloorPointValue2 = t.component.FloorPointValue2, o.FloorPointValue3 = t.component.FloorPointValue3,
                            o.LeavePointValue = t.component.LeavePointValue, i && i.call(this, o), e.AddComponentAdv(It, o);
                    }
                    break;

                case this.LocalPlayerComponent:
                    {
                        let t = new Re();
                        t.InitComponentId(Re.id), i && i.call(this, t), e.AddComponentAdv(Re, t);
                    }
                    break;

                case this.MapBgMoveComponent:
                    {
                        let o = new Ct();
                        o.InitComponentId(Ct.id), o.layerMoveScale = new Laya.Vector2(t.component.layerMoveScale.x, t.component.layerMoveScale.y),
                            o.layeroldPos = new Laya.Vector2(t.component.layeroldPos.x, t.component.layeroldPos.y),
                            i && i.call(this, o), e.AddComponentAdv(Ct, o);
                    }
                    break;

                case this.MapComponent:
                    {
                        let o = new yt();
                        o.InitComponentId(yt.id), o.mapList = t.component.mapList.concat(), o.maxLenght = t.component.maxLenght,
                            i && i.call(this, o), e.AddComponentAdv(yt, o);
                    }
                    break;

                case this.MultiplayerComponent:
                    {
                        let o = new _t();
                        o.InitComponentId(_t.id), o.id = t.component.id, o.isLocal = t.component.isLocal,
                            o.oldPos = new Laya.Vector3(t.component.oldPos.x, t.component.oldPos.y, t.component.oldPos.z),
                            o.oldState = t.component.oldState, o.needpos = new Laya.Vector3(t.component.needpos.x, t.component.needpos.y, t.component.needpos.z),
                            o.needReach = t.component.needReach, o.belongID = t.component.belongID, o.Reset = t.component.Reset,
                            i && i.call(this, o), e.AddComponentAdv(_t, o);
                    }
                    break;

                case this.NewComponent:
                    {
                        let o = new ft();
                        o.InitComponentId(ft.id), o.id = t.component.id, i && i.call(this, o), e.AddComponentAdv(ft, o);
                    }
                    break;

                case this.PlayerSkinComponent:
                    {
                        let o = new St();
                        o.InitComponentId(St.id), o.skinID = t.component.skinID, o.skinLv = t.component.skinLv,
                            o.isSkin = t.component.isSkin, o.skinLvEffIsOn = t.component.skinLvEffIsOn, o.changeFace = t.component.changeFace,
                            i && i.call(this, o), e.AddComponentAdv(St, o);
                    }
                    break;

                case this.PreLoadComponent:
                    {
                        let o = new wt();
                        o.InitComponentId(wt.id), o.prefabName = t.component.prefabName, o.type = t.component.type,
                            o.poolName = t.component.poolName, o.path = t.component.path, o.needCreatPool = t.component.needCreatPool,
                            o.creatPrefab = t.component.creatPrefab, o.changeToHero = t.component.changeToHero,
                            i && i.call(this, o), e.AddComponentAdv(wt, o);
                    }
                    break;

                case this.ShadowComponent:
                    {
                        let o = new Lt();
                        o.InitComponentId(Lt.id), o.shadow = t.component.shadow, o.visible = t.component.visible,
                            o.baseScale = t.component.baseScale, i && i.call(this, o), e.AddComponentAdv(Lt, o);
                    }
                    break;

                case this.ShakeCameraComponent:
                    {
                        let t = new vt();
                        t.InitComponentId(vt.id), i && i.call(this, t), e.AddComponentAdv(vt, t);
                    }
                    break;

                case this.SizeComponent:
                    {
                        let o = new Ne();
                        o.InitComponentId(Ne.id), o.effectId = t.component.effectId, o.iseffect = t.component.iseffect,
                            o.floatKeepTime = t.component.floatKeepTime, o.KeepTime = t.component.KeepTime,
                            o.SpeedUpValue = t.component.SpeedUpValue, o.ThisPropName = t.component.ThisPropName,
                            i && i.call(this, o), e.AddComponentAdv(Ne, o);
                    }
                    break;

                case this.SkillComponent:
                    {
                        let o = new At();
                        o.InitComponentId(At.id), o.skillCdScale = t.component.skillCdScale, o.skillDmgScale = t.component.skillDmgScale,
                            o.triggerSkllId = t.component.triggerSkllId, o.banTrigger = t.component.banTrigger,
                            o.speedScale = t.component.speedScale, o.startInitSkill = t.component.startInitSkill.concat(),
                            o.freshUI = t.component.freshUI, i && i.call(this, o), e.AddComponentAdv(At, o);
                    }
                    break;

                case this.SkinDebrisComponent:
                    {
                        let o = new Ut();
                        o.InitComponentId(Ut.id), o.pos = new Laya.Vector3(t.component.pos.x, t.component.pos.y, t.component.pos.z),
                            i && i.call(this, o), e.AddComponentAdv(Ut, o);
                    }
                    break;

                case this.SmothFollowComponent:
                    {
                        let o = new Pt();
                        o.InitComponentId(Pt.id), o.targetId = t.component.targetId, i && i.call(this, o),
                            e.AddComponentAdv(Pt, o);
                    }
                    break;

                case this.SoundComponent:
                    {
                        let o = new Gt();
                        o.InitComponentId(Gt.id), o.showSound = t.component.showSound, o.destorySound = t.component.destorySound,
                            o.usePos = t.component.usePos, o.delay = t.component.delay, o.optimize = t.component.optimize,
                            i && i.call(this, o), e.AddComponentAdv(Gt, o);
                    }
                    break;

                case this.SpeedComponent:
                    {
                        let o = new Me();
                        o.InitComponentId(Me.id), o.effectId = t.component.effectId, o.floatKeepTime = t.component.floatKeepTime,
                            o.SpeedKeepTime = t.component.SpeedKeepTime, o.SpeedUpValue = t.component.SpeedUpValue,
                            o.ThisPropName = t.component.ThisPropName, o.flashTime = t.component.flashTime,
                            i && i.call(this, o), e.AddComponentAdv(Me, o);
                    }
                    break;

                case this.TestComponent:
                    {
                        let o = new Tt();
                        o.InitComponentId(Tt.id), o.effectId = t.component.effectId, o.isfloat = t.component.isfloat,
                            o.floatKeepTime = t.component.floatKeepTime, i && i.call(this, o), e.AddComponentAdv(Tt, o);
                    }
                    break;

                case this.TimeSlowComponet:
                    {
                        let o = new xt();
                        o.InitComponentId(xt.id), o.effectId = t.component.effectId, o.TimeSlowNumber = t.component.TimeSlowNumber,
                            o.ThisPropName = t.component.ThisPropName, o.flashTime = t.component.flashTime,
                            i && i.call(this, o), e.AddComponentAdv(xt, o);
                    }
                    break;

                case this.UnitComponent:
                    {
                        let o = new ke();
                        o.InitComponentId(ke.id), o.skinTime = t.component.skinTime, o.heroUId = t.component.heroUId,
                            o.isSkinPos = t.component.isSkinPos, o.skinPos = new Laya.Vector3(t.component.skinPos.x, t.component.skinPos.y, t.component.skinPos.z),
                            o.ReHeartStep = t.component.ReHeartStep, o.ReHeartTime = t.component.ReHeartTime,
                            o.ReliveEnd = t.component.ReliveEnd, o.IsPlayerJump = t.component.IsPlayerJump,
                            o.AirSprintGoValue = t.component.AirSprintGoValue, o.IsUseAirSprint = t.component.IsUseAirSprint,
                            o.IsAirSprintEnd = t.component.IsAirSprintEnd, o.IsKeepAirPlay = t.component.IsKeepAirPlay,
                            o.HeroIsHaveIceFloor = t.component.HeroIsHaveIceFloor, o.HeroInNextLevel = t.component.HeroInNextLevel,
                            o.HeroInNextLevelNumber = t.component.HeroInNextLevelNumber, o.HeroHaveJumpKeyNumber = t.component.HeroHaveJumpKeyNumber,
                            o.HeroAllJumpKeyNumber = t.component.HeroAllJumpKeyNumber, o.propList = t.component.propList.concat(),
                            o.Istanhuang = t.component.Istanhuang, o.IsAIPlayer = t.component.IsAIPlayer, o.IsAIMove = t.component.IsAIMove,
                            o.IsOnMovePlatform = t.component.IsOnMovePlatform, o.UseCannon = t.component.UseCannon,
                            o.CannonPower = new Laya.Vector3(t.component.CannonPower.x, t.component.CannonPower.y, t.component.CannonPower.z),
                            o.UseJetpack = t.component.UseJetpack, o.GivePower = new Laya.Vector3(t.component.GivePower.x, t.component.GivePower.y, t.component.GivePower.z),
                            o.UsePower = t.component.UsePower, o.isOnNote = t.component.isOnNote, o.nowLevelId = t.component.nowLevelId,
                            o.dir = new Laya.Vector3(t.component.dir.x, t.component.dir.y, t.component.dir.z),
                            o.addSpeed = new Laya.Vector3(t.component.addSpeed.x, t.component.addSpeed.y, t.component.addSpeed.z),
                            o.moveSpeed = t.component.moveSpeed, o.DefmoveSpeed = t.component.DefmoveSpeed,
                            o.moveSpeedUpValue = t.component.moveSpeedUpValue, o.jackSpeedUpValue = t.component.jackSpeedUpValue,
                            o.force = t.component.force, o.TimeSaling = t.component.TimeSaling, o.HpMax = t.component.HpMax,
                            o.HpNow = t.component.HpNow, o.IsSavePos = t.component.IsSavePos, o.atkY = t.component.atkY,
                            o.atkY_move = t.component.atkY_move, o.atkY_spring = t.component.atkY_spring, o.angle = t.component.angle,
                            o.viewYangle = t.component.viewYangle, o.viewXangle = t.component.viewXangle, o.upEndTime = t.component.upEndTime,
                            o.upupTime = t.component.upupTime, o.upupRoationY = t.component.upupRoationY, o.jumpTime = t.component.jumpTime,
                            o.jumpTrigger = t.component.jumpTrigger, o.jumpFailAllowTime = t.component.jumpFailAllowTime,
                            o.flyroadStage = t.component.flyroadStage, o.flyroadTime = t.component.flyroadTime,
                            o.fallTime = t.component.fallTime, o.UpYes = t.component.UpYes, o.idleTime = t.component.idleTime,
                            o.idleIndex = t.component.idleIndex, o.idleIsLoop = t.component.idleIsLoop, o.clipSpeed_Run = t.component.clipSpeed_Run,
                            o.fallY = t.component.fallY, o.fallYMax = t.component.fallYMax, o.state = t.component.state,
                            o.isAtk = t.component.isAtk, o.targetPos = new Laya.Vector3(t.component.targetPos.x, t.component.targetPos.y, t.component.targetPos.z),
                            o.modelTarget = t.component.modelTarget, o.nowCheckPoint = t.component.nowCheckPoint,
                            o.nowCheckPointPosition = new Laya.Vector3(t.component.nowCheckPointPosition.x, t.component.nowCheckPointPosition.y, t.component.nowCheckPointPosition.z),
                            o.useInput = t.component.useInput, o.playIndex = t.component.playIndex, o.ctrlYSpeed = t.component.ctrlYSpeed,
                            o.ySpeed = t.component.ySpeed, o.runClip = t.component.runClip, o.idleClip = t.component.idleClip,
                            o.fallClip = t.component.fallClip, o.jumpClip = t.component.jumpClip, o.DieClip = t.component.DieClip,
                            o.idleClip2 = t.component.idleClip2, o.idleClip3 = t.component.idleClip3, o.useTime = t.component.useTime,
                            o.jumpKey = t.component.jumpKey, o.TimeDownKey = t.component.TimeDownKey, o.TimeNormal = t.component.TimeNormal,
                            o.TimeUpKey = t.component.TimeUpKey, o.Pointtype1 = t.component.Pointtype1, o.banLogic = t.component.banLogic,
                            o.intersectionPoint = new Laya.Vector3(t.component.intersectionPoint.x, t.component.intersectionPoint.y, t.component.intersectionPoint.z),
                            o.addX = t.component.addX, o.addZ = t.component.addZ, o.movePosMy = new Laya.Vector3(t.component.movePosMy.x, t.component.movePosMy.y, t.component.movePosMy.z),
                            o.moveaddY = t.component.moveaddY, i && i.call(this, o), e.AddComponentAdv(ke, o);
                    }
                    break;

                case this.LayaColliderComponent:
                    {
                        let t = new Dt();
                        t.InitComponentId(Dt.id), i && i.call(this, t), e.AddComponentAdv(Dt, t);
                    }
                    break;

                case this.LayaRigidBodyComponent:
                    {
                        let t = new Oe();
                        t.InitComponentId(Oe.id), i && i.call(this, t), e.AddComponentAdv(Oe, t);
                    }
            }
        }
    }
    bt.AutoDestoryComponent = "AutoDestoryComponent", bt.FollowComponent = "FollowComponent",
        bt.GroupComponent = "GroupComponent", bt.Render3DComponent = "Render3DComponent",
        bt.RenderLaya2DComponent = "RenderLaya2DComponent", bt.RenderSpine2DComponent = "RenderSpine2DComponent",
        bt.RigidBodyComponent = "RigidBodyComponent", bt.TransformComponent = "TransformComponent",
        bt.Cover3DSFViewComponent = "Cover3DSFViewComponent", bt.CoverPlayerHudComponent = "CoverPlayerHudComponent",
        bt.ProvinceHudComponent = "ProvinceHudComponent", bt.ProvincePlatformComponent = "ProvincePlatformComponent",
        bt.AddSpeedItemComponent = "AddSpeedItemComponent", bt.AIComponent = "AIComponent",
        bt.AIMoveComponent = "AIMoveComponent", bt.AirSprintComponent = "AirSprintComponent",
        bt.AnimatorComponent = "AnimatorComponent", bt.BedComponent = "BedComponent", bt.BgMoveComponent = "BgMoveComponent",
        bt.BTFSMComponent = "BTFSMComponent", bt.BuffComponent = "BuffComponent", bt.CameraComponent = "CameraComponent",
        bt.CannonComponent = "CannonComponent", bt.CreateFollowerItemsComponent = "CreateFollowerItemsComponent",
        bt.EffSkinLevelComponent = "EffSkinLevelComponent", bt.FiltersComponent = "FiltersComponent",
        bt.FinishTargetComponent = "FinishTargetComponent", bt.FlyingRoadComponent = "FlyingRoadComponent",
        bt.GamePropsComponent = "GamePropsComponent", bt.GameRuleComponent = "GameRuleComponent",
        bt.HeartComponent = "HeartComponent", bt.IceFloorComponet = "IceFloorComponet",
        bt.JetpackComponent = "JetpackComponent", bt.JumpHeightComponent = "JumpHeightComponent",
        bt.JumpTwiceComponent = "JumpTwiceComponent", bt.KeepAirComponent = "KeepAirComponent",
        bt.LevelComponent = "LevelComponent", bt.LocalPlayerComponent = "LocalPlayerComponent",
        bt.MapBgMoveComponent = "MapBgMoveComponent", bt.MapComponent = "MapComponent",
        bt.MultiplayerComponent = "MultiplayerComponent", bt.NewComponent = "NewComponent",
        bt.PlayerSkinComponent = "PlayerSkinComponent", bt.PreLoadComponent = "PreLoadComponent",
        bt.ShadowComponent = "ShadowComponent", bt.ShakeCameraComponent = "ShakeCameraComponent",
        bt.SizeComponent = "SizeComponent", bt.SkillComponent = "SkillComponent", bt.SkinDebrisComponent = "SkinDebrisComponent",
        bt.SmothFollowComponent = "SmothFollowComponent", bt.SoundComponent = "SoundComponent",
        bt.SpeedComponent = "SpeedComponent", bt.TestComponent = "TestComponent", bt.TimeSlowComponet = "TimeSlowComponet",
        bt.UnitComponent = "UnitComponent", bt.LayaColliderComponent = "LayaColliderComponent",
        bt.LayaRigidBodyComponent = "LayaRigidBodyComponent";
    class Rt {
        static LoadAllPrefabRes(e) {
            for (let t = 0; t < Ue.AllPrefabList.length; t++) e.Add3D(Pe.GetRes(Ue.AllPrefabList[t]));
        }
        static CreatAll3DPrefabPool() {
            for (let e = 0; e < Ue.AllPrefabList.length; e++) this.Creat3DNodePool(Ue.AllPrefabList[e]);
        }
        static Creat3DPrefabPoolBylist(e) {
            for (let t = 0; t < e.length; t++) this.Creat3DNodePool(e[t]);
        }
        static Creat3DNodePool(e, t = 0) {
            Ps.Instance().EcsGameManager().nowGame.gameElementCreator.pool.Creat3DNodePool(e, Cn.ResModule().Get3DRes(Pe.GetRes(e)), Ps.Instance().EcsGameManager().nowGame.gameElementCreator.elementRoot, t);
        }
        static Creat3DNodePoolByPath(e, t, i = 0) {
            Ps.Instance().EcsGameManager().nowGame.gameElementCreator.pool.Creat3DNodePool(e, Cn.ResModule().Get3DRes(t), Ps.Instance().EcsGameManager().nowGame.gameElementCreator.elementRoot, i);
        }
        static CreatSpine2DNodePoolByPath(e, t = 0) {
            Ps.Instance().EcsGameManager().nowGame.gameElementCreator.pool.CreatSpine2DNodePool(e, Ps.Instance().EcsGameManager().nowGame.gameElementCreator.elementRoot2D, t);
        }
        static CreatSprite2DNodePoolByPath(e, t, i, o = 0) {
            Ps.Instance().EcsGameManager().nowGame.gameElementCreator.pool.Creat2DSpriteNodePool(e, Ps.Instance().EcsGameManager().nowGame.gameElementCreator.elementRoot2D, t, i, o);
        }
        static CreatSprite2DAniNodePoolByPath(e, t, i, o = 0) {
            Ps.Instance().EcsGameManager().nowGame.gameElementCreator.pool.Creat2DSpriteAniNodePool(e, Ps.Instance().EcsGameManager().nowGame.gameElementCreator.elementRoot2D, t, i, o);
        }
        static CreatPreLoadPrefabRes(e) {
            let t = Ps.Instance().EcsGameManager().nowGame.world.CreatEntity(), i = new wt();
            i.prefabName = e, t.AddComponentAdv(wt, i);
        }
        static CreatPrefabEntity(e, t = null, i = []) {
            let o = Ps.Instance().EcsGameManager().nowGame.world.CreatEntity(), n = Ps.Instance().EcsGameManager().nowGame.gameElementCreator.GetPrefabData(e);
            if (i.length > 0) {
                let e = 0;
                for (let s = 0; s < n.list.length; s++) e < i.length && n.list[s].name == i[e].name ? (bt.AddComponentToEnity(o, i[e], t),
                    e++) : bt.AddComponentToEnity(o, n.list[s], t);
            } else for (let e = 0; e < n.list.length; e++) bt.AddComponentToEnity(o, n.list[e], t);
            return o;
        }
        static CreatPrefabEntityUsePos(e, t = null, i = null, o = null) {
            return this.CreatPrefabEntity(e, function (e) {
                if (e.componentId == Te.id) {
                    let n = e;
                    t && (n.pos.x = t.x, n.pos.y = t.y, n.pos.z = t.z), i && (n.rotation.x = i.x, n.rotation.y = i.y,
                        n.rotation.z = i.z), o && (n.scale.x = o.x, n.scale.y = o.y, n.scale.z = o.z);
                }
            });
        }
        static BanGetLigt(e) { }
    }
    class Nt extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "PropUI");
        }
        onConstruct() {
            this.m_c_use = this.getControllerAt(0), this.m_list = this.getChildAt(0), this.m_n15 = this.getChildAt(1);
        }
    }
    Nt.URL = "ui://lcl1uliggh7u3y3ra";
    class Mt extends w {
        constructor() {
            super(...arguments), this.PropListShow = [], this.IceFloorKeepTime = 10;
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(Nt.createInstance()),
                this.LoadImage());
        }
        LoadImage() { }
        SetShowInfo(e) {
            this.PropListShow = e, this.SetLoadInfo();
        }
        SetLoadInfo() {
            this.List_Refresh();
        }
        List_Refresh() {
            let e = this.view.m_list;
            e.itemRenderer = Laya.Handler.create(this, this.onRenderItem, null, !1), e.numItems = this.PropListShow.length,
                e.on(fairygui.Events.CLICK_ITEM, this, this.On_Item), this.PlayA();
        }
        onRenderItem(e, t) {
            let i = this.PropListShow[e];
            for (var o, n = Cn.DataModule().GetLocal().prop.GetDatas(), s = 0; s < n.length; s++) {
                var a = Cn.DataModule().GetLocal().prop.Get(n[s].ID);
                if (i == a.ID) {
                    o = a;
                    break;
                }
            }
            t.m_n11.m_text_name.text = e.toString(), t.m_n11.m_text_name.text = o.Name;
            var l = Cn.DataModule().GetLocal().prop.Get(i);
            t.m_n11.m_n26.text = "";
            let h = r.GetPropIcon(o.ID);
            t.m_n11.m_load_icon.url = h;
            let d = Ps.NowGameWorld.GetEntitys([ke.id]);
            for (let e = 0; e < d.length; e++) {
                var m = Ps.NowGameWorld.GetEntitys([ct.id]);
                for (let e = 0; e < m.length; e++) this.IceFloorC = m[e].GetComponent(ct), this.IceFloorKeepTime = this.IceFloorC.IceFloorKeepTime;
            }
            "TimeSlow" == l.ID && (t.m_n11.m_n26.text = Math.ceil(Ci.KeepTimeSlow) + "秒");
            let c = this;
            "TimeSlow" != l.ID && "IceFloor" != l.ID || Laya.timer.loop(500, c, function () {
                Ps.NowGameWorld.GetEntitys([ke.id]);
                try {
                    "TimeSlow" == l.ID && (0 == Ci.KeepTimeSlow ? t.m_n11.m_n26.text = "" : t.m_n11.m_n26.text = Math.ceil(Ci.KeepTimeSlow) + "秒");
                } catch (e) {
                    e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                    Laya.timer.clearAll(c);
                }
            });
        }
        On_Item(e) {
            this.view.m_list.getChildIndex(e);
        }
        PlayA() {
            if ((Ci.PropPlay || null == Ci.PropPlay) && 0 != this.PropListShow.length) {
                this.view.m_list.getChildAt(this.PropListShow.length - 1).m_sizeplay.play(), Ci.PropPlay = !1;
            }
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            Laya.timer.clearAll(this), this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        onUpdate() { }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Mt);
            return e.name = Mt.UIName, t.uiName = Mt.UIName, t.jointOrder = !1, t;
        }
    }
    Mt.UIName = "PropUI";
    class kt extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "InGameUI");
        }
        onConstruct() {
            this.m_state = this.getControllerAt(0), this.m_Level = this.getControllerAt(1),
                this.m_star = this.getControllerAt(2), this.m_TimeSlowUnit = this.getControllerAt(3),
                this.m_c1 = this.getControllerAt(4), this.m_Input = this.getChildAt(0), this.m_joy = this.getChildAt(1),
                this.m_jumpBtn = this.getChildAt(2), this.m_ColaItemBtn = this.getChildAt(3), this.m_CannonItemBtn = this.getChildAt(4),
                this.m_TimeItemBtn = this.getChildAt(5), this.m_Timedown = this.getChildAt(6), this.m_TimeNormal = this.getChildAt(7),
                this.m_TimeUp = this.getChildAt(8), this.m_btn_save = this.getChildAt(9), this.m_list_hp = this.getChildAt(10),
                this.m_btn_skinOn = this.getChildAt(11), this.m_n280 = this.getChildAt(12), this.m_n281 = this.getChildAt(13),
                this.m_n282 = this.getChildAt(14), this.m_n283 = this.getChildAt(15), this.m_n339 = this.getChildAt(16),
                this.m_n338 = this.getChildAt(17), this.m_n337 = this.getChildAt(18), this.m_n285 = this.getChildAt(19),
                this.m_n286 = this.getChildAt(20), this.m_n287 = this.getChildAt(21), this.m_n288 = this.getChildAt(22),
                this.m_n289 = this.getChildAt(23), this.m_n290 = this.getChildAt(24), this.m_n291 = this.getChildAt(25),
                this.m_n301 = this.getChildAt(26), this.m_n302 = this.getChildAt(27), this.m_n303 = this.getChildAt(28),
                this.m_n304 = this.getChildAt(29), this.m_n308 = this.getChildAt(30), this.m_n309 = this.getChildAt(31),
                this.m_n310 = this.getChildAt(32), this.m_n315 = this.getChildAt(33), this.m_n316 = this.getChildAt(34),
                this.m_n317 = this.getChildAt(35), this.m_n318 = this.getChildAt(36), this.m_n319 = this.getChildAt(37),
                this.m_n320 = this.getChildAt(38), this.m_n321 = this.getChildAt(39), this.m_n322 = this.getChildAt(40),
                this.m_n323 = this.getChildAt(41), this.m_n324 = this.getChildAt(42), this.m_n325 = this.getChildAt(43),
                this.m_n328 = this.getChildAt(44), this.m_n329 = this.getChildAt(45), this.m_n333 = this.getChildAt(46),
                this.m_n332 = this.getChildAt(47), this.m_n331 = this.getChildAt(48), this.m_n341 = this.getChildAt(49),
                this.m_n342 = this.getChildAt(50), this.m_n343 = this.getChildAt(51), this.m_n340 = this.getChildAt(52),
                this.m_n344 = this.getChildAt(53), this.m_n345 = this.getChildAt(54), this.m_n346 = this.getChildAt(55),
                this.m_n347 = this.getChildAt(56), this.m_n348 = this.getChildAt(57), this.m_n349 = this.getChildAt(58),
                this.m_n279 = this.getChildAt(59), this.m_n330 = this.getChildAt(60), this.m_n336 = this.getChildAt(61),
                this.m_n335 = this.getChildAt(62), this.m_load_1v1icon = this.getChildAt(63), this.m_n357 = this.getChildAt(64),
                this.m_load_1v1M = this.getChildAt(65), this.m_Load1v1 = this.getChildAt(66), this.m_n273 = this.getChildAt(67),
                this.m_n355 = this.getChildAt(68), this.m_text_nowTime = this.getChildAt(69), this.m_text_nowHeight = this.getChildAt(70),
                this.m_n354 = this.getChildAt(71), this.m_n351 = this.getChildAt(72), this.m_Ctrl = this.getChildAt(73),
                this.m_CountDown = this.getChildAt(74), this.m_Ready = this.getChildAt(75), this.m_pauseBtn = this.getChildAt(76),
                this.m_IcePlayStar = this.getTransitionAt(0), this.m_PauseTime = this.getTransitionAt(1),
                this.m_t2 = this.getTransitionAt(2);
        }
    }
    kt.URL = "ui://lcl1uligqov43y3eo";
    class Ot { }
    Ot.HorizontalAxis = "Horizontal", Ot.VerticalAxis = "Vertical", Ot.HorizontalAxis2 = "Horizontal2",
        Ot.VerticalAxis2 = "Vertical2", Ot.JumpBtn = Laya.Keyboard.SPACE;
    class Et {
        constructor() {
            this.oldpos = new Laya.Vector2(0, 0), this.originPoint = new Laya.Vector2(0, 0),
                this.nowPoint = new Laya.Vector2(0, 0), this.dir = new Laya.Vector2(0, 0), this.vec2 = new Laya.Vector2(0, 0),
                this.vec2_1 = new Laya.Vector2(0, 0), this.isTouching = !1, this.maxRange = 50,
                this.minRange = -1, this.useAlpha = 1, this.noAlpha = 1, this.useFixJoy = !1, this.usefollowFinger = !1,
                this.nowTouchId = -1, this.slideTime = 0, this.clickTime = 0, this.OnSlider = new e(),
                this.OnClick = new e();
        }
        Init(e) {
            this.ui = e;
            let t = this;
            this.ui.on(Laya.Event.MOUSE_DOWN, this, function (i) {
                -1 == t.nowTouchId && (t.slideTime = 0, t.clickTime = 0, t.nowTouchId = i.touchId,
                    t.OnStart(i.stageX - e.x, i.stageY - e.y), t.FreshDir(i.stageX - e.x, i.stageY - e.y));
            }), this.ui.on(Laya.Event.MOUSE_MOVE, this, function (i) {
                t.nowTouchId == i.touchId && t.OnMove(i.stageX - e.x, i.stageY - e.y);
            }), this.ui.on(Laya.Event.MOUSE_UP, this, function (i) {
                if (t.nowTouchId == i.touchId) {
                    if (t.nowTouchId = -1, t.slideTime < .2) {
                        t.vec2_1.x = i.stageX - e.x - t.originPoint.x, t.vec2_1.y = i.stageY - e.y - t.originPoint.y;
                        let o = Laya.Vector2.scalarLength(t.vec2_1);
                        Laya.Vector2.normalize(t.vec2_1, t.vec2_1), o >= 150 && t.OnSlider.Call(t.vec2_1);
                    }
                    t.clickTime < .2 && t.OnClick.Call(t), t.OnEnd(i.stageX - e.x, i.stageY - e.y);
                }
            }), this.ui.on(Laya.Event.MOUSE_OUT, this, function (i) {
                t.nowTouchId == i.touchId && (t.nowTouchId = -1, t.OnEnd(i.stageX - e.x, i.stageY - e.y));
            }), this.ui.on(Laya.Event.MOUSE_OVER, this, function (i) {
                t.nowTouchId == i.touchId && (t.nowTouchId = -1, t.OnEnd(i.stageX - e.x, i.stageY - e.y));
            }), this.oldpos.x = this.ui.m_JoyBg.x, this.oldpos.y = this.ui.m_JoyBg.y, this.ui.m_Joy.alpha = this.noAlpha,
                this.ui.m_JoyBg.alpha = this.noAlpha;
        }
        OnStart(e, t) {
            this.isTouching = !0, this.useFixJoy || (this.originPoint.x = e, this.originPoint.y = t),
                this.nowPoint.x = e, this.nowPoint.y = t, this.useFixJoy || (this.ui.m_JoyBg.x = this.oldpos.x + e,
                    this.ui.m_JoyBg.y = this.oldpos.y + t), this.ui.m_Joy.x = this.oldpos.x + e, this.ui.m_Joy.y = this.oldpos.y + t;
        }
        OnMove(e, t) {
            this.ui.m_Joy.alpha = this.useAlpha, this.ui.m_JoyBg.alpha = this.useAlpha, this.FreshDir(e, t);
        }
        OnEnd(e, t) {
            this.originPoint.x = 0, this.originPoint.y = 0, this.nowPoint.x = 0, this.nowPoint.y = 0,
                this.isTouching = !1, this.ui.m_JoyBg.x = this.oldpos.x, this.ui.m_JoyBg.y = this.oldpos.y,
                this.ui.m_Joy.x = this.oldpos.x, this.ui.m_Joy.y = this.oldpos.y, this.FreshDir(0, 0),
                this.ui.m_Joy.alpha = this.noAlpha, this.ui.m_JoyBg.alpha = this.noAlpha;
        }
        FreshDir(e, t) {
            this.nowPoint.x = e, this.nowPoint.y = t;
            let i = 0;
            0 != e || 0 != t ? (this.dir.x = this.nowPoint.x - this.originPoint.x, this.dir.y = this.nowPoint.y - this.originPoint.y,
                i = Laya.Vector2.scalarLength(this.dir), Laya.Vector2.normalize(this.dir, this.dir),
                i > this.maxRange && (Laya.Vector2.scale(this.dir, this.maxRange, this.vec2), this.usefollowFinger ? (this.originPoint.x = this.nowPoint.x - this.vec2.x,
                    this.originPoint.y = this.nowPoint.y - this.vec2.y, this.ui.m_JoyBg.x = this.oldpos.x + this.originPoint.x,
                    this.ui.m_JoyBg.y = this.oldpos.y + this.originPoint.y) : (this.nowPoint.x = this.originPoint.x + this.vec2.x,
                        this.nowPoint.y = this.originPoint.y + this.vec2.y))) : (this.dir.x = 0, this.dir.y = 0),
                i < this.minRange ? (Cn.InputModule().SetAxisValue(Ot.HorizontalAxis, 0), Cn.InputModule().SetAxisValue(Ot.VerticalAxis, 0)) : (Cn.InputModule().SetAxisValue(Ot.HorizontalAxis, -this.dir.x),
                    Cn.InputModule().SetAxisValue(Ot.VerticalAxis, -this.dir.y)), this.ui.m_Joy.x = this.oldpos.x + this.nowPoint.x,
                this.ui.m_Joy.y = this.oldpos.y + this.nowPoint.y;
        }
        Update() {
            this.slideTime += o.TimeDeltaNoScale, this.clickTime += o.TimeDeltaNoScale;
        }
        Dispose() {
            Laya.timer.clearAll(this);
        }
    }
    class Bt extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "AlwaysUI");
        }
        onConstruct() {
            this.m_btn_gm = this.getChildAt(0), this.m_load_shareIcon = this.getChildAt(1),
                this.m_t_feitianBox = this.getTransitionAt(0), this.m_t2 = this.getTransitionAt(1);
        }
    }
    Bt.URL = "ui://lcl1uligpy0n3y3ky";
    class Vt extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "GMUI");
        }
        onConstruct() {
            this.m_c1 = this.getControllerAt(0), this.m_n10 = this.getChildAt(0), this.m_n26 = this.getChildAt(1),
                this.m_btn_gm = this.getChildAt(2), this.m_btn_test1 = this.getChildAt(3), this.m_btn_test2 = this.getChildAt(4),
                this.m_btn_close = this.getChildAt(5), this.m_text_coin = this.getChildAt(6), this.m_btn_addGem = this.getChildAt(7),
                this.m_btn_addCoin = this.getChildAt(8), this.m_btn_clear = this.getChildAt(9),
                this.m_btn_addGear = this.getChildAt(10), this.m_btn_tomorrow = this.getChildAt(11),
                this.m_btn_win = this.getChildAt(12), this.m_btn_fail = this.getChildAt(13), this.m_btn_freeVideo = this.getChildAt(14),
                this.m_btn_test3 = this.getChildAt(15), this.m_btn_GoEnd = this.getChildAt(16),
                this.m_btn_level = this.getChildAt(17), this.m_n38 = this.getChildAt(18), this.m_btn_gmShow = this.getChildAt(19),
                this.m_btn_Place1 = this.getChildAt(20), this.m_btn_Place2 = this.getChildAt(21),
                this.m_btn_Place3 = this.getChildAt(22), this.m_btn_Place4 = this.getChildAt(23),
                this.m_btn_Place5 = this.getChildAt(24), this.m_btn_Place6 = this.getChildAt(25),
                this.m_btn_Place7 = this.getChildAt(26), this.m_btn_Place8 = this.getChildAt(27),
                this.m_btn_GetSkin = this.getChildAt(28), this.m_btn_Place9 = this.getChildAt(29),
                this.m_btn_Place10 = this.getChildAt(30), this.m_btn_Place11 = this.getChildAt(31),
                this.m_n41 = this.getChildAt(32), this.m_btn_close2 = this.getChildAt(33), this.m_load_test = this.getChildAt(34),
                this.m_btn_UI = this.getChildAt(35);
        }
    }
    Vt.URL = "ui://lcl1uligpy0n3y3lj";
    class Ht extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "GameOverUI");
        }
        onConstruct() {
            this.m_c_type = this.getControllerAt(0), this.m_GetResShow = this.getControllerAt(1),
                this.m_c1 = this.getControllerAt(2), this.m_c_1v1 = this.getControllerAt(3), this.m_n189 = this.getChildAt(0),
                this.m_btn_share = this.getChildAt(1), this.m_n206 = this.getChildAt(2), this.m_n211 = this.getChildAt(3),
                this.m_btn_close = this.getChildAt(4), this.m_text_winTime = this.getChildAt(5),
                this.m_n292 = this.getChildAt(6), this.m_Win = this.getChildAt(7), this.m_n291 = this.getChildAt(8),
                this.m_btn_again2 = this.getChildAt(9), this.m_btn_close2 = this.getChildAt(10),
                this.m_Failed = this.getChildAt(11), this.m_btn_closeGetRes = this.getChildAt(12),
                this.m_n289 = this.getChildAt(13), this.m_n283 = this.getChildAt(14), this.m_n284 = this.getChildAt(15),
                this.m_GetReslist2 = this.getChildAt(16), this.m_n286 = this.getChildAt(17), this.m_GetRes2 = this.getChildAt(18),
                this.m_n296 = this.getChildAt(19), this.m_n294 = this.getChildAt(21), this.m_n295 = this.getChildAt(22),
                this.m_n293 = this.getChildAt(23), this.m_n298 = this.getChildAt(24), this.m_n297 = this.getChildAt(25),
                this.m_n299 = this.getChildAt(26), this.m_n300 = this.getChildAt(27), this.m_n301 = this.getChildAt(28),
                this.m_n302 = this.getChildAt(28), this.m_n304 = this.getChildAt(29), this.m_btn_1v1 = this.getChildAt(30),
                this.m_text_1v1Tip = this.getChildAt(31), this.m_1v1TipBg = this.getChildAt(32),
                this.m_ShowWin = this.getTransitionAt(0), this.m_ShowFailed = this.getTransitionAt(1),
                this.m_ShowArriveButNoAdd = this.getTransitionAt(2), this.m_ShowGetRes = this.getTransitionAt(3),
                this.m_GetResShow222 = this.getTransitionAt(4);
        }
    }
    Ht.URL = "ui://lcl1uligahdo3y3j2";
    class Ft extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "GetBoxUI");
        }
        onConstruct() {
            this.m_c1 = this.getControllerAt(0), this.m_n16 = this.getChildAt(0), this.m_n2 = this.getChildAt(1),
                this.m_n4 = this.getChildAt(2), this.m_btn_close = this.getChildAt(3), this.m_n20 = this.getChildAt(4),
                this.m_n18 = this.getChildAt(5), this.m_n19 = this.getChildAt(6), this.m_n6 = this.getChildAt(7),
                this.m_n11 = this.getChildAt(8), this.m_n12 = this.getChildAt(9), this.m_n13 = this.getChildAt(10),
                this.m_n14 = this.getChildAt(11), this.m_n15 = this.getChildAt(12), this.m_n5 = this.getChildAt(13);
        }
    }
    Ft.URL = "ui://lcl1uligvdlp3y3vr";
    class Wt extends w {
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(Ft.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() {
            this.List_Refresh(), this.view.m_n11.text = Ci.gameMAXHight.toFixed(0) + "m";
        }
        List_Refresh() { }
        onRenderItem(e, t) { }
        On_Item(e) { }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_n15, this, this.onBtn_OpenBox1);
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(Wt.UIName);
        }
        onBtn_OpenBox1() {
            this.GetLuckBox1();
        }
        onBtn_OpenBox2() {
            let e = this;
            YYGGames.showReward(() => {
                To.GetRewardBtnFun(function () {
                    e.GetLuckBox2();
                }, u.GetHeightBox, null, null, 0);
            })
        }
        GetLuckBox1() {
            Cn.UIModule().HideUI(Wt.UIName), Cn.DataModule().GetUser().GetSaveKey("GetHeightbobx").count += 1,
                Ci.GetBoxNum -= 1;
            let e = Cn.DataModule().GetLocal().Lottery.GetReward("Chest_hight1"), t = Ii.ItemDataKey_GetAndShow(e, 2);
            Ii.ShowGetHeightBox(t);
        }
        GetLuckBox2() {
            Cn.UIModule().HideUI(Wt.UIName), Cn.DataModule().GetUser().GetSaveKey("GetHeightbobx").count += 1;
            let e = Cn.DataModule().GetLocal().Lottery.GetReward("Chest_2"), t = Ii.ItemDataKey_GetAndShow(e, 2);
            Ii.ShowGetHeightBox(t);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            YYGGames.gameBanner.visible = false;
            console.error(" YYGGames.gameBanner.visible:" + YYGGames.gameBanner.visible);

            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        CreateLuckBoxShow() { }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Wt);
            return e.name = Wt.UIName, t.uiName = Wt.UIName, t;
        }
    }
    Wt.UIName = "GetBoxUI";
    class zt { }
    zt.JSCode = "JSCode", zt.Login = "Login";
    class jt {
        static SetRankRes(e, t) {
            jt.RankNetCD = e, jt.rankWorldRes = t;
        }
        static User_JSCode(e, t, i, o = null, n = !0) {
            Cn.NetModule().Request({
                code: e
            }, zt.JSCode, t, i, o, n);
        }
        static User_Login(e, t, i, o = null, n = !0) {
            Cn.NetModule().Request({
                id: e
            }, zt.Login, t, i, o, n);
        }
        static UPrank(e) {
            if (!s.IS_WECHAT_PLATFORM && !s.IS_TT_PLATFORM) return;
            console.log("开始上报结算", e);
            let t, i;
            if (t = Cn.DataModule().GetUser().GetData().name, i = Cn.DataModule().GetUser().GetData().icon,
                "" == Ni.openId) return;
            if ("" == t || null == t || null == t) return;
            if ("" == i || null == i || null == i) return;
            if (e.passedTime < 10) return;
            let o = Se.Hex("platformH" + e.height + "platformT" + e.passedTime).toLocaleLowerCase(), n = {
                channel: a.Platform + a.HeZuoFang,
                version: "1.0.3",
                openId: Ni.openId,
                name: t,
                icon: i,
                height: e.height,
                passedTime: e.passedTime,
                sign: o
            };
            Cn.NetModule().Request(n, "", //https://thewayup.dianli100.com/api/saveRankInfo
                this, function (e) {
                    console.log("上传成功", e);
                }, function (e) {
                    console.log("上传失败了", e);
                }, !1);
        }
        static DownRank(e, t = !0) {
            if (!s.IS_WECHAT_PLATFORM && !s.IS_TT_PLATFORM) return;
            if (jt.RankNetCD > 0) return void e.call(this, jt.rankWorldRes);
            if ("" == Ni.openId) return;
            let i = {
                channel: a.Platform + a.HeZuoFang,
                version: "1.0.3",
                openId: Ni.openId
            };
            Cn.NetModule().Request(i, "",//https://thewayup.dianli100.com/api/getRank
                this, e, function (e) {
                    console.log("下载失败了", e), To.ShowTip("请求失败,请稍后再试");
                }, t);
        }
        static upAIData(e, t, i) {
            if (!s.IS_WECHAT_PLATFORM) return;
            let o = {
                openId: "1",
                height: e,
                passedTime: t,
                data: i
            };
            Cn.NetModule().Request(o, "",//https://thewayup.dianli100.com/api/saveClientAIData
                this, function (e) {
                    console.log("AI数据上传成功", e);
                }, function (e) {
                    console.log("AI数据上传失败了", e);
                }, !1);
        }
        static Up1v1Data(e, t, i, o, n = !1) {
            if (!s.IS_WECHAT_PLATFORM) return;
            if (a.AutoRecord) return;
            if ("" == Ni.openId) return;
            let r = {
                channel: a.Platform + a.HeZuoFang,
                key: e,
                data: t
            };
            Cn.NetModule().Request(r, "",//https://thewayup.dianli100.com/api/saveShare1V1
                this, i, o, n);
        }
        static Down1v1Data(e, t, i = !0) {
            if (!s.IS_WECHAT_PLATFORM) return;
            if ("" == Ni.openId) return;
            let o = {
                channel: a.Platform + a.HeZuoFang,
                key: Ai.Instance.key1V1
            };
            console.log("请求1v1", o), Cn.NetModule().Request(o, "",//https://thewayup.dianli100.com/api/queryShare1V1
                this, e, t, i);
        }
    }
    jt.RankNetCD = 0;
    class Kt {
        static get _NumConvertSetDict() {
            if (!Kt.__NumConvertCharSetDict) {
                Kt.__NumConvertCharSetDict = {};
                for (let e = 0; e < Kt._NumConvertCharSet.length; e++) Kt.__NumConvertCharSetDict[Kt._NumConvertCharSet[e]] = e;
            }
            return Kt.__NumConvertCharSetDict;
        }
        static get _NumConvertDict() {
            if (!Kt.__NumConvertDict) {
                Kt.__NumConvertDict = {};
                for (let t = 0; t < Kt._NumConvertChar.length; t++) {
                    var e = Kt._NumConvertChar[t];
                    for (let i = 0; i < e.length; i++) Kt.__NumConvertDict[e[i]] = t;
                }
                for (let e = 0; e < Kt._NumConvertSign.length; e++) Kt.__NumConvertDict[Kt._NumConvertSign[e]] = "-";
                for (let e = 0; e < Kt._NumConvertPoint.length; e++) Kt.__NumConvertDict[Kt._NumConvertPoint[e]] = ".";
                for (let e = 0; e < Kt._NumConvertObscure.length; e++) Kt.__NumConvertDict[Kt._NumConvertObscure[e]] = "";
            }
            return Kt.__NumConvertDict;
        }
        static Encode_Num(e) {
            var t = e.toString(), i = "", o = Math.floor(1e3 * Math.random()), n = Math.floor(50 * Math.random()) + 50;
            if (0 == e) return "";
            var s = 0, a = "";
            for (let e = 0; e < t.length; e++) {
                var r = t[e];
                switch (r) {
                    case "-":
                        a = Kt._NumConvertSign[o % Kt._NumConvertSign.length];
                        break;

                    case ".":
                        a = Kt._NumConvertPoint[o % Kt._NumConvertPoint.length];
                        break;

                    default:
                        var l = parseInt(r);
                        a = Kt._NumConvertChar[l][o % Kt._NumConvertChar[l].length];
                }
                i += a, s += Kt._NumConvertSetDict[a], o += n;
            }
            var h = Math.max(i.length, 8), d = i.split("");
            for (let e = 0; e < h; e++) a = Kt._NumConvertObscure[o % Kt._NumConvertObscure.length],
                s += Kt._NumConvertSetDict[a], d.splice(o % d.length, 0, a), o += n;
            i = d.join("");
            var m = 0;
            for (let e = 0; e < i.length; e++) m += Kt._NumConvertSetDict[i[e]] * e;
            l = 10 - m % 10 - 1;
            i += a = Kt._NumConvertCharSet[l], o += n;
            var c = 10 - (s += Kt._NumConvertSetDict[a]) % 10 - 1;
            return i += a = Kt._NumConvertCharSet[c];
        }
        static Decode_Num(e, t = 0) {
            if (!e || e.length < 3) return t;
            try {
                for (var i = 0, o = 0, n = 0, s = 0; s < e.length; s++) o += i = Kt._NumConvertSetDict[e[s]],
                    s < e.length - 1 && (s == e.length - 2 ? n += i : n += i * s);
                if ((o + 1) % 10 != 0) return console.warn("余数校验失败", o), t;
                if ((n + 1) % 10 != 0) return console.warn("顺序校验失败"), t;
                let a = "";
                e = e.slice(0, -2);
                for (let t = 0; t < e.length; t++) a += Kt._NumConvertDict[e[t]];
                return parseFloat(a);
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.warn(e);
            }
            return t;
        }
        static CreatSubstitute(e) { }
    }
    Kt._NumConvertCharSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghiklmnopqrstuvwxyz`~@!#$%^&*()_+-=[]{};':<>,./?0123456789",
        Kt.__NumConvertCharSetDict = null, Kt._NumConvertObscure = "]VOK5w8!#p2/Srxyim(Tot_9Z6CnJ1",
        Kt._NumConvertSign = "De%zg", Kt._NumConvertPoint = "E>3hR", Kt._NumConvertChar = ["7f$=A", "u^@&[", ".0k:4", "NYc}L", ";BMq-", "IH{d)", "Qv~<'", "X`*GU", "ab,?W", "+FsPl"],
        Kt.__NumConvertDict = null;
    class Jt extends w {
        constructor() {
            super(...arguments), this.ResListShow = [], this.isWin = !1, this.IsShowGetRes = !1;
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(Ht.createInstance()),
                this.AllOnClick(), this.LoadImage()), Cn.UIModule().HideUI(Mt.UIName), this.SetLoadInfo();
            window["GameOverUI"] = this.view;
        }
        LoadImage() {
            s.IS_WECHAT_PLATFORM ? this.view.m_btn_share.visible = !0 : this.view.m_btn_share.visible = !1;
        }
        SetLoadInfo() {
            Cn.UIModule().GetUI(ri.UIName).view.m_state.setSelectedPage("CountDown"), this.ResListShow = Ci.ShowResPropNameList,
                this.List_Refresh(), this.isWin = Ci.isWin;
            let e = Cn.DataModule().GetUser();
            "" == Cn.DataModule().GetUser().GetData().icon ? s.IS_WECHAT_PLATFORM && Ai.Instance.AuthorizeUserInfo(function () {
                Cn.UIModule().GetUI(Jt.UIName).IsUpRank();
            }) : this.IsUpRank(), this.GetAIRecordData();
            let t = Cn.DataModule().GetUser().GetSaveKey("GetHeightbobx");
            if (Ci.GetBoxNum > 0 && t.count < 4 && Cn.UIModule().ShowUI(Wt.UIName), Ci.gameHight > Ci.HeightRecord && (Ci.HeightRecord = Math.floor(Ci.gameHight),
                Cn.DataModule().GetUser().SetHeightRecord(Ci.HeightRecord), this.view.m_n298.visible = !0,
                a.Platform == s.WECHAT && (this.view.m_btn_1v1.visible = !0, Ii.GetUI_AlwaryUI().SetLoadShareIcon())),
                a.Platform == s.WECHAT && 0 == a.IsInWebTest && Ci.gameMAXHight > Cn.DataModule().GetUser().GetData().HeightRecordRank) {
                Cn.DataModule().GetUser().GetData().HeightRecordRank = Math.floor(Ci.gameMAXHight);
                let e = new Laya.WXOpenDataViewer(), t = {
                    type: 1,
                    key: "rank",
                    KVData: {
                        score: Cn.DataModule().GetUser().GetData().HeightRecordRank
                    }
                };
                e.postMsg(t);
            }
            this.view.m_n295.text = Ci.gameMAXHight.toFixed(0) + "m",
                this.view.m_n301.text = Ci.HeightRecord.toFixed(0) + "m",
                this.isWin ? (
                    this.view.m_ShowWin.play(),
                    this.view.m_c_type.setSelectedIndex(0),
                    this.view.m_text_winTime.text = xo.Time_TransitionHour2(Ci.gameTime) + "S",
                    e.GetData().levelData.win++
                ) : (
                    this.view.m_ShowArriveButNoAdd.play(),
                    this.view.m_c_type.setSelectedIndex(1)),
                Ni.isLoad1v1 && (
                    this.view.m_c_1v1.setSelectedIndex(1),
                    Ci.gameMAXHight >= Number(Ai.Instance.Data1V1H) ? (
                        this.view.m_btn_1v1.visible = !0,
                        this.view.m_text_1v1Tip.text = "挑战玩家" + xo.TextB_StrColor(Ai.Instance.Name1v1, "#34ffb0") + "成功!",
                        console.error("调整成功", Ai.Instance.Name1v1)
                    ) : this.view.m_text_1v1Tip.text = "挑战玩家" + xo.TextB_StrColor(Ai.Instance.Name1v1, "#34ffb0") + "失败!",
                    Ni.isLoad1v1 = !1);
        }
        List_Refresh() {
            let e = this.view.m_GetReslist2;
            e.itemRenderer = Laya.Handler.create(this, this.onRenderItem, null, !1), e.numItems = this.ResListShow.length,
                e.on(fairygui.Events.CLICK_ITEM, this, this.On_Item);
        }
        onRenderItem(e, t) {
            let i = this.ResListShow[e];
            t.m_n0.m_text_name.text = e.toString(), t.m_n0.m_text_name.text = i, "萝卜" == i && (t.m_n0.m_text_number.text = Ci.CoinNumber.toString()),
                "皮肤碎片" == i && (t.m_n0.m_text_number.text = Ci.SkinDebrisNumber.toString());
        }
        On_Item(e) {
            this.view.m_GetReslist2.getChildIndex(e);
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_btn_close2, this, this.onBtn_Close),
                To.OnClick(this.view.m_btn_again2, this, this.m_btn_again), To.OnClick(this.view.m_btn_share, this, this.m_btn_share),
                To.OnClick(this.view.m_btn_1v1, this, this.m_btn_1v1);
        }
        m_btn_1v1() {
            // "" != Cn.DataModule().GetUser().GetData().icon ? Ai.Instance.SaveHight1v1() : To.ShowTip("需要授权头像信息才可以噢");
        }
        m_btn_share() {
            // i.Warn("点击分享"), Ai.Instance.ShareBase(null, "结算页分享");
        }
        m_btn_NextLevel() {
            this.ShowGetResUI(function () {
                Ci.nowLevel += 1, Cn.UIModule().HideUI(ri.UIName), Cn.UIModule().HideUI(Jt.UIName),
                    Us.StartMainGame();
            });
        }
        onBtn_Close() {
            YYGGames.showInterstitial(() => {
                this.ShowGetResUI(function () {
                    Cn.UIModule().HideUI(ri.UIName), Cn.UIModule().HideUI(Jt.UIName), Us.StartCoverGame();
                });
            });
        }
        m_btn_again() {
            YYGGames.showInterstitial(() => {
                this.ShowGetResUI(function () {
                    Cn.UIModule().HideUI(ri.UIName), Cn.UIModule().HideUI(Jt.UIName), Us.StartMainGameWithBigin();
                });
            });
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            YYGGames.gameBanner.visible = true;
            console.error(" YYGGames.gameBanner.visible:" + YYGGames.gameBanner.visible);
            window["gameoveruishow"] = true;

            super.Show(), this.Load();
        }
        Hide() {
            YYGGames.gameBanner.visible = false;
            console.error(" YYGGames.gameBanner.visible:" + YYGGames.gameBanner.visible);
            window["gameoveruishow"] = false;
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            Ci.LevelList = [], xo.PrioritySetShow();
        }
        ShowGetResUI(e) {
            if (0 == Ci.isWin) return void e.call(this);
            let t = yi.NewUserItemData();
            t.type = C.Coin, t.id = "Coin", t.count = 300, Ci.GetRewardList.push(C.Coin + "_" + C.Coin + "_300"),
                Ii.ItemDataKey_GetAndShow(Ci.GetRewardList, 0, "", e);
        }
        GetAIRecordData() {
            Ci.isRecord = !1, Ci.IsRecordIng = !1, i.Warn("***************录制关闭******************"),
                Ci.AIRecordPointListToString = "";
            let e = [];
            for (let t = 0; t < Ci.AIRecordPointList.length; t++) {
                let i = "";
                if (i = Ci.AIRecordPointList[t].pos.x.toFixed(1), i += "_", i += Ci.AIRecordPointList[t].pos.y.toFixed(1),
                    i += "_", i += Ci.AIRecordPointList[t].pos.z.toFixed(1), t + 1 < Ci.AIRecordPointList.length && 0 == Ci.AIRecordPointList[t].type && Ci.AIRecordPointList[t + 1].pos.x.toFixed(1) == Ci.AIRecordPointList[t].pos.x.toFixed(1) && Ci.AIRecordPointList[t + 1].pos.y.toFixed(1) == Ci.AIRecordPointList[t].pos.y.toFixed(1) && Ci.AIRecordPointList[t + 1].pos.z.toFixed(1) == Ci.AIRecordPointList[t].pos.z.toFixed(1) && (Ci.AIRecordPointList[t].type = 2),
                    0 != Ci.AIRecordPointList[t].type) if ("" != Ci.AIRecordPointList[t].OtherInfo) {
                        let o = i + "_" + Ci.AIRecordPointList[t].type + "_" + Ci.AIRecordPointList[t].OtherInfo;
                        e.push(o);
                    } else {
                        let o = i + "_" + Ci.AIRecordPointList[t].type;
                        e.push(o);
                    } else {
                    let t = i;
                    e.push(t);
                }
            }
            let t = "";
            for (let i = 0; i < e.length; i++) t += e[i], t += ",";
            if (Ci.AIRecordPointListToString = t, this.isWin) {
                if (console.log("上报AI"), a.IsGM) return;
                let e = new _i();
                e.height = Ci.gameMAXHight, e.passedTime = Math.floor(Ci.gameTime), jt.upAIData(e.height, e.passedTime, Ci.AIRecordPointListToString);
            }
        }
        IsUpRank() {
            let e = this;
            Ci.Getrank ? Ci.rankList.length > 0 ? (Ci.Minrank = Ci.rankList[Ci.rankList.length - 1],
                this.FinishUpRank()) : jt.UPrank(this.GetRankData()) : jt.DownRank(function (t) {
                    Ci.rankList = t.rank, Ci.Myrank = t.myRank, Ci.Getrank = !0, jt.SetRankRes(10, t),
                        Ci.rankList.length > 0 ? (Ci.Minrank = Ci.rankList[Ci.rankList.length - 1], e.FinishUpRank()) : jt.UPrank(e.GetRankData());
                });
        }
        FinishUpRank() {
            if (Ci.gameMAXHight && Ci.gameTime) {
                if (Ci.rankList.length < 100) return void jt.UPrank(this.GetRankData());
                if (Ci.Minrank) {
                    if (Ci.gameMAXHight > Ci.Minrank.height) return void jt.UPrank(this.GetRankData());
                    if (Ci.gameMAXHight == Ci.Minrank.height && Ci.gameTime < Ci.Minrank.passedTime) return void jt.UPrank(this.GetRankData());
                }
            }
        }
        GetRankData() {
            let e = new _i();
            return e.height = Math.floor(Ci.gameMAXHight), e.passedTime = parseFloat((100 * Kt.Decode_Num(Ci.gameTimeStr)).toFixed(2)),
                e;
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Jt);
            return e.name = Jt.UIName, t.uiName = Jt.UIName, t;
        }
    }
    Jt.UIName = "GameOverUI";
    class Yt {
        static LerpAngle(e, t, i) {
            var o = Yt.Repeat(t - e, 360);
            return o > 180 && (o -= 360), e + o * Yt.Clamp01(i);
        }
        static Lerp(e, t, i) {
            return e + (t - e) * Yt.Clamp01(i);
        }
        static Repeat(e, t) {
            return e - Math.floor(e / t) * t;
        }
        static Clamp01(e) {
            return e < 0 ? 0 : e > 1 ? 1 : e;
        }
        static VecToAngle(e) {
            return Math.atan2(e.x, e.y) * Yt.PiToDeg;
        }
        static VecRotate(e, t) {
            return new Laya.Vector2(e.x * Math.cos(t * Yt.DegToPi) - e.y * Math.sin(t * Yt.DegToPi), e.x * Math.sin(t * Yt.DegToPi) + e.y * Math.cos(t * Yt.DegToPi));
        }
        static AngleToDir(e) {
            let t = Yt.VecRotate(new Laya.Vector2(0, 1), e);
            return t.x = -t.x, t;
        }
        static SignVecAngle(e, t) {
            var i = Yt.VecToAngle(e) - Yt.VecToAngle(t);
            return Math.abs(i) > 180 && (i > 0 ? i -= 360 : i = 360 + i), i;
        }
        static DeltaAngle(e, t) {
            var i = Yt.Repeat(t - e, 360);
            return i > 180 && (i -= 360), i;
        }
        static MoveTowardsAngle(e, t, i) {
            var o = Yt.DeltaAngle(e, t);
            return -i < o && o < i ? t : (t = e + o, Yt.MoveTowards(e, t, i));
        }
        static MoveTowards(e, t, i) {
            return Math.abs(t - e) <= i ? t : e + Yt.Sign(t - e) * i;
        }
        static Vector3MoveTowards(e, t, i, o) {
            if (Laya.Vector3.distance(e, t) <= i) return o.x = t.x, o.y = t.y, void (o.z = t.z);
            this.vec3.x = t.x - e.x, this.vec3.y = t.y - e.y, this.vec3.z = t.z - e.z, Laya.Vector3.normalize(this.vec3, this.vec3),
                o.x += this.vec3.x * i, o.y += this.vec3.y * i, o.z += this.vec3.z * i;
        }
        static IsVec3Same(e, t) {
            return e.x == t.x && e.y == t.y && e.z == t.z;
        }
        static Sign(e) {
            return e < 0 ? -1 : 1;
        }
        static GetPointToLintDistance(e, t, i) {
            Laya.Vector3.subtract(t, e, this.gp0), Laya.Vector3.subtract(i, e, this.gp1);
            let o = Laya.Vector3.dot(this.gp0, this.gp1);
            if (o < 0) return Laya.Vector3.distance(e, i);
            if (o > Laya.Vector3.dot(this.gp0, this.gp0)) return Laya.Vector3.distance(t, i);
            Laya.Vector3.cross(e, t, this.gp0), Laya.Vector3.scale(this.gp0, o, this.gp1), Laya.Vector3.add(e, this.gp1, this.gp2),
                Laya.Vector3.subtract(t, e, this.gp0), Laya.Vector3.subtract(e, i, this.gp1), Laya.Vector3.cross(this.gp0, this.gp1, this.gp2),
                this.gp0.x = 0, this.gp0.y = 0, this.gp0.z = 0;
            let n = Laya.Vector3.distance(this.gp0, this.gp2);
            return Laya.Vector3.subtract(t, e, this.gp1), n / Laya.Vector3.distance(this.gp0, this.gp1);
        }
        static CreatUUId() {
            var e = new Date().getTime();
            return window.performance && "function" == typeof window.performance.now && (e += performance.now()),
                "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (t) {
                    var i = (e + 16 * Math.random()) % 16 | 0;
                    return e = Math.floor(e / 16), ("x" == t ? i : 3 & i | 8).toString(16);
                });
        }
    }
    Yt.PiToDeg = 57.3, Yt.DegToPi = .01745, Yt.vec3 = new Laya.Vector3(0, 0, 0), Yt.gp0 = new Laya.Vector3(0, 0, 0),
        Yt.gp1 = new Laya.Vector3(0, 0, 0), Yt.gp2 = new Laya.Vector3(0, 0, 0);
    class Xt extends w {
        constructor() {
            super(...arguments), this.testTime = 0;
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(Vt.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() {
            a.isShowGM ? (a.IsFreeVideo = !0, this.view.m_c1.setSelectedIndex(1)) : this.view.m_c1.setSelectedIndex(0);
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_btn_clear, this, this.Om_btn_clear),
                To.OnClick(this.view.m_btn_addCoin, this, this.Om_btn_addCoin), To.OnClick(this.view.m_btn_addGem, this, this.m_btn_addGem),
                To.OnClick(this.view.m_btn_addGear, this, this.Om_btn_addGear), To.OnClick(this.view.m_btn_test1, this, this.Om_btn_test1),
                To.OnClick(this.view.m_btn_GoEnd, this, this.Om_btn_GoEnd), To.OnClick(this.view.m_btn_test2, this, this.Om_btn_test2),
                To.OnClick(this.view.m_btn_test3, this, this.Om_btn_test3), To.OnClick(this.view.m_btn_tomorrow, this, this.m_btn_tomorrow),
                To.OnClick(this.view.m_btn_win, this, this.m_btn_win), To.OnClick(this.view.m_btn_fail, this, this.m_btn_fail),
                To.OnClick(this.view.m_btn_freeVideo, this, this.m_btn_freeVideo), To.OnClick(this.view.m_btn_gm, this, this.m_btn_gm),
                To.OnClick(this.view.m_btn_gmShow, this, this.m_btn_gm), To.OnClick(this.view.m_btn_GetSkin, this, this.m_btn_GetSkin),
                To.OnClick(this.view.m_btn_close2, this, this.onBtn_Close), To.OnClick(this.view.m_btn_Place1, this, this.m_btn_Place1),
                To.OnClick(this.view.m_btn_Place2, this, this.m_btn_Place2), To.OnClick(this.view.m_btn_Place3, this, this.m_btn_Place3),
                To.OnClick(this.view.m_btn_Place4, this, this.m_btn_Place4), To.OnClick(this.view.m_btn_Place5, this, this.m_btn_Place5),
                To.OnClick(this.view.m_btn_Place6, this, this.m_btn_Place6), To.OnClick(this.view.m_btn_Place7, this, this.m_btn_Place7),
                To.OnClick(this.view.m_btn_Place8, this, this.m_btn_Place8), To.OnClick(this.view.m_btn_Place9, this, this.m_btn_Place9),
                To.OnClick(this.view.m_btn_Place10, this, this.m_btn_Place10), To.OnClick(this.view.m_btn_Place11, this, this.m_btn_Place11),
                To.OnClick(this.view.m_btn_UI, this, this.m_btn_UI), To.OnClick(this.view.m_btn_level, this, this.m_btn_level);
        }
        m_btn_level() {
            this.view.m_c1.setSelectedIndex(1);
        }
        m_btn_UI() {
            let e = Cn.UIModule().GetUI(ri.UIName);
            e && e.view && (e.view.alpha = 0);
            let t = Cn.UIModule().GetUI(qt.UIName);
            t && t.view && (t.view.m_btn_gm.alpha = 0);
        }
        m_btn_tomorrow() {
            Cn.DataModule().GetUser().GetData().nowTime = 0, Mi.UserTomorrowRefresh();
        }
        m_btn_gm() {
            a.IsGM = !1, Cn.UIModule().HideUI(Xt.UIName)
            // , Cn.UIModule().ShowUI(qt.UIName);
        }
        m_btn_GetSkin() {
            let e = [], t = Cn.DataModule().GetLocal().Hero.GetDatas();
            for (let i = 0; i < t.length; i++) {
                let o = C.Hero + "_" + t[i].ID;
                e.push(o);
            }
            Ii.ItemDataKey_GetAndShow(e, 2);
        }
        Om_btn_GoEnd() {
            let e = new Laya.Vector3(-24, 511, -84.2);
            this.ChangePos(e);
        }
        m_btn_Place1() {
            let e = new Laya.Vector3(118, 63, -54);
            this.ChangePos(e);
        }
        m_btn_Place2() {
            let e = new Laya.Vector3(-29, 96, -24);
            this.ChangePos(e);
        }
        m_btn_Place3() {
            let e = new Laya.Vector3(29, 137, -51);
            this.ChangePos(e);
        }
        m_btn_Place4() {
            let e = new Laya.Vector3(91, 190, 15);
            this.ChangePos(e);
        }
        m_btn_Place5() {
            let e = new Laya.Vector3(6, 348, -47);
            this.ChangePos(e);
        }
        m_btn_Place6() {
            let e = new Laya.Vector3(0, 0, 0);
            this.ChangePos(e);
        }
        m_btn_Place7() {
            let e = new Laya.Vector3(-17, 240, -81);
            this.ChangePos(e);
        }
        m_btn_Place8() {
            let e = new Laya.Vector3(-18, 510, -19);
            this.ChangePos(e);
        }
        m_btn_Place9() {
            let e = new Laya.Vector3(68, 411, -39);
            this.ChangePos(e);
        }
        m_btn_Place10() {
            let e = new Laya.Vector3(91, 450, 32);
            this.ChangePos(e);
        }
        m_btn_Place11() {
            let e = new Laya.Vector3(-39, 495, 37);
            this.ChangePos(e);
        }
        ChangePos(e) {
            var t = Ps.NowGameWorld.GetEntitys([ke.id]);
            for (let a = 0; a < t.length; a++) {
                var i = t[a], o = i.GetComponent(ke), n = i.GetComponent(Oe), s = i.GetComponent(Te);
                if (!o.IsAIPlayer) {
                    const t = new Laya.Vector3();
                    Laya.Vector3.subtract(e, s.pos, t), Laya.Vector3.normalize(t, t);
                    let i = new Laya.Vector2();
                    i.x = -t.x, i.y = t.z, n.transform.localRotationEulerX = 0, n.transform.localRotationEulerY = s.rotation.y,
                        n.transform.localRotationEulerZ = 0, Laya.Quaternion.createFromYawPitchRoll(-s.rotation.y * Yt.DegToPi, 0, 0, n.rigid.colliderShape.localRotation);
                    let o = new Laya.Vector3(0, 0, 0);
                    o = e.clone(), n.transform.localPosition = new Laya.Vector3(o.x, o.y, o.z);
                }
            }
            this.onBtn_Close();
        }
        m_btn_freeVideo() {
            a.IsFreeVideo = !0;
        }
        m_btn_win() {
            Ci.isWin = !0, Ci.isEnd = !0;
            console.error("Ci.isEnd:", Ci.isEnd);
        }
        m_btn_fail() {
            Ci.isWin = !1, Cn.UIModule().ShowUI(Jt.UIName);
        }
        Om_btn_test3() {
            Ci.isRecord = !1, Ci.AIRecordPointListToString = "";
            let e = [];
            for (let t = 0; t < Ci.AIRecordPointList.length; t++) {
                let i = "";
                if (i = Ci.AIRecordPointList[t].pos.x.toFixed(1), i += "_", i += Ci.AIRecordPointList[t].pos.y.toFixed(1),
                    i += "_", i += Ci.AIRecordPointList[t].pos.z.toFixed(1), t + 1 < Ci.AIRecordPointList.length && 0 == Ci.AIRecordPointList[t].type && Ci.AIRecordPointList[t + 1].pos.x.toFixed(1) == Ci.AIRecordPointList[t].pos.x.toFixed(1) && Ci.AIRecordPointList[t + 1].pos.y.toFixed(1) == Ci.AIRecordPointList[t].pos.y.toFixed(1) && Ci.AIRecordPointList[t + 1].pos.z.toFixed(1) == Ci.AIRecordPointList[t].pos.z.toFixed(1) && (Ci.AIRecordPointList[t].type = 2),
                    0 != Ci.AIRecordPointList[t].type) if ("" != Ci.AIRecordPointList[t].OtherInfo) {
                        let o = i + "_" + Ci.AIRecordPointList[t].type + "_" + Ci.AIRecordPointList[t].OtherInfo;
                        e.push(o);
                    } else {
                        let o = i + "_" + Ci.AIRecordPointList[t].type;
                        e.push(o);
                    } else {
                    let t = i;
                    e.push(t);
                }
            }
            let t = "";
            for (let i = 0; i < e.length; i++) t += e[i], t += ",";
            Ci.AIRecordPointListToString = t, console.log(t);
        }
        Om_btn_test1() {
            window.isOnEX = !0;
        }
        Om_btn_test2() {
            window.isOnEX = !1;
        }
        Om_btn_addMaterial() { }
        Om_btn_addGear() {
            let e = [], t = Cn.DataModule().GetLocal().Hero.GetDatas();
            for (let i = 0; i < t.length; i++) {
                let o = C.Hero + "_" + t[i].ID;
                e.push(o);
            }
            Ii.ItemDataKey_GetAndShow(e, 0);
        }
        m_btn_addGem() { }
        m_btn_addCap() { }
        m_btn_addExp() { }
        Om_btn_addCoin() {
            Cn.DataModule().GetUser().AddCoin(3e3);
        }
        Om_btn_clear() {
            a.IsInWebTest ? xo.ClearSave_Web() : a.Platform != s.WECHAT || xo.ClearSave_Wx();
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(Xt.UIName);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            this.testTime = 0;
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Xt);
            return e.name = Xt.UIName, t.uiName = Xt.UIName, t.jointOrder = !1, t;
        }
    }
    Xt.UIName = "GMUI";
    class qt extends w {
        constructor() {
            super(...arguments), this.soundTime = 0, this.oneTime = 0;
        }
        Load() {
            console.error("qtttttttttttttttttttttttttttttttttt");
            null == this.view && (this.view = this.CreatFGUIViewByView(Bt.createInstance()),
                this.AllOnClick(), this.LoadImage(), _e.Instance.fySdk_up2()), this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() {
            this.view.m_btn_gm.visible = a.IsGM, a.isShowGM && (this.view.m_btn_gm.alpha = 0),
                this.SetLoadShareIcon();
        }
        SetLoadShareIcon() {
            let e = Cn.DataModule().GetUser().GetData().icon;
            "" != e && (this.view.m_load_shareIcon.url = e);
        }
        PlayLoadShareIcon() {
            this.view.m_load_shareIcon.visible = !0;
            let e = this;
            Laya.timer.once(2e3, this, function () {
                e.view.m_load_shareIcon.visible = !1;
            });
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_gm, this, this.Om_btn_gm);
        }
        Om_btn_gm() {
            Cn.UIModule().ShowUI(Xt.UIName);
        }
        UnLoad() { }
        Show() {
            super.Show(), this.Load();
        }
        Hide() { }
        SetHideInfo() { }
        onUpdate() {
            this.view && (o.startTime += o.TimeDeltaNoScale, this.oneTime += o.TimeDeltaNoScale,
                this.oneTime >= 1 && (this.oneTime = 0), jt.RankNetCD > 0 && (jt.RankNetCD -= o.TimeDeltaNoScale));
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(qt);
            return e.name = qt.UIName, t.uiName = qt.UIName, t.jointOrder = !1, t;
        }
    }
    qt.UIName = "AlwaysUI";
    class Zt extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "PauseUI");
        }
        onConstruct() {
            this.m_c_p = this.getControllerAt(0), this.m_c_type_music = this.getControllerAt(1),
                this.m_c_type_shake = this.getControllerAt(2), this.m_Bg = this.getChildAt(0), this.m_n180 = this.getChildAt(1),
                this.m_n196 = this.getChildAt(2), this.m_n197 = this.getChildAt(3), this.m_n198 = this.getChildAt(4),
                this.m_n192 = this.getChildAt(5), this.m_btn_close = this.getChildAt(6), this.m_n172 = this.getChildAt(7),
                this.m_n173 = this.getChildAt(8), this.m_btn_shake = this.getChildAt(9), this.m_btn_music = this.getChildAt(10),
                this.m_btn_zc = this.getChildAt(11), this.m_btn_gm = this.getChildAt(12), this.m_n185 = this.getChildAt(13),
                this.m_n186 = this.getChildAt(14), this.m_btn_go = this.getChildAt(15), this.m_btn_cover = this.getChildAt(16),
                this.m_n199 = this.getChildAt(17), this.m_n200 = this.getChildAt(18), this.m_n202 = this.getChildAt(19),
                this.m_n201 = this.getChildAt(20), this.m_n191 = this.getChildAt(21), this.m_t0 = this.getTransitionAt(0),
                this.m_t1 = this.getTransitionAt(1);
        }
    }
    Zt.URL = "ui://lcl1uligia2j3y3ok";
    class Qt extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "BoomUI");
        }
        onConstruct() {
            this.m_c1 = this.getControllerAt(0), this.m_n8 = this.getChildAt(0), this.m_n12 = this.getChildAt(1),
                this.m_n14 = this.getChildAt(2), this.m_red = this.getChildAt(3), this.m_n5 = this.getChildAt(4),
                this.m_btn_yes = this.getChildAt(5), this.m_n11 = this.getChildAt(6), this.m_nodeV = this.getChildAt(7),
                this.m_input = this.getChildAt(8), this.m_t0 = this.getTransitionAt(0), this.m_t1 = this.getTransitionAt(1),
                this.m_t_down = this.getTransitionAt(2), this.m_t_up = this.getTransitionAt(3);
        }
    }
    Qt.URL = "ui://lcl1uligogie3y3x5";
    class $t {
        constructor() {
            this.runlist = [], this.poollist = [], this.nowTime = 0, this.creatRate = .5;
        }
        Init(e, t = 0) {
            this.p1 = e.getChild("Point1").asLoader, this.p2 = e.getChild("Point2").asLoader,
                this.p3 = e.getChild("Point3").asLoader, this.ui = e;
            let i = this;
            Laya.timer.once(1e3 * t, this, function () {
                i.Start();
            });
        }
        Start() {
            let e = this;
            Laya.timer.frameLoop(1, this, this.Update), Laya.timer.once(0, this, function () {
                e.Shot(e.p1.x, e.p1.y, 1);
            }), Laya.timer.once(300, this, function () {
                e.Shot(e.p2.x, e.p2.y, -1);
            });
        }
        Shot(e, t, i) {
            for (let o = 0; o < 10; o++) {
                let o = this.CreatSp();
                o.addVec.y = 1500, o.addVec.x = 3500 * -i, o.vec.y = -600 - 700 * Math.random(),
                    o.vec.x = 1e3 * i + i * Math.random() * 1400, o.sp.x = e, o.sp.y = t - 50 * Math.random(),
                    o.sp.scaleX = .2 + .7 * Math.random(), o.sp.scaleY = .2 + .7 * Math.random(), o.rotateSpeed = 200 + 500 * Math.random(),
                    o.maxFallSpeed = 100 + 400 * Math.random();
            }
            Cn.AudioModule().PlayOnce(r.GetSound("Paper"));
        }
        CrearFall(e, t) {
            for (let i = 0; i < 6; i++) {
                let i = this.CreatSp();
                i.addVec.y = 1500, i.addVec.x = 0, i.vec.y = 0, i.vec.x = 200 * Math.random() - 100,
                    i.sp.x = e + 1280 * Math.random(), i.sp.y = t, i.sp.scaleX = .2 + .7 * Math.random(),
                    i.sp.scaleY = .2 + .7 * Math.random(), i.rotateSpeed = 200 + 500 * Math.random(),
                    i.maxFallSpeed = 100 + 400 * Math.random();
            }
        }
        Update() {
            let e = .001 * Laya.timer.delta;
            for (let t = this.runlist.length - 1; t >= 0; t--) {
                let i = this.runlist[t];
                i.sp.x += i.vec.x * e, i.sp.y += i.vec.y * e, Math.abs(i.vec.x) > 150 && (i.vec.x += i.addVec.x * e),
                    i.vec.y > i.maxFallSpeed && (i.vec.y = i.maxFallSpeed), i.vec.x > 0 && i.sp.x > 540 && this.DisposeSp(i),
                    i.vec.x < 0 && i.sp.x < 0 && this.DisposeSp(i), i.sp.y > 720 && this.DisposeSp(i),
                    i.vec.y += i.addVec.y * e, i.sp.rotation += i.rotateSpeed * e;
            }
            this.nowTime += e, this.nowTime > this.creatRate && (this.CrearFall(this.p3.x, this.p3.y),
                this.nowTime = 0);
        }
        CreatSp() {
            if (this.poollist.length > 0) {
                let e = this.poollist.shift();
                return e.sp.visible = !0, this.runlist.push(e), e;
            }
            {
                let e = new ei(), t = new fairygui.GLoader();
                return t.url = "ui://InGameUI/FireworksSp_" + (1 + Math.floor(7 * Math.random())),
                    t.pivotX = .5, t.pivotY = .5, t.autoSize = !0, this.ui.addChild(t), this.runlist.push(e),
                    e.sp = t, e;
            }
        }
        DisposeSp(e) {
            for (let t = 0; t < this.runlist.length; t++) this.runlist[t] == e && (this.poollist.push(this.runlist[t]),
                this.runlist[t].sp.visible = !1, this.runlist.splice(t, 1));
        }
        Dispose() {
            Laya.timer.clearAll(this);
        }
    }
    class ei {
        constructor() {
            this.vec = new Laya.Vector2(0, 0), this.addVec = new Laya.Vector2(0, 0), this.rotateSpeed = 100,
                this.maxFallSpeed = 400;
        }
    }
    class ti extends w {
        constructor() {
            super(...arguments), this.isIng = !1;
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(Qt.createInstance()),
                this.AllOnClick(), this.LoadImage(), this.isIng = !0), this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() {
            Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_DianTi;
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_yes, this, this.m_btn_yes);
        }
        m_btn_yes() {
            this.view.m_input.visible = !0, this.view.m_t0.stop();
            let e = !1, t = 80;
            a.IsGM && (t = 60), e = !xo.GetRandomValue(t);
            let i = this;
            console.error(e);
            if (e) {
                Ci.nowDianTiNode.getChildByName("btn1").active = !0, Ci.nowDianTiNode.getChildByName("btn1").getComponent(Laya.Animator).play("show"),
                    Ci.nowDianTiNode.getChildByName("btn2").active = !1, Laya.timer.once(800, this, function () {
                        i.view && (Cn.UIModule().HideUI(ti.UIName), Ci.nowDianTi.SetBoomType(!0), Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_InGame);
                    }), this.view.m_n5.alpha = 1, Cn.AudioModule().PlayOnce(r.GetSound("Heart"));
            } else {
                Ci.nowDianTiNode.getChildByName("btn1").active = !1, Ci.nowDianTiNode.getChildByName("btn2").active = !0,
                    this.firework = new $t(), this.firework.Init(this.view.m_n8, 1), this.view.m_n5.alpha = 0,
                    Cn.AudioModule().PlayOnce(r.GetSound("Warn")), Laya.timer.once(400, this, function () {
                        Cn.AudioModule().PlayOnce(r.GetSound("Warn"));
                    }), Laya.timer.once(800, this, function () {
                        if (!i.view) return;
                        Cn.AudioModule().PlayOnce(r.GetSound("Warn")), i.view.m_nodeV.visible = !1, i.view.m_t_down.play(null, 1),
                            Ci.nowDianTiNode.getChildByName("btn2").getComponent(Laya.Animator).play("RotDown");
                    }), Laya.timer.once(3e3, this, function () {
                        Ci.nowDianTi && Ci.nowDianTi.SetBoomType(!1), Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_InGame;
                    }), Laya.timer.once(3200, this, function () {
                        i.view && Cn.AudioModule().PlayOnce(r.GetSound("open"));
                    }), Laya.timer.once(1e4, this, function () {
                        i.view && i.view.m_t_up.play(null, 1), Cn.UIModule().HideUI(ti.UIName);
                    });
            }
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(ti.UIName);
        }
        UnLoad() {
            this.isIng = !1, null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            this.isIng || (super.Show(), this.Load());
            this.view.m_input.visible = false;
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow(), this.firework && (this.firework.Dispose(), this.firework = null);
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(ti);
            return e.name = ti.UIName, t.uiName = ti.UIName, t;
        }
    }
    ti.UIName = "BoomUI";
    class ii extends w {
        constructor() {
            super(...arguments), this.gmTime = 0, this.IsAudio = !0, this.IsVibrates = !0;
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(Zt.createInstance()),
                this.AllOnClick(), this.LoadImage(), o.TimeScale = 0, Laya.physicsTimer.pause()),
                this.gmTime = 0, this.SetLoadInfo();
        }
        LoadImage() { }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_btn_music, this, this.Om_btn_music),
                To.OnClick(this.view.m_btn_shake, this, this.Om_btn_shake), To.OnClick(this.view.m_btn_zc, this, this.Om_btn_zc),
                To.OnClick(this.view.m_btn_cover, this, this.m_btn_cover), To.OnClick(this.view.m_btn_go, this, this.m_btn_go);
        }
        m_btn_cover() {
            YYGGames.showInterstitial(() => {
                Cn.UIModule().HideUI(ti.UIName), Cn.UIModule().HideUI(ii.UIName), Us.StartCoverGame();
            })
        }
        m_btn_go() {
            Cn.UIModule().HideUI(ii.UIName);
        }
        m_btn_gm() {
            this.gmTime++, this.gmTime >= 10 && (a.IsGM = !0, Cn.UIModule().ShowUI(qt.UIName));
        }
        Om_btn_zc() { }
        Om_btn_music() {
            // this.IsAudio = !this.IsAudio,
            YYGGames.audio.pause = !YYGGames.audio.pause;
            Laya.LocalStorage.setItem("Going-Up-3d-Parkour-MusicState", YYGGames.audio.pause);
            Cn.AudioModule().PlayMusic(r.GetBGM("Bgm1"))
            // A.Instance.SetSound(YYGGames.audio.pause), A.Instance.SetMusic(YYGGames.audio.pause),
            this.SetBtnInfo();
        }
        Om_btn_shake() {
            this.IsVibrates = !this.IsVibrates, A.Instance.SetVibrates(this.IsVibrates), this.SetBtnInfo();
        }
        SetBtnInfo() {
            !YYGGames.audio.pause ? (this.view.m_btn_music.m_c_type.setSelectedIndex(0), this.view.m_c_type_music.setSelectedIndex(0)) : (this.view.m_btn_music.m_c_type.setSelectedIndex(1),
                this.view.m_c_type_music.setSelectedIndex(1));
            //  this.IsVibrates ? (this.view.m_c_type_shake.setSelectedIndex(0),
            //     this.view.m_btn_shake.m_c_type.setSelectedIndex(0)) : (this.view.m_c_type_shake.setSelectedIndex(1),
            //         this.view.m_btn_shake.m_c_type.setSelectedIndex(1));
        }
        SetLoadInfo() {
            this.IsAudio = "true" == localStorage.getItem("Music"), this.SetBtnInfo();
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(ii.UIName);
        }
        UnLoad() {
            null != this.view && (o.TimeScale = 1, Laya.physicsTimer.resume(), this.view.dispose(),
                this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() { }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(ii);
            return e.name = ii.UIName, t.uiName = ii.UIName, t;
        }
    }
    ii.UIName = "PauseUI";
    class oi extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "InGameItemUI");
        }
        onConstruct() {
            this.m_c_item = this.getControllerAt(0), this.m_c_type = this.getControllerAt(1),
                this.m_c1 = this.getControllerAt(2), this.m_n1 = this.getChildAt(0), this.m_n2 = this.getChildAt(1),
                this.m_n25 = this.getChildAt(2), this.m_n26 = this.getChildAt(3), this.m_n6 = this.getChildAt(4),
                this.m_n5 = this.getChildAt(5), this.m_btn_close = this.getChildAt(6), this.m_n7 = this.getChildAt(7),
                this.m_btn_video = this.getChildAt(8), this.m_btn_no = this.getChildAt(9), this.m_text_info = this.getChildAt(10),
                this.m_text_tip1 = this.getChildAt(11), this.m_n15 = this.getChildAt(12), this.m_n16 = this.getChildAt(13),
                this.m_n18 = this.getChildAt(14), this.m_btn_use = this.getChildAt(15), this.m_btn_get = this.getChildAt(16),
                this.m_n22 = this.getChildAt(17);
        }
    }
    oi.URL = "ui://lcl1uligue7p3y3pu";
    class ni extends w {
        constructor() {
            super(...arguments), this.nowChoose = "";
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(oi.createInstance()),
                this.AllOnClick(), this.LoadImage(), o.TimeScale = 0, Laya.physicsTimer.pause()),
                this.SetLoadInfo();
        }
        InitInfo(e) {
            this.nowChoose = e, this.view.m_c_type.setSelectedIndex(0), this.nowChoose == Ci.ItemID_Cannon && (this.view.m_c_item.setSelectedIndex(1),
                this.view.m_text_info.text = Cn.DataModule().GetLz().GetText("Other_Str5")), this.nowChoose == Ci.ItemID_JetPack && (this.view.m_c_item.setSelectedIndex(0),
                    this.view.m_text_info.text = Cn.DataModule().GetLz().GetText("Other_Str4")), this.nowChoose == Ci.ItemID_PauseTime && this.view.m_c_item.setSelectedIndex(2),
                this.nowChoose == Ci.ItemID_RoadRandom && this.view.m_c_item.setSelectedIndex(3),
                a.IsFreeVideo && (this.GetItem(), this.SaveItem(), this.UseItem(), Cn.UIModule().HideUI(ni.UIName));
        }
        GetItem() {
            this.nowChoose == Ci.ItemID_Cannon && Ci.itemCannonCount--, this.nowChoose == Ci.ItemID_JetPack && Ci.itemJetPackCount--,
                this.nowChoose == Ci.ItemID_PauseTime && Ci.itemPauseTimeCount--, this.nowChoose == Ci.ItemID_RoadRandom && Ci.itemPauseTimeCount--,
                this.view.m_c_type.setSelectedIndex(1);
        }
        SaveItem() {
            this.nowChoose == Ci.ItemID_Cannon && Ci.itemCannonSaveCount++, this.nowChoose == Ci.ItemID_JetPack && Ci.itemJetPackSaveCount++,
                this.nowChoose == Ci.ItemID_PauseTime && Ci.itemPauseTimeSaveCount++, this.nowChoose == Ci.ItemID_RoadRandom && Ci.itemPauseTimeSaveCount++;
        }
        UseItem() {
            Ci.UseItem(Ps.NowGameWorld.GetSingleCompoentEntity(Re), this.nowChoose);
        }
        LoadImage() { }
        SetLoadInfo() { }
        AllOnClick() {
            let e = this;
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_btn_video, this, function () {
                YYGGames.showReward(() => {
                    To.GetRewardBtnFun(function () {
                        e.GetItem(), e.SaveItem();
                    }, e.nowChoose, null, null, 0);
                })
            }), To.OnClick(this.view.m_btn_no, this, function () {
                Cn.UIModule().HideUI(ni.UIName);
            }), To.OnClick(this.view.m_btn_use, this, function () {
                e.UseItem(), Cn.UIModule().HideUI(ni.UIName);
            }), To.OnClick(this.view.m_btn_get, this, function () {
                Cn.UIModule().HideUI(ni.UIName);
            });
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(ni.UIName);
        }
        UnLoad() {
            null != this.view && (o.TimeScale = 1, Laya.physicsTimer.resume(), this.view.dispose(),
                this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(ni);
            return e.name = ni.UIName, t.uiName = ni.UIName, t;
        }
    }
    ni.UIName = "InGameItemUI";
    class si extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "InGameGuidanceUI");
        }
        onConstruct() {
            this.m_n1 = this.getChildAt(0), this.m_n3 = this.getChildAt(1), this.m_n5 = this.getChildAt(2),
                this.m_n26 = this.getChildAt(3), this.m_n16 = this.getChildAt(4), this.m_n2 = this.getChildAt(5),
                this.m_btn_close = this.getChildAt(6), this.m_n25 = this.getChildAt(7), this.m_n24 = this.getChildAt(8),
                this.m_n23 = this.getChildAt(9), this.m_btn_yes = this.getChildAt(10), this.m_btn_next = this.getChildAt(11),
                this.m_t0 = this.getTransitionAt(0);
        }
    }
    si.URL = "ui://lcl1uligu84h3y3qm";
    class ai extends w {
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(si.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() { }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_btn_next, this, this.m_btn_next),
                To.OnClick(this.view.m_btn_yes, this, this.onBtn_Close);
        }
        m_btn_next() {
            Cn.UIModule().HideUI(ai.UIName);
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(ai.UIName);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            h5splash.hideLoading();
            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(ai);
            return e.name = ai.UIName, t.uiName = ai.UIName, t;
        }
    }
    ai.UIName = "InGameGuidanceUI";
    class ri extends w {
        constructor() {
            super(...arguments), this.TimeSlowShow = !1, this.TimePropShow = !1, this.HaveTimeProp = !1,
                this.nowTouchPos = new Laya.Vector3(0, 0, 0), this.touchId = -1, this.vec = new Laya.Vector2(0, 0),
                this.btn_range = 65, this.hpMax = 0, this.hpNow = 0, this.time = 4, this.count = -1,
                this.time1 = 0;
        }
        Load() {
            if (null == this.view) {
                this.view = this.CreatFGUIViewByView(kt.createInstance());
                let e = this;
                if (this.showBoxY(), this.joy = new Et(), this.joy.Init(this.view.m_joy), this.view.m_pauseBtn.onClick(this, function () {
                    Cn.UIModule().ShowUI(ii.UIName);
                }), Ni.isNew && (Ni.isNew = !1, Cn.UIModule().ShowUI(ai.UIName)),
                    this.view.m_jumpBtn.on(Laya.Event.MOUSE_DOWN, this, function () {
                        Cn.InputModule().TriggerKeyDown(Laya.Keyboard.SPACE),
                            Cn.PlatformModule().VibrateShort();
                    }), this.view.m_jumpBtn.on(Laya.Event.MOUSE_UP, this, function () {
                        Cn.InputModule().TriggerKeyUp(Laya.Keyboard.SPACE);
                    }), this.view.m_jumpBtn.on(Laya.Event.MOUSE_OUT, this, function () {
                        Cn.InputModule().TriggerKeyUp(Laya.Keyboard.SPACE);
                    }), this.view.m_Timedown.on(Laya.Event.MOUSE_DOWN, this, function () {
                        Cn.InputModule().TriggerKeyDown(Laya.Keyboard.K), Cn.PlatformModule().VibrateShort();
                    }), this.view.m_Timedown.on(Laya.Event.MOUSE_UP, this, function () {
                        Cn.InputModule().TriggerKeyUp(Laya.Keyboard.K);
                    }), this.view.m_Timedown.on(Laya.Event.MOUSE_OUT, this, function () {
                        Cn.InputModule().TriggerKeyUp(Laya.Keyboard.K);
                    }), this.view.m_TimeNormal.on(Laya.Event.MOUSE_DOWN, this, function () {
                        Cn.InputModule().TriggerKeyDown(Laya.Keyboard.I), Cn.PlatformModule().VibrateShort();
                    }), this.view.m_TimeNormal.on(Laya.Event.MOUSE_UP, this, function () {
                        Cn.InputModule().TriggerKeyUp(Laya.Keyboard.I);
                    }), this.view.m_TimeNormal.on(Laya.Event.MOUSE_OUT, this, function () {
                        Cn.InputModule().TriggerKeyUp(Laya.Keyboard.I);
                    }), s.IS_WECHAT_PLATFORM || (e.view.m_btn_save.visible = !1), To.OnClick(this.view.m_btn_save, this, function () {
                        Ai.Instance && Ai.Instance.SaveShare();
                    }), this.view.m_TimeUp.on(Laya.Event.MOUSE_DOWN, this, function () {
                        Cn.InputModule().TriggerKeyDown(Laya.Keyboard.L), Cn.PlatformModule().VibrateShort();
                    }), this.view.m_TimeUp.on(Laya.Event.MOUSE_UP, this, function () {
                        Cn.InputModule().TriggerKeyUp(Laya.Keyboard.L);
                    }), this.view.m_TimeUp.on(Laya.Event.MOUSE_OUT, this, function () {
                        Cn.InputModule().TriggerKeyUp(Laya.Keyboard.L);
                    }), this.view.m_Input.on(Laya.Event.MOUSE_DOWN, this, function (t) {
                        -1 == this.touchId && (e.nowTouchPos.x = t.stageX, e.nowTouchPos.y = t.stageY, this.touchId = t.touchId),
                            e.vec.x = t.stageX - e.view.m_ColaItemBtn.x, e.vec.y = t.stageY - e.view.m_ColaItemBtn.y,
                            Laya.Vector2.scalarLength(e.vec) <= this.btn_range && (e.view.m_ColaItemBtn.scaleX = .9,
                                e.view.m_ColaItemBtn.scaleY = .9, e.view.m_ColaItemBtn.data = t.touchId), e.vec.x = t.stageX - e.view.m_CannonItemBtn.x,
                            e.vec.y = t.stageY - e.view.m_CannonItemBtn.y, Laya.Vector2.scalarLength(e.vec) <= this.btn_range && (e.view.m_CannonItemBtn.scaleX = .9,
                                e.view.m_CannonItemBtn.scaleY = .9, e.view.m_CannonItemBtn.data = t.touchId), e.vec.x = t.stageX - e.view.m_TimeItemBtn.x,
                            e.vec.y = t.stageY - e.view.m_TimeItemBtn.y, Laya.Vector2.scalarLength(e.vec) <= this.btn_range && (e.view.m_TimeItemBtn.scaleX = .9,
                                e.view.m_TimeItemBtn.scaleY = .9, e.view.m_TimeItemBtn.data = t.touchId), e.vec.x = t.stageX - e.view.m_TimeUp.x,
                            e.vec.y = t.stageY - e.view.m_TimeUp.y, Laya.Vector2.scalarLength(e.vec) <= this.btn_range && (e.view.m_TimeUp.scaleX = .9,
                                e.view.m_TimeUp.scaleY = .9, e.view.m_TimeUp.data = t.touchId), e.vec.x = t.stageX - e.view.m_TimeNormal.x,
                            e.vec.y = t.stageY - e.view.m_TimeNormal.y, Laya.Vector2.scalarLength(e.vec) <= this.btn_range && (e.view.m_TimeNormal.scaleX = .9,
                                e.view.m_TimeNormal.scaleY = .9, e.view.m_TimeNormal.data = t.touchId), e.vec.x = t.stageX - e.view.m_Timedown.x,
                            e.vec.y = t.stageY - e.view.m_Timedown.y, Laya.Vector2.scalarLength(e.vec) <= this.btn_range && (e.view.m_Timedown.scaleX = .9,
                                e.view.m_Timedown.scaleY = .9, e.view.m_Timedown.data = t.touchId);
                    }), this.view.m_Input.on(Laya.Event.MOUSE_MOVE, this, function (t) {
                        if (this.touchId == t.touchId) {
                            var i = t.stageX - e.nowTouchPos.x, o = t.stageY - e.nowTouchPos.y;
                            if (e.nowTouchPos.x = t.stageX, e.nowTouchPos.y = t.stageY, Ci.cameraInput) {
                                var n = Ps.NowGameWorld.GetSingleCompoent(xe);
                                n && (n.angleY -= .5 * i, n.angleX += .5 * o);
                            }
                        }
                        e.vec.x = t.stageX - e.view.m_ColaItemBtn.x, e.vec.y = t.stageY - e.view.m_ColaItemBtn.y,
                            Laya.Vector2.scalarLength(e.vec) > this.btn_range && (e.view.m_ColaItemBtn.scaleX = 1,
                                e.view.m_ColaItemBtn.scaleY = 1, e.view.m_ColaItemBtn.data = -1), e.vec.x = t.stageX - e.view.m_CannonItemBtn.x,
                            e.vec.y = t.stageY - e.view.m_CannonItemBtn.y, Laya.Vector2.scalarLength(e.vec) > this.btn_range && (e.view.m_CannonItemBtn.scaleX = 1,
                                e.view.m_CannonItemBtn.scaleY = 1, e.view.m_CannonItemBtn.data = -1), e.vec.x = t.stageX - e.view.m_TimeItemBtn.x,
                            e.vec.y = t.stageY - e.view.m_TimeItemBtn.y, Laya.Vector2.scalarLength(e.vec) > this.btn_range && (e.view.m_TimeItemBtn.scaleX = 1,
                                e.view.m_TimeItemBtn.scaleY = 1, e.view.m_TimeItemBtn.data = -1), e.vec.x = t.stageX - e.view.m_TimeUp.x,
                            e.vec.y = t.stageY - e.view.m_TimeUp.y, Laya.Vector2.scalarLength(e.vec) > this.btn_range && (e.view.m_TimeUp.scaleX = 1,
                                e.view.m_TimeUp.scaleY = 1, e.view.m_TimeUp.data = -1), e.vec.x = t.stageX - e.view.m_TimeNormal.x,
                            e.vec.y = t.stageY - e.view.m_TimeNormal.y, Laya.Vector2.scalarLength(e.vec) > this.btn_range && (e.view.m_TimeNormal.scaleX = 1,
                                e.view.m_TimeNormal.scaleY = 1, e.view.m_TimeNormal.data = -1), e.vec.x = t.stageX - e.view.m_Timedown.x,
                            e.vec.y = t.stageY - e.view.m_Timedown.y, Laya.Vector2.scalarLength(e.vec) > this.btn_range && (e.view.m_Timedown.scaleX = 1,
                                e.view.m_Timedown.scaleY = 1, e.view.m_Timedown.data = -1);
                    }), this.view.m_Input.on(Laya.Event.MOUSE_OUT, this, function (e) {
                        this.touchId = -1;
                    }), this.view.m_Input.on(Laya.Event.MOUSE_UP, this, function (t) {
                        if (e.vec.x = t.stageX - e.view.m_TimeUp.x, e.vec.y = t.stageY - e.view.m_TimeUp.y,
                            t.touchId == e.view.m_TimeUp.data) {
                            if ((i = Laya.Vector2.scalarLength(e.vec)) <= this.btn_range) {
                                if (!e.view.m_TimeUp.visible) return;
                                if (Ps.NowGameWorld.GetSingleCompoentEntity(Re).GetComponent(ke).state == ke.State_Dead) return;
                                Cn.InputModule().TriggerKeyDown(Laya.Keyboard.L), Cn.PlatformModule().VibrateShort();
                            }
                            e.view.m_TimeUp.data = -1, e.view.m_TimeUp.scaleX = 1, e.view.m_TimeUp.scaleY = 1;
                        }
                        if (e.vec.x = t.stageX - e.view.m_TimeNormal.x, e.vec.y = t.stageY - e.view.m_TimeNormal.y,
                            t.touchId == e.view.m_TimeNormal.data) {
                            if ((i = Laya.Vector2.scalarLength(e.vec)) <= this.btn_range) {
                                if (!e.view.m_TimeNormal.visible) return;
                                if (Ps.NowGameWorld.GetSingleCompoentEntity(Re).GetComponent(ke).state == ke.State_Dead) return;
                                Cn.InputModule().TriggerKeyDown(Laya.Keyboard.I), Cn.PlatformModule().VibrateShort();
                            }
                            e.view.m_TimeNormal.data = -1, e.view.m_TimeNormal.scaleX = 1, e.view.m_TimeNormal.scaleY = 1;
                        }
                        if (e.vec.x = t.stageX - e.view.m_Timedown.x, e.vec.y = t.stageY - e.view.m_Timedown.y,
                            t.touchId == e.view.m_Timedown.data) {
                            if ((i = Laya.Vector2.scalarLength(e.vec)) <= this.btn_range) {
                                if (!e.view.m_Timedown.visible) return;
                                if (Ps.NowGameWorld.GetSingleCompoentEntity(Re).GetComponent(ke).state == ke.State_Dead) return;
                                Cn.InputModule().TriggerKeyDown(Laya.Keyboard.K), Cn.PlatformModule().VibrateShort();
                            }
                            e.view.m_Timedown.data = -1, e.view.m_Timedown.scaleX = 1, e.view.m_Timedown.scaleY = 1;
                        }
                        if (e.vec.x = t.stageX - e.view.m_ColaItemBtn.x, e.vec.y = t.stageY - e.view.m_ColaItemBtn.y,
                            t.touchId == e.view.m_ColaItemBtn.data) {
                            if ((i = Laya.Vector2.scalarLength(e.vec)) <= e.btn_range) {
                                if (!e.view.m_ColaItemBtn.visible) return;
                                if (Ps.NowGameWorld.GetSingleCompoentEntity(Re).GetComponent(ke).state == ke.State_Dead) return;
                                if (Ci.itemJetPackSaveCount > 0) return void Ci.UseItem(Ps.NowGameWorld.GetSingleCompoentEntity(Re), Ci.ItemID_JetPack);
                                Cn.UIModule().ShowUI(ni.UIName), Cn.UIModule().GetUI(ni.UIName).InitInfo(Ci.ItemID_JetPack);
                            }
                            e.view.m_ColaItemBtn.data = -1, e.view.m_ColaItemBtn.scaleX = 1, e.view.m_ColaItemBtn.scaleY = 1;
                        }
                        e.vec.x = t.stageX - e.view.m_CannonItemBtn.x, e.vec.y = t.stageY - e.view.m_CannonItemBtn.y;
                        var i = Laya.Vector2.scalarLength(e.vec);
                        if (t.touchId == e.view.m_CannonItemBtn.data) {
                            if (i <= this.btn_range) {
                                if (!e.view.m_CannonItemBtn.visible) return;
                                if (Ps.NowGameWorld.GetSingleCompoentEntity(Re).GetComponent(ke).state == ke.State_Dead) return;
                                if (Ci.itemCannonSaveCount > 0) return void Ci.UseItem(Ps.NowGameWorld.GetSingleCompoentEntity(Re), Ci.ItemID_Cannon);
                                Cn.UIModule().ShowUI(ni.UIName), Cn.UIModule().GetUI(ni.UIName).InitInfo(Ci.ItemID_Cannon);
                            }
                            e.view.m_CannonItemBtn.data = -1, e.view.m_CannonItemBtn.scaleX = 1, e.view.m_CannonItemBtn.scaleY = 1;
                        }
                        if (t.touchId == e.view.m_TimeItemBtn.data) {
                            if (e.vec.x = t.stageX - e.view.m_TimeItemBtn.x, e.vec.y = t.stageY - e.view.m_TimeItemBtn.y,
                                (i = Laya.Vector2.scalarLength(e.vec)) <= this.btn_range) {
                                if (Ps.NowGameWorld.GetSingleCompoentEntity(Re).GetComponent(ke).state == ke.State_Dead) return;
                                if (!e.view.m_TimeItemBtn.visible) return;
                                if (Ci.itemPauseTimeSaveCount > 0) return void Ci.UseItem(Ps.NowGameWorld.GetSingleCompoentEntity(Re), Ci.ItemID_RoadRandom);
                                Cn.UIModule().ShowUI(ni.UIName), Cn.UIModule().GetUI(ni.UIName).InitInfo(Ci.ItemID_RoadRandom);
                            }
                            e.view.m_TimeItemBtn.data = -1, e.view.m_TimeItemBtn.scaleX = 1, e.view.m_TimeItemBtn.scaleY = 1;
                        }
                        this.touchId = -1;
                    }), this.view.m_Input.on(Laya.Event.MOUSE_OVER, this, function (e) {
                        this.touchId = -1;
                    }), 1 == Ci.nowLevel) this.view.m_Level.setSelectedIndex(0), this.SetStar(1); else {
                    this.view.m_Level.setSelectedIndex(1);
                    let e = Cn.DataModule().GetLocal().Map.GetNowStar();
                    this.SetStar(e);
                }
                if (this.view.m_ColaItemBtn.m_c1.setSelectedPage("Cola"), this.view.m_CannonItemBtn.m_c1.setSelectedPage("Cannon"),
                    this.view.m_TimeItemBtn.m_c1.setSelectedPage("RoadRandom"), this.view.m_btn_skinOn.onClick(this, function () {
                        var e = Ps.NowGameWorld.GetSingleCompoentEntity(Re);
                        let t = e.GetComponent(ke);
                        if (t.state != ke.State_IdleAndMove) return void To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str8"));
                        let i = e.GetComponent(Oe);
                        Ci.CreatHero(Ci.nowSkin, Ci.nowSkinLv, t, i.transform.localRotationEulerY, i.transform.position);
                    }), this.view.m_ColaItemBtn.onClick(this, function () {
                        Ps.NowGameWorld.GetSingleCompoentEntity(Re).GetComponent(ke).state != ke.State_Dead && (Ci.itemJetPackSaveCount > 0 ? Ci.UseItem(Ps.NowGameWorld.GetSingleCompoentEntity(Re), Ci.ItemID_JetPack) : (Cn.UIModule().ShowUI(ni.UIName),
                            Cn.UIModule().GetUI(ni.UIName).InitInfo(Ci.ItemID_JetPack)));
                    }), this.view.m_CannonItemBtn.onClick(this, function () {
                        Ps.NowGameWorld.GetSingleCompoentEntity(Re).GetComponent(ke).state != ke.State_Dead && (Ci.itemCannonSaveCount > 0 ? Ci.UseItem(Ps.NowGameWorld.GetSingleCompoentEntity(Re), Ci.ItemID_Cannon) : (Cn.UIModule().ShowUI(ni.UIName),
                            Cn.UIModule().GetUI(ni.UIName).InitInfo(Ci.ItemID_Cannon)));
                    }), this.view.m_TimeItemBtn.onClick(this, function () {
                        Ps.NowGameWorld.GetSingleCompoentEntity(Re).GetComponent(ke).state != ke.State_Dead && (Ci.itemPauseTimeSaveCount > 0 ? Ci.UseItem(Ps.NowGameWorld.GetSingleCompoentEntity(Re), Ci.ItemID_RoadRandom) : (Cn.UIModule().ShowUI(ni.UIName),
                            Cn.UIModule().GetUI(ni.UIName).InitInfo(Ci.ItemID_RoadRandom)));
                    }), this.FreshItem(), a.Platform == s.TT) try {
                        Cn.PlatformModule().recordScreenEnd(), Cn.PlatformModule().recordScreenStart();
                    } catch (e) {
                        e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                        console.log("录屏分享报错", e);
                    }
            }
            this.SetLoadInfo();
        }
        SetTimeBthChange(e) {
            "Slow" == e && (this.view.m_Timedown.m_BtnState.setSelectedIndex(1), this.view.m_TimeNormal.m_BtnState.setSelectedIndex(0),
                this.view.m_TimeUp.m_BtnState.setSelectedIndex(0)), "Normal" == e && (this.view.m_Timedown.m_BtnState.setSelectedIndex(0),
                    this.view.m_TimeNormal.m_BtnState.setSelectedIndex(1), this.view.m_TimeUp.m_BtnState.setSelectedIndex(0)),
                "Up" == e && (this.view.m_Timedown.m_BtnState.setSelectedIndex(0), this.view.m_TimeNormal.m_BtnState.setSelectedIndex(0),
                    this.view.m_TimeUp.m_BtnState.setSelectedIndex(1));
        }
        Setm_btn_skinOn() {
            let e = Ci.nowSkin;
            this.view.m_btn_skinOn.m_load_icon.url = r.GetSkinIcon(e);
        }
        SetJumpBthChange(e, t, i, o, n) {
            if (this.view.m_jumpBtn) if (0 != e && "State4" != i) if (e != t) {
                if (1 == e && 2 == t) {
                    if (-1 != o.indexOf("AirSprint")) return void this.view.m_jumpBtn.m_JumpState.setSelectedIndex(2);
                    if (-1 != o.indexOf("KeepAir")) return void (n ? this.view.m_jumpBtn.m_JumpState.setSelectedIndex(3) : this.view.m_jumpBtn.m_JumpState.setSelectedIndex(4));
                }
                if (2 != e || 3 != t || -1 == o.indexOf("AirSprint")) {
                    if (1 == e && 3 == t) {
                        if (-1 != o.indexOf("JumpTwice")) return void this.view.m_jumpBtn.m_JumpState.setSelectedIndex(1);
                        if (-1 != o.indexOf("KeepAir")) return void (n ? this.view.m_jumpBtn.m_JumpState.setSelectedIndex(3) : this.view.m_jumpBtn.m_JumpState.setSelectedIndex(4));
                        if (-1 != o.indexOf("AirSprint")) return void this.view.m_jumpBtn.m_JumpState.setSelectedIndex(2);
                    }
                    if (2 != e || 4 != t || -1 == o.indexOf("JumpTwice")) {
                        if (1 == e && 4 == t) {
                            if (-1 != o.indexOf("AirSPrint")) return void this.view.m_jumpBtn.m_JumpState.setSelectedIndex(2);
                            if (-1 != o.indexOf("KeepAir")) return void (n ? this.view.m_jumpBtn.m_JumpState.setSelectedIndex(3) : this.view.m_jumpBtn.m_JumpState.setSelectedIndex(4));
                            if (-1 != o.indexOf("AirSprint")) return void this.view.m_jumpBtn.m_JumpState.setSelectedIndex(2);
                        }
                        3 != e || 5 != t || -1 == o.indexOf("JumpTwice") ? 2 != e || 5 != t || -1 == o.indexOf("AirSprint") ? 1 != e || 5 != t || -1 == o.indexOf("KeepAir") || (n ? this.view.m_jumpBtn.m_JumpState.setSelectedIndex(3) : this.view.m_jumpBtn.m_JumpState.setSelectedIndex(4)) : this.view.m_jumpBtn.m_JumpState.setSelectedIndex(2) : this.view.m_jumpBtn.m_JumpState.setSelectedIndex(1);
                    } else this.view.m_jumpBtn.m_JumpState.setSelectedIndex(1);
                } else this.view.m_jumpBtn.m_JumpState.setSelectedIndex(2);
            } else this.view.m_jumpBtn.m_JumpState.setSelectedIndex(0); else this.view.m_jumpBtn.m_JumpState.setSelectedIndex(4);
        }
        SetLoadInfo() {
            this.count = -1, Ni.isLoad1v1 && (this.view.m_Load1v1.visible = !0, this.view.m_CountDown.m_text_ready.text = "即将开始与" + xo.TextB_StrColor(Ai.Instance.Name1v1, xo.RareColor0) + "进行1v1高度挑战赛",
                this.view.m_load_1v1icon.url = Ai.Instance.Icon1v1);
        }
        SetGo() {
            Ps.NowGameWorld.GetSingleCompoent(ke) && (Ci.cameraInput = !0, Ps.NowGameWorld.GetSingleCompoent(ke).useInput = !0,
                this.OnInGameUIEvent("Start", this.count), Ci.isGo = !0);
        }
        SetStar(e) {
            this.view.m_star.setSelectedIndex(e);
        }
        FreshItem() {
            Ci.itemCannonSaveCount > 0 || Ci.itemCannonCount > 0 ? (this.view.m_CannonItemBtn.visible = !0,
                Ci.itemCannonSaveCount > 0 ? this.view.m_CannonItemBtn.m_c_type.setSelectedIndex(1) : this.view.m_CannonItemBtn.m_c_type.setSelectedIndex(0)) : this.view.m_CannonItemBtn.visible = !1,
                Ci.itemJetPackCount > 0 || Ci.itemJetPackSaveCount > 0 ? (this.view.m_ColaItemBtn.visible = !0,
                    Ci.itemJetPackSaveCount > 0 ? this.view.m_ColaItemBtn.m_c_type.setSelectedIndex(1) : this.view.m_ColaItemBtn.m_c_type.setSelectedIndex(0)) : this.view.m_ColaItemBtn.visible = !1,
                Ci.itemPauseTimeCount > 0 || Ci.itemPauseTimeSaveCount > 0 ? (this.view.m_TimeItemBtn.visible = !0,
                    Ci.itemPauseTimeSaveCount > 0 ? this.view.m_TimeItemBtn.m_c_type.setSelectedIndex(1) : this.view.m_TimeItemBtn.m_c_type.setSelectedIndex(0)) : this.view.m_TimeItemBtn.visible = !1;
        }
        OnInGameUIEvent(e, t) {
            "Start" == e && this.view.m_state.setSelectedPage("Game"), "GameOver" == e && this.view.m_state.setSelectedPage("GameOver"),
                "CountDown" == e && (0 == t && this.view.m_CountDown.m_Start.play(), 1 == t && this.view.m_CountDown.m_CountDown1.play(),
                    2 == t && this.view.m_CountDown.m_CountDown2.play(), 3 == t && this.view.m_CountDown.m_CountDown3.play());
        }
        List_Refresh_hp() {
            let e = this.view.m_list_hp;
            e.itemRenderer = Laya.Handler.create(this, this.onRenderItem_hp, null, !1), e.numItems = this.hpMax;
        }
        onRenderItem_hp(e, t) {
            e >= this.hpNow ? t.m_hpBg.visible = !0 : t.m_hpBg.visible = !1;
        }
        setHp(e, t) {
            this.hpMax = t, this.hpNow = e, this.List_Refresh_hp();
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            this.time = 4, super.Hide(), this.UnLoad();
        }
        ShowHeight1V1() {
            if (!Ni.isLoad1v1) return;
            let e = Ci.gameHight1V1;
            e >= Ci.MapMAXHight ? (e = Ci.MapMAXHight, Ci.gameHight = Ci.MapMAXHight, this.view.m_Load1v1.y = this.view.m_n283.y - this.view.m_n280.height - this.view.m_Load1v1.height / 2) : this.view.m_Load1v1.y = this.view.m_n283.y - this.view.m_n280.height * (e / Ci.MapMAXHight) - this.view.m_Load1v1.height / 2,
                this.view.m_load_1v1M.text = Math.floor(e).toString() + "m";
        }
        ShowHeight() {
            this.view.m_n336.text = Math.floor(Ci.gameHight).toString() + "m", this.view.m_n281.fillAmount = Ci.gameHight / Ci.MapMAXHight,
                this.view.m_n339.text = Ci.MapMAXHight.toFixed(0) + "m";
            let e = r.GetSkinIcon(Ci.nowSkin);
            Ni.isLoad1v1 && "" != Cn.DataModule().GetUser().GetData().icon ? this.view.m_n279.url = Cn.DataModule().GetUser().GetData().icon : this.view.m_n279.url = e;
            let t = Ci.gameHight;
            t >= Ci.MapMAXHight ? (t = Ci.MapMAXHight, Ci.gameHight = Ci.MapMAXHight, this.view.m_n335.y = this.view.m_n283.y - this.view.m_n280.height - this.view.m_n335.height / 2) : this.view.m_n335.y = this.view.m_n283.y - this.view.m_n280.height * (t / Ci.MapMAXHight) - this.view.m_n335.height / 2,
                Ci.gameMAXHight < t && (Ci.gameMAXHight = t), Ci.gameMAXHight < Ci.Box1Height && (Ci.GetBoxNum = 0),
                Ci.gameMAXHight >= Ci.Box1Height && (Ci.GetBoxNum = 1), Ci.gameMAXHight >= Ci.Box2Height && (Ci.GetBoxNum = 2),
                Ci.gameMAXHight >= Ci.Box3Height && (Ci.GetBoxNum = 3), 0 == Ci.GetBoxNum && (this.view.m_n331.visible = !0,
                    this.view.m_n344.visible = !0, this.view.m_n349.visible = !0), 1 == Ci.GetBoxNum && (this.view.m_n331.visible = !0,
                        this.view.m_n344.visible = !0, this.view.m_n349.visible = !0, this.view.m_n332.visible = !0),
                2 == Ci.GetBoxNum && (this.view.m_n331.visible = !0, this.view.m_n344.visible = !0,
                    this.view.m_n349.visible = !0, this.view.m_n332.visible = !0, this.view.m_n340.visible = !0),
                3 == Ci.GetBoxNum && (this.view.m_n331.visible = !0, this.view.m_n344.visible = !0,
                    this.view.m_n349.visible = !0, this.view.m_n332.visible = !0, this.view.m_n340.visible = !0,
                    this.view.m_n348.visible = !0);
            let i = Cn.DataModule().GetUser().GetSaveKey("GetHeightbobx");
            i.count >= 1 && (this.view.m_n331.visible = !1), i.count >= 2 && (this.view.m_n344.visible = !1),
                i.count >= 3 && (this.view.m_n349.visible = !1), Ci.GetBoxNum -= i.count, Ci.GetBoxNum > 0 && Ci.GetBoxNum != Ci.GetBoxNumLast && (Ci.GetBoxNumLast = Ci.GetBoxNum,
                    this.upBox());
        }
        upBox() {

        }
        showBoxY() {
            this.view.m_n333.text = Ci.Box1Height + "m", this.view.m_n343.text = Ci.Box2Height + "m",
                this.view.m_n347.text = Ci.Box3Height + "m", this.view.m_n331.y = this.view.m_n283.y - this.view.m_n280.height * (Ci.Box1Height / Ci.MapMAXHight) - this.view.m_n331.height / 2,
                this.view.m_n344.y = this.view.m_n283.y - this.view.m_n280.height * (Ci.Box2Height / Ci.MapMAXHight) - this.view.m_n344.height / 2,
                this.view.m_n349.y = this.view.m_n283.y - this.view.m_n280.height * (Ci.Box3Height / Ci.MapMAXHight) - this.view.m_n349.height / 2;
        }
        onUpdate() {
            this.view && (this.ShowHeight(), this.ShowHeight1V1(), Ci.isGo ? (Ci.over || Cn.UIModule().GetNowTopUIName() != ri.UIName || (Ci.gameTime += o.TimeDelta),
                this.time1 += o.TimeDelta, this.time1 >= 1 && (this.time1 = 0, Ci.gameTimeStr = Kt.Encode_Num(Kt.Decode_Num(Ci.gameTimeStr) + 1)),
                Ci.SaveCd > 0 && (Ci.SaveCd -= o.TimeDelta)) : (this.time -= o.TimeDelta, Math.ceil(this.time) != this.count && (this.count = Math.ceil(this.time),
                    this.count < 1 ? Cn.AudioModule().PlayOnce(r.GetSound("Start")) : this.count < 4 && Cn.AudioModule().PlayOnce(r.GetSound("CountDown")),
                    this.OnInGameUIEvent("CountDown", this.count)), this.time < 0 && this.SetGo()),
                this.view.m_text_nowTime.text = xo.Time_SecondToMinute(Ci.gameTime), this.view.m_text_nowHeight.text = Math.floor(Ci.gameHight).toString() + "m",
                this.TimeSlowShow && (this.view.m_TimeSlowUnit.setSelectedIndex(0), this.TimeSlowShow = !1),
                Ci.IsHaveTimeSkill && (this.TimePropShow || (this.HaveTimeProp = !0, setTimeout(() => {
                    this.HaveTimeProp = !1;
                }, 5e3), this.TimePropShow = !0)), this.HaveTimeProp || this.TimePropShow && (this.TimePropShow = !1),
                this.FreshItem(), a.useEditorLevel && Cn.InputModule().IsKeyDown(Laya.Keyboard.P) && (a.useEditorLevelSeed = Ci.CreatSeed(),
                    Us.StartMainGameWithBigin()));
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(ri);
            return e.name = ri.UIName, t.uiName = ri.UIName, t;
        }
    }
    ri.UIName = "InGameUI";
    class li extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "GetResUI");
        }
        onConstruct() {
            this.m_qq1 = this.getControllerAt(0), this.m_en = this.getControllerAt(1), this.m_btn_closeGetRes = this.getChildAt(0),
                this.m_n32 = this.getChildAt(1), this.m_n47 = this.getChildAt(2), this.m_n48 = this.getChildAt(3),
                this.m_n49 = this.getChildAt(4), this.m_n34 = this.getChildAt(5), this.m_n33 = this.getChildAt(6),
                this.m_GetReslist2 = this.getChildAt(7), this.m_n35 = this.getChildAt(8), this.m_GetRes2 = this.getChildAt(9),
                this.m_ResShow = this.getTransitionAt(0), this.m_t1 = this.getTransitionAt(1);
        }
    }
    li.URL = "ui://lcl1uligkqg03y3s4";
    class hi extends w {
        constructor() {
            super(...arguments), this.LuckBoxurl = "";
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(li.createInstance()),
                this.LoadImage(), this.AllOnClick());
        }
        LoadImage() { }
        SetShowInfo(e, t, i) {
            this.LuckBoxurl = t, this.ResListShow = e, this.Fun = i, Laya.timer.once(1700, this, function () {
                Cn.AudioModule().PlayOnce(r.GetSound("OpenBox"));
            }), this.SetLoadInfo();
        }
        SetLoadInfo() {
            if ("" != this.LuckBoxurl) {
                this.view.m_n48.visible = !0, this.view.m_qq1.setSelectedIndex(0);
                let e = r.GetItemIcon(this.LuckBoxurl);
                this.view.m_n48.url = e, this.view.m_t1.play(), Laya.timer.once(2e3, this, function () {
                    this.view.m_qq1.setSelectedIndex(1), this.view.m_ResShow.play();
                });
            } else this.view.m_qq1.setSelectedIndex(1), this.view.m_ResShow.play();
            this.List_Refresh();
        }
        List_Refresh() {
            let e = this.view.m_GetReslist2;
            e.itemRenderer = Laya.Handler.create(this, this.onRenderItem, null, !1), e.numItems = this.ResListShow.length,
                e.on(fairygui.Events.CLICK_ITEM, this, this.On_Item);
        }
        onRenderItem(e, t) {
            let i = this.ResListShow[e];
            Ii.RefreshItem(i, t);
        }
        On_Item(e) {
            this.view.m_GetReslist2.getChildIndex(e);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_closeGetRes, this, this.onBtn_Close);
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(hi.UIName), Ci.CoinNumber = 1;
        }
        Show() {
            YYGGames.gameBox.visible = false;
            console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
            YYGGames.gameBanner.visible = false;
            console.error(" YYGGames.gameBanner.visible:" + YYGGames.gameBanner.visible);
            super.Show(), this.Load();
        }
        Hide() {
            if (window["CoverUI"] == true) {
                if (window["SkinUIShow"] == true || window["LuckBoxUIShow"] == true || window["SignUIShow"] == true) {
                    YYGGames.gameBox.visible = false;
                    console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
                } else {
                    YYGGames.gameBox.visible = true;
                    console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
                }
            }
            Laya.timer.clearAll(this), this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow(), null != this.Fun && (this.Fun.call(this), this.Fun = null);
        }
        showX(e) {
            this.Fun = e;
        }
        onUpdate() { }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(hi);
            return e.name = hi.UIName, t.uiName = hi.UIName, t;
        }
    }
    hi.UIName = "GetResUI";
    class di extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "SkinTryUI");
        }
        onConstruct() {
            this.m_c1 = this.getControllerAt(0), this.m_Bg = this.getChildAt(0), this.m_n1 = this.getChildAt(1),
                this.m_n7 = this.getChildAt(2), this.m_n9 = this.getChildAt(3), this.m_btn_close = this.getChildAt(4),
                this.m_n6 = this.getChildAt(5), this.m_n73 = this.getChildAt(6), this.m_n25 = this.getChildAt(7),
                this.m_n28 = this.getChildAt(8), this.m_n29 = this.getChildAt(9), this.m_text_name = this.getChildAt(10),
                this.m_text_SkinInfo = this.getChildAt(11), this.m_n62 = this.getChildAt(12), this.m_btn_try = this.getChildAt(13),
                this.m_n70 = this.getChildAt(14), this.m_n75 = this.getChildAt(15), this.m_n74 = this.getChildAt(16),
                this.m_n76 = this.getChildAt(17), this.m_n77 = this.getChildAt(18);
        }
    }
    di.URL = "ui://lcl1ulignqrj3y3tj";
    class mi extends w {
        constructor() {
            super(...arguments), this.skinId = "", this.call = null;
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(di.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() {
            let e = Cn.DataModule().GetLocal().Hero.Get(this.skinId);
            this.view.m_text_name.text = Cn.DataModule().GetLz().GetText(this.skinId + "_Name"),
                this.view.m_text_SkinInfo.text = Cn.DataModule().GetLz().GetText(this.skinId + "_Info"),
                this.view.m_n62.text = Cn.DataModule().GetLz().GetText("Other_Str3") + ": " + xo.Rare_GetName(e.Rare),
                this.view.m_n62.color = xo.Rare_GetColor(e.Rare), this.Create3DSkinShowBg(), this.Create3DSkinShow();
        }
        SetShowInfo(e, t) {
            this.call = t, this.skinId = e, this.Show();
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_btn_try, this, this.m_btn_try);
        }
        m_btn_try() {
            let e = this;
            YYGGames.showReward(() => {
                To.GetRewardBtnFun(function () {
                    Ci.TrySkin = e.skinId, Cn.UIModule().HideUI(mi.UIName), Ii.ItemDataKey_GetAndShow([C.SkinDebris + "_" + e.skinId + "_1"], 2);
                }, u.TrySkin);
            })
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(mi.UIName);
        }
        Create3DSkinShow() {
            null != this.Skin3Did && Ps.NowGameWorld.GetEntityByID(this.Skin3Did).Destory();
            var e = Rt.CreatPrefabEntityUsePos(yi.HeroPrefabName(this.skinId), new Laya.Vector3(0, 4.35, 0));
            let t = yi.TrySkinData(this.skinId);
            var i = new St();
            i.skinID = t.id, i.skinLv = yi.GetSkinLv(t.level), e.AddComponentAdv(St, i);
            var o = e.GetComponent(He);
            o.updateTransfrom = !0, o.updateScale = !0, o.updateRotation = !0;
            var n = e.GetComponent(Oe);
            n.rigid.gravity = new Laya.Vector3(0, 0, 0), n.rigid.enabled = !1, e.GetComponent(Te).rotation.y = 180,
                e.GetComponent(Te).rotation.x = 0, e.GetComponent(Te).scale.x = 4, e.GetComponent(Te).scale.y = 4,
                e.GetComponent(Te).scale.z = 4, this.Skin3Did = e.id;
            let s = ["Idle2"];
            var a = e.GetComponent($e);
            let r = s[xo.GetF1_F2RandomValue(0, s.length - 1)];
            "Idle2" == r ? a.SetAnimation(1, r, .1, 1, "Idle") : a.SetAnimation(1, r, .1, 1);
        }
        Create3DSkinShowBg() {
            null != this.Skin3DBgid && Ps.NowGameWorld.GetEntityByID(this.Skin3DBgid).Destory();
            var e = Rt.CreatPrefabEntityUsePos(Ae.HeroSkinBG, new Laya.Vector3(0, -10, 35));
            e.GetComponent(Te).rotation.x = 20, e.GetComponent(Te).scale.x = 5, e.GetComponent(Te).scale.y = 5,
                e.GetComponent(Te).scale.z = 5, this.Skin3DBgid = e.id;
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow(), null != this.Skin3Did && (Ps.NowGameWorld.GetEntityByID(this.Skin3Did).Destory(),
                this.Skin3Did = void 0), null != this.Skin3DBgid && (Ps.NowGameWorld.GetEntityByID(this.Skin3DBgid).Destory(),
                    this.Skin3DBgid = void 0), null != this.call && this.call.call(this);
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(mi);
            return e.name = mi.UIName, t.uiName = mi.UIName, t;
        }
    }
    mi.UIName = "SkinTryUI";
    class ci extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "LoadInfoUI");
        }
        onConstruct() {
            this.m_c1 = this.getControllerAt(0), this.m_btn_closeBG = this.getChildAt(0), this.m_n2 = this.getChildAt(1),
                this.m_n25 = this.getChildAt(2), this.m_n4 = this.getChildAt(3), this.m_btn_close = this.getChildAt(4),
                this.m_n26 = this.getChildAt(5), this.m_n6 = this.getChildAt(6), this.m_n21 = this.getChildAt(7),
                this.m_n23 = this.getChildAt(8), this.m_n24 = this.getChildAt(9), this.m_n5 = this.getChildAt(10),
                this.m_n18 = this.getChildAt(11), this.m_n19 = this.getChildAt(12), this.m_n20 = this.getChildAt(13),
                this.m_t0 = this.getTransitionAt(0);
        }
    }
    ci.URL = "ui://lcl1uligvdlp3y3vt";
    class ui extends w {
        constructor() {
            super(...arguments), this.LoadInfo = !1;
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(ci.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.AutoCloseTime = 5.6;
        }
        LoadImage() { }
        SetLoadInfo(e) {
            this.List_Refresh(), this.LoadInfo = e, this.view.m_c1.setSelectedIndex(1), this.LoadInfo ? this.view.m_n6.text = "读档成功" : (this.view.m_n6.text = "读档失败，该存档已失效",
                this.view.m_n24.visible = !1);
        }
        List_Refresh() { }
        onRenderItem(e, t) { }
        On_Item(e) { }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_btn_closeBG, this, this.onBtn_Close),
                To.OnClick(this.view.m_n21, this, this.onBtn_Close);
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(ui.UIName);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load(), o.TimeScale = 0, Laya.physicsTimer.pause(), xo.PrioritySetShow();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            o.TimeScale = 1, Laya.physicsTimer.resume();
        }
        CreateLuckBoxShow() { }
        onUpdate() {
            this.view && (this.AutoCloseTime -= .016, this.view.m_n21.m_text_time.text = "(" + this.AutoCloseTime.toFixed(0) + ")",
                this.AutoCloseTime <= .6 && Cn.UIModule().HideUI(ui.UIName));
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(ui);
            return e.name = ui.UIName, t.uiName = ui.UIName, t;
        }
    }
    ui.UIName = "LoadInfoUI";
    class pi extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "ShowHeightBoxUI");
        }
        onConstruct() {
            this.m_qq1 = this.getControllerAt(0), this.m_c1 = this.getControllerAt(1), this.m_n55 = this.getChildAt(0),
                this.m_n32 = this.getChildAt(1), this.m_n48 = this.getChildAt(2), this.m_n56 = this.getChildAt(3),
                this.m_n34 = this.getChildAt(4), this.m_n33 = this.getChildAt(5), this.m_GetReslist2 = this.getChildAt(6),
                this.m_GetRes2 = this.getChildAt(7), this.m_n49 = this.getChildAt(8), this.m_n35 = this.getChildAt(9),
                this.m_n50 = this.getChildAt(10), this.m_n51 = this.getChildAt(11), this.m_n52 = this.getChildAt(12),
                this.m_n53 = this.getChildAt(13), this.m_n54 = this.getChildAt(14), this.m_ResShow = this.getTransitionAt(0),
                this.m_t1 = this.getTransitionAt(1), this.m_t2 = this.getTransitionAt(2);
        }
    }
    pi.URL = "ui://lcl1uligvdlp3y3vu";
    class gi extends w {
        constructor() {
            super(...arguments), this.LuckBoxurl = "";
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(pi.createInstance()),
                this.LoadImage(), this.AllOnClick());
        }
        LoadImage() { }
        SetShowInfo(e, t) {
            this.ResListShow = e, this.Fun = t, Cn.AudioModule().PlayOnce(r.GetSound("OpenBox")),
                this.SetLoadInfo();
            for (let e = 0; e < this.ResListShow.length; e++) if (this.ResListShow[e].type == C.SkinDebris) {
                let t = r.GetSkinIcon(this.ResListShow[e].id);
                this.view.m_n51.url = t, this.SkinDebris = this.ResListShow[e];
                let i = Cn.DataModule().GetLocal().Hero.Get(this.SkinDebris.id).NeedSkinDebris - this.SkinDebris.count;
                this.view.m_n53.text = "X" + i;
            }
        }
        SetLoadInfo() {
            this.view.m_t1.play(), Laya.timer.once(2e3, this, function () {
                this.view.m_qq1.setSelectedIndex(1), this.view.m_ResShow.play();
            }), this.List_Refresh();
        }
        List_Refresh() {
            let e = this.view.m_GetReslist2;
            e.itemRenderer = Laya.Handler.create(this, this.onRenderItem, null, !1), e.numItems = this.ResListShow.length,
                e.on(fairygui.Events.CLICK_ITEM, this, this.On_Item);
        }
        onRenderItem(e, t) {
            let i = this.ResListShow[e];
            Ii.RefreshItem(i, t);
        }
        On_Item(e) {
            this.view.m_GetReslist2.getChildIndex(e);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        AllOnClick() {
            To.OnClick(this.view.m_n49, this, () => {
                YYGGames.showInterstitial(() => {
                    this.onBtn_Close();
                })
            }), To.OnClick(this.view.m_n50, this, this.GetMoreSkin);
        }
        GetMoreSkin() {
            let e = this;
            YYGGames.showReward(() => {
                To.GetRewardBtnFun(function () {
                    e.GetSkin();
                }, u.GetHeightBox, null, null, 0);
            })
        }
        GetSkin() {
            if (this.SkinDebris) {
                let e = Cn.DataModule().GetLocal().Hero.Get(this.SkinDebris.id).NeedSkinDebris - this.SkinDebris.count, t = "SkinDebris_" + this.SkinDebris.id + "_" + e, i = [];
                i.push(t), Ii.ItemDataKey_GetAndShow(i, 2);
            }
            this.onBtn_Close();
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(gi.UIName);
            //  Ci.CoinNumber = 1, Ci.GetBoxNum > 0 && Cn.UIModule().ShowUI(Wt.UIName);
        }
        Show() {
            YYGGames.gameBanner.visible = false;
            console.error(" YYGGames.gameBanner.visible:" + YYGGames.gameBanner.visible);
            super.Show(), this.Load();
        }
        Hide() {
            YYGGames.gameBanner.visible = true;
            console.error(" YYGGames.gameBanner.visible:" + YYGGames.gameBanner.visible);
            Laya.timer.clearAll(this), this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow(), null != this.Fun && (this.Fun.call(this), this.Fun = null);
        }
        showX(e) {
            this.Fun = e;
        }
        onUpdate() { }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(gi);
            return e.name = gi.UIName, t.uiName = gi.UIName, t;
        }
    }
    gi.UIName = "ShowHeightBoxUI";
    class Ii {
        static ItemData_GetAndShow(e, t = 3, i = "", o = null, n = !1) {
            0 != t && 1 != t || Ii.ShowGetReward(e, i, 0, o, n), 0 != t && 2 != t || Cn.DataModule().GetUser().GetItem(e, "");
        }
        static ItemDataKey_GetAndShow(e, t = 3, i = "", o = null, n = !1) {
            let s = yi.GetUserItemDataList(e);
            return Ii.ItemData_GetAndShow(s, t, i, o, n), s;
        }
        static RefreshItem(e, t) {
            if (e.type == C.Coin) {
                t.m_n0.m_c_ShowType.setSelectedIndex(0), t.m_n0.m_text_name.text = Cn.DataModule().GetLz().GetText("Text_Coin");
                let i = e.count;
                t.m_n0.m_text_number.text = "x" + i.toString();
            }
            if (e.type == C.SkinDebris) {
                let i = Cn.DataModule().GetLz().GetText(e.id + "_Name") + "  " + Cn.DataModule().GetLz().GetText("Text_Debris"), o = Cn.DataModule().GetLocal().Hero.Get(e.id);
                t.m_n0.m_c_ShowType.setSelectedIndex(1), t.m_n0.m_text_name.text = xo.Text_AutoLength(i, 15),
                    t.m_n0.m_text_number.text = "x" + e.count.toString();
                let n = r.GetSkinIcon(e.id);
                t.m_n0.m_load_icon.url = n, t.m_n0.m_text_name.color = xo.Rare_GetColor(o.Rare);
            }
            if (e.type == C.Hero) {
                let i = Cn.DataModule().GetLocal().Hero.Get(e.id), o = Cn.DataModule().GetLz().GetText(e.id + "_Name");
                t.m_n0.m_c_ShowType.setSelectedIndex(0), t.m_n0.m_text_name.text = xo.Text_AutoLength(o, 15),
                    t.m_n0.m_text_number.text = "";
                let n = r.GetSkinIcon(e.id);
                t.m_n0.m_load_icon.url = n, t.m_n0.m_text_name.color = xo.Rare_GetColor(i.Rare);
            }
        }
        static ShowAward(e, t) {
            if (e.type == C.Coin) {
                t.m_n0.m_c_ShowType.setSelectedIndex(0), t.m_n0.m_text_name.text = Cn.DataModule().GetLz().GetText("Text_Coin");
                let i = e.count;
                t.m_n0.m_text_number.text = "x" + i.toString();
            }
            if (e.type == C.SkinDebris) {
                let i = Cn.DataModule().GetLocal().Hero.Get(e.id), o = Cn.DataModule().GetLz().GetText(e.id + "_Name") + "  " + Cn.DataModule().GetLz().GetText("Text_Debris");
                t.m_n0.m_c_ShowType.setSelectedIndex(1), t.m_n0.m_text_name.text = o, t.m_n0.m_text_number.text = "x" + e.count.toString();
                let n = r.GetSkinIcon(e.id);
                t.m_n0.m_load_icon.url = n, t.m_n0.m_text_name.color = xo.Rare_GetColor(i.Rare);
            }
            if (e.type == C.Hero) {
                let i = Cn.DataModule().GetLocal().Hero.Get(e.id), o = Cn.DataModule().GetLz().GetText(e.id + "_Name");
                t.m_n0.m_c_ShowType.setSelectedIndex(0), t.m_n0.m_text_name.text = o, t.m_n0.m_text_number.text = "";
                let n = r.GetSkinIcon(e.id);
                t.m_n0.m_load_icon.url = n, t.m_n0.m_text_name.color = xo.Rare_GetColor(i.Rare);
            }
        }
        static ShowGetReward(e, t = "", i = 0, o = null, n = !1) {
            Ii.ShowGetRes(e, t, o);
        }
        static ShowGetRes(e, t = "", i = null, o = 0, n = !1) {
            if (!e) return;
            Cn.UIModule().ShowUI(hi.UIName), Cn.UIModule().GetUI(hi.UIName).SetShowInfo(e, t, i);
        }
        static ShowGetHeightBox(e, t = null, i = 0, o = !1) {
            if (!e) return;
            Cn.UIModule().ShowUI(gi.UIName), Cn.UIModule().GetUI(gi.UIName).SetShowInfo(e, t);
        }
        static ShowInGamePropList(e) {
            Cn.UIModule().HideUI(Mt.UIName), Cn.UIModule().ShowUI(Mt.UIName), Cn.UIModule().GetUI(Mt.UIName).SetShowInfo(e);
        }
        static ShoLoadInfo(e) {
            Cn.UIModule().ShowUI(ui.UIName), Cn.UIModule().GetUI(ui.UIName).SetLoadInfo(e);
        }
        static UpdateTimeBth(e) {
            Cn.UIModule().GetUI(ri.UIName).SetTimeBthChange(e);
        }
        static UpdateJumpBth(e, t, i, o, n, s) {
            if (!s) {
                Cn.UIModule().GetUI(ri.UIName).SetJumpBthChange(e, t, i, o, n);
            }
        }
        static SetHp(e, t) {
            Cn.UIModule().GetUI(ri.UIName).setHp(e, t);
        }
        static ShowUI_TrySkin(e, t) {
            Cn.UIModule().GetUI(mi.UIName).SetShowInfo(e, t);
        }
        static GetUI_AlwaryUI() {
            return Cn.UIModule().GetUI(qt.UIName);
        }
    }
    class Ci {
        static IsPvpMode() {
            return !0;
        }
        static UseItem(e, t) {
            t == Ci.ItemID_RoadRandom && this.ItemRoadRandom(e), t == Ci.ItemID_Cannon && this.ItemCannon(e),
                t == Ci.ItemID_JetPack && this.ItemJetPack(e), t == Ci.ItemID_PauseTime && this.ItemPauseTime(e),
                t == Ci.ItemID_SpeedSkill && this.ItemSpeedSkill(e), t == Ci.ItemID_SizeSkill && this.ItemSizeSkill(e),
                t == Ci.ItemID_TimeSkill && this.ItemTimeSkill(e), t == Ci.ItemID_JumpHeightSkill && this.ItemJumpHeightSkill(e),
                t == Ci.ItemID_JumpTwiceSkill && this.ItemJumpTwiceSkill(e), t == Ci.ItemID_KeepAirSkill && this.ItemKeepAirSkill(e),
                t == Ci.ItemID_TimeSlow && this.ItemTimeSlow(e), t == Ci.ItemID_AirSprint && this.ItemAirSprint(e),
                t == Ci.ItemID_IceFloor && this.ItemIceFloor(e), t == Ci.ItemID_Heart && this.ItemHeart(e);
        }
        static ItemCannon(e) {
            var t = Ps.NowGameWorld.GetEntitys([De.id]);
            for (let i = 0; i < t.length; i++) {
                let o = t[i].GetComponent(De);
                if (o.targetId == e.id && 0 == o.step) return;
            }
            this.itemCannonSaveCount--, Cn.AudioModule().PlayOnce(r.GetSound("UseItem"));
            var i = Rt.CreatPrefabEntityUsePos(Ae.Cannon, e.GetComponent(Te).pos), o = new De();
            o.targetId = e.id, i.AddComponentAdv(De, o), this.IsHaveOtherSkill = !0;
        }
        static ItemJetPack(e) {
            this.itemJetPackSaveCount--, Cn.AudioModule().PlayOnce(r.GetSound("UseItem")), e.AddComponent(be),
                this.IsHaveOtherSkill = !0;
        }
        static ItemRoadRandom(e) {
            this.itemPauseTimeSaveCount--, Ci.road_random = !0, e.RemoveComponent(ct), Cn.AudioModule().PlayOnce(r.GetSound("UseItem")),
                e.AddComponent(lt);
        }
        static ItemPauseTime(e) {
            this.itemPauseTimeSaveCount--, Cn.AudioModule().PlayOnce(r.GetSound("UseItem")),
                this.pauseKeepTime = 10;
        }
        static ItemSpeedSkill(e) {
            e.AddComponent(Me);
        }
        static ItemSizeSkill(e) {
            e.AddComponent(Ne);
        }
        static ItemTimeSkill(e) {
            this.IsHaveTimeSkill = !0;
        }
        static ItemJumpHeightSkill(e) {
            e.AddComponent(ut);
        }
        static ItemJumpTwiceSkill(e) {
            e.AddComponent(pt);
        }
        static ItemKeepAirSkill(e) {
            e.AddComponent(gt);
        }
        static ItemTimeSlow(e) {
            e.AddComponent(xt), this.KeepTimeSlow = 10;
        }
        static ItemAirSprint(e) {
            e.AddComponent(Qe);
        }
        static ItemIceFloor(e) {
            Ci.GetHeroPos = !0, e.RemoveComponent(ct), setTimeout(() => {
                e.AddComponent(ct);
            }, 100);
        }
        static ItemHeart(e) {
            Ci.IsHaveHeart = !0, e.AddComponent(mt);
        }
        static CleatAllItem(e) {
            e.HasComponent(be.id) && e.RemoveComponent(be);
            var t = Ps.NowGameWorld.GetSingleCompoentEntity(De);
            null != t && t.Destory();
        }
        static Revive(e, t = 1, i = !0, o = null) {
            var n = e.GetComponent(ke), s = e.GetComponent(Oe);
            2 == t && (n.state = ke.State_IdleAndMove), i && (n.HpNow = n.HpMax), Ii.SetHp(n.HpNow, n.HpMax),
                s.transform.localRotationEulerX = 0, s.transform.localRotationEulerY = 0, s.transform.localRotationEulerZ = 0,
                Laya.Quaternion.createFromYawPitchRoll(0, 0, 0, s.rigid.colliderShape.localRotation),
                s.transform.position = o ? new Laya.Vector3(o.x, o.y, o.z) : new Laya.Vector3(n.skinPos.x, n.skinPos.y, n.skinPos.z),
                s.rigid.linearVelocity = new Laya.Vector3(0, 0, 0), s.rigid.friction = 50, a.useEditorLevel && (Ci.gameTime = Ci.LastLevelGameTime);
        }
        static CreatSeed() {
            return i.Warn("生成随机关卡种子:"), "";
        }
        static GetNowLevel(e) {
            let t = Ps.NowGameWorld.GetEntitys([It.id]);
            for (let i = 0; i < t.length; i++) {
                let o = t[i].GetComponent(It);
                if (o.startZ <= e && e < o.endZ) return o;
            }
            return null;
        }
        static getRandomNumber(e, t, i) {
            e = Math.ceil(e), t = Math.floor(t);
            const o = Math.random() * (t - e + (i ? 1 : 0)) + e;
            return Math.floor(o);
        }
        static CreatHero(e, t, i, o, n) {

            let s = e, a = new Laya.Vector3(n.x, n.y, n.z);
            var r = Rt.CreatPrefabEntityUsePos(yi.HeroPrefabName(s), a);
            let l = r.GetComponent(ke);
            i.useInput = !1, l.HpMax = i.HpMax, l.HpNow = i.HpNow, l.useInput = !0, l.TimeSaling = i.TimeSaling,
                l.viewYangle = i.viewYangle, l.viewXangle = i.viewXangle, l.heroUId = r.id, l.state = ke.State_Skin;
            var h = new St();
            h.skinID = s, h.skinLv = t, yi.HeroIsLoopClip(s) && (l.idleIsLoop = !1), r.AddComponentAdv(St, h),
                r.AddComponent(Re), Ps.NowGameWorld.GetSingleCompoent(xe).followTargetId = r.id;
            var d = r.GetComponent(Oe);
            d.rigid.enabled = !0, d.rigid.friction = 5, d.rigid.linearVelocity = new Laya.Vector3(0, 0, 0),
                d.transform.position = a, d.transform.localRotationEulerY = l.viewYangle,
                Laya.Quaternion.createFromYawPitchRoll(-l.viewYangle * Yt.DegToPi, 0, 0, d.rigid.colliderShape.localRotation);
            Rt.CreatPrefabEntityUsePos(Ae.item_effSkin, d.transform.position);
            var m = Ps.NowGameWorld.GetEntityByID(i.heroUId);
            null != m && m.Destory();
        }
    }
    Ci.isOneLoad = !0, Ci.isShowInGameDeadItemUI = !1, Ci.ItemID_Cannon = "Cannon",
        Ci.ItemID_JetPack = "JetPack", Ci.ItemID_PauseTime = "PauseTime", Ci.ItemID_SpeedSkill = "Speed",
        Ci.ItemID_TimeSkill = "Time", Ci.ItemID_SizeSkill = "Size", Ci.ItemID_JumpHeightSkill = "JumpHeight",
        Ci.ItemID_JumpTwiceSkill = "JumpTwice", Ci.ItemID_KeepAirSkill = "KeepAir", Ci.ItemID_TimeSlow = "TimeSlow",
        Ci.ItemID_AirSprint = "AirSprint", Ci.ItemID_Ghost = "Ghost", Ci.ItemID_Heart = "Heart",
        Ci.ItemID_IceFloor = "IceFloor", Ci.ItemID_RandomBuff = "RandomBuff", Ci.ItemID_Shield = "Shield",
        Ci.saveIndex = -1, Ci.nowDianTi = null, Ci.nowDianTiNode = null, Ci.NotShowPropSkill = ["Cannon", "JetPack", "PauseTime", "Time"],
        Ci.mapscaleyByz = .8, Ci.isGo = !1, Ci.gameTime = 0, Ci.over = !1, Ci.gameTimeStr = "",
        Ci.GameStar = !1, Ci.reviveTime = 0, Ci.gameHight = 0, Ci.gameHight1V1 = 0, Ci.gameMAXHight = 0,
        Ci.MapMAXHight = 709, Ci.GetBoxNum = 0, Ci.GetBoxNumLast = 0, Ci.Box1Height = 100,
        Ci.Box2Height = 340, Ci.Box3Height = 709, Ci.IsNewHeightRecord = !1, Ci.HeightRecord = 0,
        Ci.RankMin = -1, Ci.targetTime = 5, Ci.LastLevelGameTime = 0, Ci.nowLevel = 1, Ci.test90 = !1,
        Ci.ReviveCount = 0, Ci.pauseKeepTime = 0, Ci.TrySkin = "", Ci.GetRewardList = [],
        Ci.DeductTimeValue = 10, Ci.IsHaveTimeSkill = !1, Ci.IsHaveOtherSkill = !1, Ci.jumpSpeed = 12,
        Ci.TanHuangForKeepAir = 0, Ci.TimeSlowValue = 2, Ci.IsTimeSlow = !1, Ci.KeepTimeSlow = 0,
        Ci.levelmovespeed = .5, Ci.IsHaveHeart = !1, Ci.Useheart = !1, Ci.GetHeroPos = !0,
        Ci.withoutIceFloorLevel = ["Levels_Level2", "Levels_Level4", "Levels_Level8", "Levels_Level9", "Levels_Level12", "Levels_Level14", "Levels_Level15", "Levels_Level17", "Levels_Level18", "Levels_Level20", "Levels_Level22", "Levels_Level2", "Levels_Level23", "Levels_Level24"],
        Ci.withoutTimeSlowLevel = ["Levels_Level11", "Levels_Level12", "Levels_Level16", "Levels_Level24", "Levels_Level25"],
        Ci.KeepAirLevel = 0, Ci.FinishSave = !1, Ci.SaveInfo = !1, Ci.HeroSavePos = new Laya.Vector3(0, 0, 0),
        Ci.HeroDefSavePosForLevel2 = new Laya.Vector3(-33.8, 315, -100.4), Ci.AiSavePosList = [],
        Ci.AiReadPointNum = [], Ci.AiSaveRandomWay = [], Ci.FinishSavePlayerNum = 0, Ci.IsLoading = !1,
        Ci.HeroLoadPos = new Laya.Vector3(0, 0, 0), Ci.AiLoadPosList = [], Ci.AiLoadPointList = [],
        Ci.NewLevelPos = new Laya.Vector3(0, 0, 0), Ci.IsNewLevel = !1, Ci.NeedcleanPoint = !1,
        Ci.IsEndAIPoint = !1, Ci.AIMoveWay = [], Ci.AIStopTime = 1, Ci.pathList = [], Ci.AllpathL = [],
        Ci.NewpathL = [], Ci.CommonpathList = [], Ci.JumppathList = [], Ci.WaitpathList = [],
        Ci.FloorpathList = [], Ci.FloorpathList2 = [], Ci.FloorpathList3 = [], Ci.LeavepathList = [],
        Ci.WaitPointValue = 6.1, Ci.FloorPointValue = 5.5, Ci.FloorPointValue2 = 9.5, Ci.FloorPointValue3 = 9.5,
        Ci.LeavePointValue = 10, Ci.IsRecordIng = !1, Ci.isRecord = !1, Ci.RecordTime = .3,
        Ci.AIRecordPointList = [], Ci.AIMovePointStar = [], Ci.AIMovePointEnd = [], Ci.Getrank = !1,
        Ci.rankList = [], Ci.SkinUIShow = !1, Ci.CoinNumber = 1, Ci.SkinDebrisNumber = 0,
        Ci.ShowResPropList = ["Coin"], Ci.ShowResPropNameList = ["萝卜"], Ci.SkinDebrisGameMax = 0,
        Ci.IsOnSoundBlock = !1, Ci.isEnd = !1, Ci.isWin = !1, Ci.RandomProp = .2, Ci.NeedProp = 0,
        Ci.isNeedReivie = !1, Ci.reivieTime = 0, Ci.LevelList = [], Ci.ItemID_RoadRandom = "ItemID_RoadRandom",
        Ci.timerIds = [], Ci.A_roadTime = 0, Ci.itemCannonCount = 0, Ci.itemJetPackCount = 0,
        Ci.itemPauseTimeCount = 0, Ci.itemCannonSaveCount = 0, Ci.itemJetPackSaveCount = 0,
        Ci.itemPauseTimeSaveCount = 0, Ci.nowSeedTime = 0, Ci.nowSkin = "", Ci.nowSkinLv = 1,
        Ci.road_random = !1, Ci.cameraInput = !1, Ci.IsHaveJetpack = !1, Ci.SaveCd = 0,
        Ci.NowSaveIndex = -1, Ci.ComNameTypeIndex = 0;
    class yi {
        static GetUserItemDataList(e, t = !1) {
            let i = [];
            for (let o = 0; o < e.length; o++) {
                if ("" == e[o]) continue;
                let n = e[o], s = Cn.DataModule().GetLocal().Lottery.GetReward(n);
                if (t && s.length > 1) {
                    let e = this.GetUserItemDataList(s);
                    for (let t = 0; t < e.length; t++) i.push(e[t]);
                } else i.push(yi.GetUserItemData(e[o]));
            }
            return i;
        }
        static shareforSave() {
            var e = Ps.NowGameWorld.GetEntitys([ke.id]);
            Ci.AiSavePosList = [], Ci.AiSaveRandomWay = [], Ci.IsLoading = !1;
            for (let s = 0; s < e.length; s++) {
                var t = e[s], i = t.GetComponent(ke), o = t.GetComponent(Oe);
                if (i.IsAIPlayer || i.IsSavePos || (i.IsSavePos = !0, o.transform.localPosition.y > Ci.HeroDefSavePosForLevel2.y ? (Ci.HeroSavePos.x = Ci.HeroDefSavePosForLevel2.x,
                    Ci.HeroSavePos.y = Ci.HeroDefSavePosForLevel2.y, Ci.HeroSavePos.z = Ci.HeroDefSavePosForLevel2.z) : (Ci.HeroSavePos.x = o.transform.localPosition.x,
                        Ci.HeroSavePos.y = o.transform.localPosition.y, Ci.HeroSavePos.z = o.transform.localPosition.z),
                    Ci.FinishSavePlayerNum++), i.IsAIPlayer && !i.IsSavePos) {
                    var n = t.GetComponent(qe);
                    i.IsSavePos = !0;
                    let e = new Laya.Vector3(0, 0, 0);
                    o.transform.localPosition && (e.x = o.transform.localPosition.x, e.y = o.transform.localPosition.y,
                        e.z = o.transform.localPosition.z), Ci.AiSavePosList.push(e), Ci.AiReadPointNum.push(n.AiReadPointNumber),
                        Ci.AiSaveRandomWay.push(n.RandomAllWayNumber), Ci.FinishSavePlayerNum++;
                }
            }
            return {
                Heropos: Ci.HeroSavePos,
                AIpos: Ci.AiSavePosList,
                AiReadPointNumList: Ci.AiReadPointNum,
                AiRandomWay: Ci.AiSaveRandomWay
            };
        }
        static LoadGamePos(e) {
            console.log("开始读取存储", e), Ci.IsLoading = !0, Ci.HeroLoadPos.x = e.Heropos.x, Ci.HeroLoadPos.y = e.Heropos.y,
                Ci.HeroLoadPos.z = e.Heropos.z, Ci.AiLoadPosList = e.AIpos, Ci.AiReadPointNum = e.AiReadPointNumList,
                Ci.AiSaveRandomWay = e.AiRandomWay;
        }
        static GetUserItemData(e) {
            let t = this.NewUserItemData(), i = e.split("_");
            if (i[0] == C.Coin) t.type = C.Coin, t.id = C.Coin, t.count = Number(i[i.length - 1]),
                t.tableID = i[i.length - 1]; else if (i[0] == C.Diamond || "Gem" == i[0]) {
                    let i = e.split("_");
                    t.type = C.Diamond, t.id = C.Diamond, t.count = Number(i[i.length - 1]);
                } else if (i[0] == C.Hero) {
                    t.id = i[1], t.type = i[0];
                    let e = Cn.DataModule().GetLocal().Hero.Get(t.id);
                    t.rare = e.Rare;
                    let o = 1e9, n = xo.GetF1_F2RandomValue(Math.floor(o / 3), o) / o;
                    t.level = 1 - n, t.level = Number(t.level.toFixed(9));
                } else if (i[0] == C.SkinDebris) {
                    t.id = i[1], t.type = i[0], t.count = Number(i[i.length - 1]);
                    let e = Cn.DataModule().GetLocal().Hero.Get(t.id);
                    t.rare = e.Rare;
                } else i[0] == C.Liveness ? (t.id = "", t.type = i[0], t.count = Number(i[1])) : (t.id = i[1],
                    t.type = i[0], t.count = Number(i[i.length - 1]));
            return t;
        }
        static NewUserItemData() {
            return {
                id: "",
                type: "",
                count: 1,
                data: "",
                buyCount: 0,
                tableID: "",
                rare: 1,
                level: 1,
                res: "",
                uuid: ""
            };
        }
        static UpSeedData() { }
        static GetSkinLv(e) {
            return e < .07 ? 1 : e < .15 ? 2 : e < .38 ? 3 : e < .5 ? 4 : 5;
        }
        static GetSkinLvName(e) {
            return 1 == e ? Cn.DataModule().GetLz().GetText("Skin_Lv" + e) : 2 == e ? Cn.DataModule().GetLz().GetText("Skin_Lv" + e) : 3 == e ? Cn.DataModule().GetLz().GetText("Skin_Lv" + e) : 4 == e ? Cn.DataModule().GetLz().GetText("Skin_Lv" + e) : Cn.DataModule().GetLz().GetText("Skin_Lv0");
        }
        static HeroIsLoopClip(e) {
            return "Hero9" == e || "Hero8" == e || "Hero6" == e || "Hero11" == e || "Hero13" == e;
        }
        static SetisOnActive() {
            Ni.IsIos && (window.isOnActive = !0, Laya.timer.once(5e3, this, function () {
                window.isOnActive = !1;
            }));
        }
        static TrySkinData(e) {
            let t = Cn.DataModule().GetLocal().Hero.Get(e), i = yi.NewUserItemData();
            return i.type = C.Hero, i.id = e, i.level = .001, i.rare = t.Rare, i;
        }
        static HeroPrefabName(e) {
            let t = Ae.Hero, i = Cn.DataModule().GetLocal().Hero.Get(e);
            return i.IsCDN || (t = i.ID), t;
        }
        static getPlayerWayForAI(e, t) {
            let i, o, n, s, a = [];
            var r = Cn.DataModule().GetLocal().AIWay.GetDatas();
            let l = (i = (i = (o = r[t].InfoForLevel1) + "," + (n = r[t].InfoForLevel2) + "," + (s = r[t].InfoForLevel3)).slice(0, -1)).split(",");
            for (let e = 0; e + 1 < l.length; e++) {
                var h = new Laya.Vector3(0, 0, 0), d = 0, m = "";
                let t = l[e].split("_");
                h.x = parseFloat(t[0]), h.y = parseFloat(t[1]), h.z = parseFloat(t[2]), t.length > 3 && (d = parseInt(t[3])),
                    t.length > 4 && (m = t[4]);
                let i = new fi(h, d, m);
                i.pos.y < 5 || a.push(i);
            }
            return a;
        }
        static CopyaiWay(e) {
            let t = [], i = (e = e.slice(0, -1)).split(",");
            for (let e = 0; e + 1 < i.length; e++) {
                var o = new Laya.Vector3(0, 0, 0), n = 0, s = "";
                let a = i[e].split("_");
                o.x = parseFloat(a[0]), o.y = parseFloat(a[1]), o.z = parseFloat(a[2]), a.length > 3 && (n = parseInt(a[3])),
                    a.length > 4 && (s = a[4]);
                let r = new fi(o, n, s);
                t.push(r);
            }
            return t;
        }
    }
    class _i {
        constructor(e = 0, t = "", i = "", o = 0, n = 0) {
            this.rank = e, this.name = t, this.passedTime = o, this.height = n;
        }
    }
    !function (e) {
        e.Weapon = "Weapon", e.Hero = "Hero", e.Coin = "Coin", e.Diamond = "Diamond", e.Gear = "Gear",
            e.SkinDebris = "SkinDebris", e.Liveness = "Liveness", e.SaveData = "SaveData", e.HeroCard = "HeroCard",
            e.Free = "Free", e.Video = "Video", e.Quest = "Quest", e.ItemCard = "ItemCard";
    }(C || (C = {})), function (e) {
        e.ItemCard = "ItemCard", e.LevelStar = "LevelStar", e.LevelNew = "LevelNew";
    }(y || (y = {}));
    class fi {
        constructor(e, t, i) {
            this.pos = e, this.type = t, this.OtherInfo = i;
        }
    }
    class Si extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "RankFriendUI");
        }
        onConstruct() {
            this.m_n1 = this.getChildAt(0), this.m_n11 = this.getChildAt(1), this.m_n3 = this.getChildAt(2),
                this.m_n6 = this.getChildAt(3), this.m_n4 = this.getChildAt(4), this.m_n12 = this.getChildAt(5),
                this.m_btn_close = this.getChildAt(6), this.m_List = this.getChildAt(7), this.m_myCom = this.getChildAt(8),
                this.m_n9 = this.getChildAt(9), this.m_n8 = this.getChildAt(10);
        }
    }
    Si.URL = "ui://lcl1uligrjjm3y3oz";
    class wi extends w {
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(Si.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() {
            this.wxOpen = new Laya.WXOpenDataViewer(), this.wxOpen.width = 1280, this.wxOpen.height = 720,
                this.wxOpen.x = this.view.m_n11.x, this.wxOpen.y = this.view.m_n11.y, this.view.displayObject.addChild(this.wxOpen),
                console.log("画布", this.wxOpen);
            Cn.DataModule().GetUser().GetData();
            let e = {
                type: 2,
                key: "rank",
                oepnId: Ni.openId
            };
            this.wxOpen.postMsg(e);
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close);
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(wi.UIName);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(wi);
            return e.name = wi.UIName, t.uiName = wi.UIName, t;
        }
    }
    wi.UIName = "RankFriendUI";
    class Li extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "RankFriendLoadUI");
        }
        onConstruct() {
            this.m_n1 = this.getChildAt(0), this.m_n11 = this.getChildAt(1), this.m_n13 = this.getChildAt(2),
                this.m_n14 = this.getChildAt(3), this.m_n15 = this.getChildAt(4), this.m_n16 = this.getChildAt(5),
                this.m_btn_close = this.getChildAt(6), this.m_n9 = this.getChildAt(7), this.m_n12 = this.getChildAt(8),
                this.m_n8 = this.getChildAt(9);
        }
    }
    Li.URL = "ui://lcl1uligpr0g3y3zr";
    class vi extends w {
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(Li.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() { }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_n12, this, this.m_n12);
        }
        m_n12() {
            s.WX.authorize({
                scope: "scope.WxFriendInteraction",
                success(e) {
                    console.log("c成功1", e), Cn.UIModule().HideUI(vi.UIName), Cn.UIModule().ShowUI(wi.UIName);
                }
            });
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(vi.UIName);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(vi);
            return e.name = vi.UIName, t.uiName = vi.UIName, t;
        }
    }
    vi.UIName = "RankFriendLoadUI";
    class Ai extends ye {
        constructor() {
            super(...arguments), this.jscode = "", this.openId = "", this.channelId = "", this.hideTimestamp = 0,
                this.useShareCallBack = !1, this.shareOKFun = null, this.shareNOFun = null, this.useFakeShare = !0,
                this.isShareCancel = !1, this.shareId = "", this.isBannerShowing = !1, this.changeAdTimer = 30,
                this.shareNeedTime = 3, this.bannerAdId = "adunit-8813cfd54493d2b6", this.interstitialAdId = "adunit-3a68d1eca07201c1",
                this.adUnitId_video = "adunit-ac4774708716d4e0", this.ShareTm = 0, this.shareList = [],
                this.roomID = "", this.gameTime = 0, this.net_openIDTime = 0, this.newVideoAdShow = !1,
                this.videoErr = !1, this.isLoadSave = !1, this.BlockCityList = ["广州", "深圳"], this.ShareTextList = ["操作失败，请分享到30人群", "分享失败，请不要打扰同一个群", "分享失败，请分享到新的群"],
                this.isBannerOut = !1, this.isBannerLoadEnd = !1, this.ReCreatBannerErrorTime = 0,
                this.customAd_bool = !1, this.customAd_centre_bool = !1, this.customAd_top_grids_bool = !1,
                this.customAd5_bool = !1, this.customAd_bottom_grids_bool = !1, this.One_AD_grid_adUnitId = "adunit-15ebb1aa78bc788f",
                this.multi_AD_grid_adUnitId = "adunit-9c46f4b58616c6dd", this.GiredErrorTime1 = 2,
                this.GiredErrorTime2 = 2, this.GiredErrorTime3 = 2, this.GiredErrorTime4 = 2, this.GiredErrorTime5 = 2,
                this.isGridShowIng = !1, this.nowGridShowType = 0, this.nowPos = "", this.Name1v1 = "",
                this.Icon1v1 = "", this.key1V1 = "", this.hero = "", this.heroLv = "", this.AiData1v1 = "",
                this.Data1V1H = "", this.InterstitialAd_error = 0, this.nowShow_InterstitialAd_Time = 0;
        }
        LoadIoGame() {
            "wx889bde026b9df3af" == a.appid && (a.AutoRecord = !1);
        }
        LoadLvZhou() {
            "wxb51fac4ff5112428" == a.appid && (Ai.Instance.adUnitId_video = "adunit-0d8169fc318eef5d",
                a.HeZuoFang = "lz");
        }
        LoadZhiSe() {
            "wxd6291d69add8c2e0" == a.appid && (Ai.Instance.adUnitId_video = "adunit-581c9d45ba1ef6cc",
                a.HeZuoFang = "zs", window.httpResServerPath = "");//https://res.wqop2018.com/partner/xmaa/ylqs/1.0.1/
        }
        LoadFengYun2() {
            "wx81ca145c96a2d87c" == a.appid && (Ai.Instance.adUnitId_video = "adunit-9ba2c97b7bf76459",
                window.httpResServerPath = "",//https://ylxyd-update.fjbgwl.com/1.0.1/
                a.HeZuoFang = "fy",
                a.nowLineKey = !1, a.ProjectCode = "ylqs-fy");
        }
        Init() {
            if (Ai.Instance = this, this.LoadZhiSe(), this.LoadIoGame(), this.LoadFengYun2(),
                this.LoadLvZhou(), null == this.lanuchData && (this.lanuchData = s.WX.getLaunchOptionsSync()),
                this.GetSystemInfo(), i.Log("登录数据", this.lanuchData), s.WX.onShow(this.OnShow),
                s.WX.onHide(this.OnHide), s.WX.updateShareMenu({
                    withShareTicket: !0,
                    menus: ["shareAppMessage", "shareTimeline"]
                }), null != this.lanuchData.query.SaveId) {
                Ni.saveId = this.lanuchData.query.SaveId, Ni.isSaveLoad = !0;
                let e = "";
                null != this.lanuchData.query.saveIdTime && (e = this.lanuchData.query.saveIdTime),
                    o.SystemTime - Number(e) > xo.Time_OneDay / 24 / 2 && (console.log("存档过期"), Ni.saveId = "");
                let t = Laya.LocalStorage.getItem("SaveId" + e);
                if (t && "" != t && (Ni.saveId = "", console.log("获得分享存储但是重复了")), "" != Ni.saveId) {
                    Laya.LocalStorage.setItem("SaveId" + e, e.toString()), console.log("存档读取" + Ni.saveId);
                    let t = this.lanuchData.query.gameTime;
                    t && (Ai.Instance.gameTime = Number(t)), Ci.nowSeedTime = Number(e);
                }
            }
            s.WX.setKeepScreenOn({
                keepScreenOn: !0
            }), s.WX.showShareMenu(), s.WX.onShareAppMessage(function () {
                let e = Ai.Instance.GetShareData();
                return {
                    title: e.title,
                    imageUrl: e.imageurl,
                    imageUrlId: e.imageUrlId,
                    query: "ShareId=" + e.shareid
                };
            }), this.GetlanuchData();
        }
        Login() {
            let e = Laya.LocalStorage.getItem("SaveOpenId"), t = this;
            null != e && "" != e ? (Ni.openId = e, console.log("获取本地openID", Ni.openId), t.LoadLoginEnd()) : s.WX.login({
                success(e) {
                    e.code ? (console.log("登录成功code！" + e.code), t.net_openID(a.appid, e.code)) : console.log("登录失败！" + e.errMsg);
                }
            });
        }
        net_openID(e, t) {
            let i = this;
            Cn.NetModule().Request({
                appid: e,
                code: t
            }, "",//https://1416341352848787.cn-shanghai.fc.aliyuncs.com/2016-08-15/proxy/IOG_OpenID.LATEST/WX_GetOpenID/
                this, function (e) {
                    console.log("获取openID", e, e.status, e.data), e && 1 == e.status && (Ni.openId = e.data,
                        console.warn("获取微信OpenID成功", Ni.openId), Laya.LocalStorage.setItem("SaveOpenId", Ni.openId),
                        Ai.Instance.LoadLoginEnd());
                }, function () {
                    try {
                        if (i.net_openIDTime++, i.net_openIDTime > 2) return;
                        i.net_openID(e, t);
                    } catch (e) {
                        e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                        console.log("重试openID错误", e);
                    }
                }, !1);
        }
        newLoadVideo() {
            let e = this;
            this.videoAd ? this.videoAd.load().then(() => {
                e.videoAd.show();
            }).catch(t => {
                console.error("video_err", t), _e.Instance.fySdk_up3("video_error"), To.HideShortWait(),
                    Laya.SoundManager.setMusicVolume(1), Laya.SoundManager.setSoundVolume(1), Cn.AudioModule().PlayMusicAgain(),
                    Cn.PlatformModule().PlatformSettingData().UseShare && e.GetVideoErrorShareTime2() ? To.GetRewardBtnFun(Ai.Instance.watchFun, Ai.Instance.nowPos, null, null, 1) : To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str6"));
            }) : (this.videoAd = s.WX.createRewardedVideoAd({
                adUnitId: this.adUnitId_video
            }), this.videoAd.onClose(this.OnCloseWatchVideo), this.videoAd.onError(function (t) {
                Ai.Instance.videoErr || (Ai.Instance.videoErr = !0, _e.Instance.fySdk_up3("video_error"),
                    console.error("video_err", t), To.HideShortWait(), Laya.SoundManager.setMusicVolume(1),
                    Laya.SoundManager.setSoundVolume(1), Cn.AudioModule().PlayMusicAgain(), Cn.PlatformModule().PlatformSettingData().UseShare && e.GetVideoErrorShareTime2() ? To.GetRewardBtnFun(Ai.Instance.watchFun, Ai.Instance.nowPos, null, null, 1) : To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str6")));
            }), this.videoAd.onLoad(function (t) {
                console.log("load成功", t), Ai.Instance.newVideoAdShow || (Ai.Instance.newVideoAdShow = !0,
                    e.videoAd.show());
            }));
        }
        OnCloseWatchVideo(e) {
            i.Warn("关闭广告", e, Ai.Instance.nowPos), Laya.SoundManager.setMusicVolume(1), Laya.SoundManager.setSoundVolume(1),
                Cn.AudioModule().PlayMusicAgain(), e && e.isEnded || void 0 === e ? (null != Ai.Instance.watchFun && (i.Warn("视频展示成功给奖励"),
                    D.Instance.Report_AD_Video_Reward(Ai.Instance.nowPos), _e.Instance.fySdk_up3("watch"),
                    Ai.Instance.watchFun.call(this), Ai.Instance.watchFun = null), To.HideShortWait()) : (null != Ai.Instance.watchFunFail && (Ai.Instance.watchFunFail.call(this),
                        Ai.Instance.watchFunFail = null), D.Instance.Report_AD_Video_Giveup(Ai.Instance.nowPos),
                        To.HideShortWait());
        }
        GetlanuchData() {
            let e = this.lanuchData.scene, t = "";
            this.lanuchData.referrerInfo && this.lanuchData.referrerInfo.appId && (t = this.lanuchData.referrerInfo.appId);
            D.Instance.Report_Login(e, this.channelId, t, this.shareOpenId, "");
        }
        Share_TiaoZhan() { }
        ShareSucceed() {
            if (Ai.isVideoCreationError) {
                let e = parseInt(Laya.LocalStorage.getItem("VideoErrorShareTime"));
                Laya.LocalStorage.setItem("VideoErrorShareTime", (e + 1).toString());
            }
        }
        GetVideoErrorShareTime2() {
            return !0;
        }
        GetShareData() {
            let e = ["我卡在这了，存档分享给你，帮帮我", "卡在难关，求你出手相助", "来帮帮我！我卡在这一关", "怎么跳都要挂，帮我操作一下吧"], t = 2;
            null != Cn.PlatformModule().PlatformSettingData().ShareCount && (t = Cn.PlatformModule().PlatformSettingData().ShareCount),
                null != Cn.PlatformModule().PlatformSettingData().ShareList && (e = Cn.PlatformModule().PlatformSettingData().ShareList);
            let i = xo.GetF1_F2RandomValue(1, t), o = {
                imageurl: Ai.Instance.Mp_ShareUrl(i),
                imageUrlId: Ai.Instance.Mp_ShareId(i),
                shareid: i,
                templateId: "",
                title: e[xo.GetF1_F2RandomValue(0, e.length - 1)]
            };
            return console.log("分享数据", o), o;
        }
        Mp_ShareUrl(e) {
            if ("" != a.HeZuoFang) return "3DRes/res/Share" + xo.GetF1_F2RandomValue(1, 2) + ".jpg";
            let t = "";
            return 1 == e && (t = ""),//https://mmocgame.qpic.cn/wechatgame/HSy6QrvLm58qVnwlJ9rMIa3ibeZuxSq3NbILZhTGLy9XOIoTNqJsuXIEicrRLQF00B/0
                2 == e && (t = ""),//https://mmocgame.qpic.cn/wechatgame/HSy6QrvLm5ibHUicOHfGdKUpwFfywKtu1NsxIkPX0w2JKBcSiasQAicRrgeVhQvwBDXV/0
                3 == e && (t = ""),//https://mmocgame.qpic.cn/wechatgame/HSy6QrvLm58UQPfiay8P0EibQA12aRMPEoEy00Cichkib4BqYYcBdQ8TsRJXUPeKcrMC/0
                t;
        }
        Mp_ShareId(e) {
            let t = "";
            return 1 == e && (t = "yTmY/NhVS72BUllBOYr0Pw=="), 2 == e && (t = "sYgXE4RCT0uZJK0jANCM7w=="),
                3 == e && (t = "7clcQ0axTrSa0ot8UlVTuw=="), t;
        }
        IsShareEnter() {
            Ai.Instance.shareOpenId;
        }
        LoadLoginEnd() {
            let e = Ni.openId;
            Cn.DataModule().GetUser().userId = e, Mi.GetOpenIdEnd(), _e.Instance.fySdk_up1();
        }
        LoadWxSave() {
            if (!this.isLoadSave && (this.isLoadSave = !0, null != this.lanuchData.query.InGameSaveId)) {
                let e = this.lanuchData.query.openId, t = this.lanuchData.query.saveIdTime, i = this.lanuchData.query.InGameSaveId;
                if (Ni.openId == e) {
                    if (Laya.LocalStorage.getItem("inGameSave" + t + i)) return void console.log("本局存储用过了");
                    let e = this.lanuchData.query.InGameSaveId;
                    if (Cn.DataModule().GetUser().GetSaveKey(e)) console.log("读取过存储了"); else {
                        let e = this.lanuchData.query.InGameSaveData;
                        Ni.saveId = e, Ni.isSaveLoad = !0, Ci.nowSeedTime = Number(this.lanuchData.query.saveIdTime);
                        let o = this.lanuchData.query.gameTime;
                        o && (Ai.Instance.gameTime = Number(o)), Laya.LocalStorage.setItem("inGameSave" + t + i, "true"),
                            console.log("获取玩家存档");
                    }
                } else console.log("不是同一个玩家");
            }
        }
        GetChanleId() {
            return this.channelId;
        }
        LoadConfig() {
            if ("" != a.HeZuoFang) return;
            let e = a.ProjectID;
            _e.User_GetConfig(e, this, function (e) {
                let t = e.data.Config, i = t.KeyStr, n = e.data.Base, s = n.Area;
                console.warn("GetIosConfig success:", t, i, e, n, s), Cn.PlatformModule().chinaState = e.data.Base.Area[1];
                let r = e.data.Base.ServerTS;
                if (o.SetSystemTime(1e3 * r), Cn.DataModule().GetUser().GetData().area = Cn.PlatformModule().chinaState,
                    Cn.DataModule().GetUser().SaveData(), i == a.A) {
                    let e = t.A;
                    a.nowLineKey = !1, e && Cn.DataModule().GetLocal().platform.Parse(e);
                }
                if (i == a.B) {
                    let e = t.B;
                    a.nowLineKey = !0, e && Cn.DataModule().GetLocal().platform.Parse(e);
                }
                Cn.DataModule().GetPlatform().PlatformData.UseBanner && Cn.PlatformModule().UseBanner(),
                    Cn.DataModule().GetPlatform().PlatformData.Map && (Cn.DataModule().GetLocal().Map.cdnList = Cn.DataModule().GetPlatform().PlatformData.Map);
            }, function (e) {
                console.warn("GetIosConfig Error:" + e);
            });
        }
        GameLoopBtnHide() {
            a.IsInWebTest || null != this.GameLoopBtn && this.GameLoopBtn.hide();
        }
        GameLoopBtnShow() {
            a.IsInWebTest || null != this.GameLoopBtn && this.GameLoopBtn.show();
        }
        CreateGameLoopBtn() {
            let e = 0, t = this.systemData;
            if (null != t) {
                if (t.screenHeight / t.screenWidth > 2) {
                    e = 20;
                }
            }
            this.GameLoopBtn = s.WX.createGameClubButton({
                style: {
                    left: 20,
                    top: Ai.Instance.platformData.windowHeight / 7 - 40 + e,
                    width: 40,
                    height: 43
                },
                image: "res/Image/GameLoopBg.png",
                icon: "light"
            });
        }
        OnShow(e) {
            i.Warn("开始显示", e), ve.OnAppHideAndShow.Trigger(!0);
            try {
                Laya.SoundManager.setMusicVolume(1), Laya.SoundManager.setSoundVolume(1), Cn.AudioModule().PlayMusicAgain();
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.log("分享错误", e);
            }
            if (e.query.RoomId, Ai.Instance.useFakeShare && Ai.Instance.useShareCallBack) {
                let e = Math.floor((xo.GetNewTime() - Ai.Instance.hideTimestamp) / 1e3);
                return a.isTestLog && i.Warn("假邀请间隔", e, Ai.Instance.shareNeedTime), void (null != Ai.Instance.shareOKFun && (Ai.Instance.shareOKFun.call(this),
                    Ai.Instance.ShareSucceed(), Ai.Instance.shareOKFun = null));
            }
            try {
                Laya.SoundManager.setMusicVolume(1), Laya.SoundManager.setSoundVolume(1), Cn.AudioModule().PlayMusicAgain();
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.log("分成错误", e);
            }
            Ai.Instance.useShareCallBack = !1;
        }
        OnHide() {
            ve.OnAppHideAndShow.Trigger(!1);
        }
        GetSystemInfo() {
            let e = this;
            s.WX.getSystemInfo({
                success: function (t) {
                    i.Log("设备信息", t), -1 != t.system.indexOf("iOS") && (Ni.IsIos = !0, Ni.IsIosLow = xo.Ios_Ios12DownLow(t.model),
                        Mi.LoadIphoneLevelData()), e.systemData = t, e.sDKVersion = t.SDKVersion, e.system = t.system,
                        i.Warn("屏幕比例", e.platformData.screenRatio, e.system), e.platformData.windowWidth = t.windowWidth,
                        e.platformData.windowHeight = t.windowHeight, e.platformData.screenWidth = t.screenWidth,
                        e.platformData.screenHeight = t.screenHeight, e.platformData.system = t.system,
                        e.platformData.screenRatio = e.platformData.windowHeight / e.platformData.windowWidth,
                        i.Warn("屏幕比例", e.platformData.screenRatio, Cn.PlatformModule().GetPlatformData().system);
                }
            });
        }
        GetSystem() {
            return this.system;
        }
        BannerErrorAgain() {
            try {
                this.ReCreatBannerErrorTime++, console.warn("重试拉取次数", this.ReCreatBannerErrorTime),
                    this.ReCreatBanner();
            } catch (e) { }
        }
        ReCreatBanner(e = !1) {
            let t = this, o = t.platformData.windowHeight - 100, n = t.platformData.windowWidth;
            n > 300 && (n = 300), console.log("*&^xx");
            let a = (t.platformData.windowWidth - n) / 2;
            null != this.bannerAd && this.bannerAd.destroy(), this.bannerAd = s.WX.createBannerAd({
                adUnitId: Ai.Instance.bannerAdId,
                style: {
                    left: a,
                    top: o,
                    width: n,
                    height: 50
                }
            }), this.bannerAd.offError(), this.bannerAd.onError(function (e) {
                i.Erro(e), t.ReCreatBannerErrorTime < 3 && Laya.timer.once(1e3, t, t.BannerErrorAgain);
            }), this.bannerAd.offLoad(), this.bannerAd.onLoad(function (e) {
                let i = 1;
                s.IsIPhoneXScreen && (i = 10), console.warn("banner加载成功"), D.Instance.Report_AD_Banner_LoadSucc("Default"),
                    t.isBannerLoadEnd = !0, t.bannerAd.style.top = t.platformData.windowHeight - t.bannerAd.style.realHeight - i,
                    t.bannerAd.style.left = (t.platformData.windowWidth - t.bannerAd.style.realWidth) / 2;
            }), null != this.bannerAd && (e ? this.bannerAd.show() : this.bannerAd.hide());
        }
        BannerAd_IsMove() { }
        BannerAd_IsShow() {
            Cn.UIModule().GetNowTopUIName();
            let e = _e.Instance.GameConfig;
            return null == e && (e = new fe()), !0;
        }
        BannerAdShow(e) {
            i.Warn("展示广告", this.isBannerLoadEnd);
        }
        BannerAdHide() {
            null != this.bannerAd && this.bannerAd.hide(), this.isBannerShowing = !1;
        }
        BannerAd_up_Show(e = 0, t = 0) {
            null != this.bannerAd_up && (this.bannerAd_up.style.top = this.bannerAd_up_top + e,
                this.bannerAd_up.show(), t > 0 && Laya.timer.once(t, this, function () {
                    Ai.Instance.BannerAd_up_Hide();
                }));
        }
        BannerAd_up_Hide() {
            null != this.bannerAd_up && (this.bannerAd_up.hide(), this.ReCreatBannerUp());
        }
        gridError1(e) {
            let t = Ai.Instance;
            t.GiredErrorTime1--, t.customAd_bool || (t.GiredErrorTime1 > 0 && t.AD_grid1(),
                console.log("grid1初始化失败", e));
        }
        gridLoad1(e) {
            console.log("grid1初始化成功", e), D.Instance.Report_AD_Custom_LoadSucc("grid1");
            let t = Ai.Instance;
            t.customAd_bool = !0, t.customAd && t.isGridShowIng && 0 == t.nowGridShowType && t.customAd.show();
        }
        gridError2(e) {
            let t = Ai.Instance;
            t.customAd_centre_bool || (t.GiredErrorTime2--, t.GiredErrorTime2 > 0 && t.AD_grid2(!1),
                console.log("grid2初始化失败", e));
        }
        gridLoad2(e) {
            D.Instance.Report_AD_Custom_LoadSucc("grid2");
            let t = Ai.Instance;
            console.log("grid2初始化成功", e), t.customAd_centre_bool = !0, t.customAd_centre && (console.log("grid2初始化成功", e),
                t.isGridShowIng && 1 == t.nowGridShowType && t.customAd_centre.show());
        }
        gridError3(e) {
            let t = Ai.Instance;
            t.customAd_top_grids_bool || (t.GiredErrorTime3--, t.GiredErrorTime3 > 0 && t.AD_grid3(!1),
                console.log("grid3初始化失败", e));
        }
        gridLoad3(e) {
            D.Instance.Report_AD_Custom_LoadSucc("grid3");
            let t = Ai.Instance;
            console.log("grid3初始化成功", e), t.customAd_top_grids_bool = !0, t.customAd_top_grids && t.isGridShowIng && 3 == t.nowGridShowType && t.customAd_top_grids.show();
        }
        gridError4(e) {
            let t = Ai.Instance;
            t.customAd_bottom_grids_bool || (t.GiredErrorTime4--, t.GiredErrorTime4 > 0 && t.AD_grid4(!1),
                console.log("grid4初始化失败", e));
        }
        gridLoad4(e) {
            D.Instance.Report_AD_Custom_LoadSucc("grid4");
            let t = Ai.Instance;
            console.log("grid4初始化成功", e), t.customAd_bottom_grids_bool = !0, t.customAd_bottom_grids && t.isGridShowIng && 4 == t.nowGridShowType && t.customAd_bottom_grids.show();
        }
        gridError5(e) {
            let t = Ai.Instance;
            t.customAd5_bool || (t.GiredErrorTime5--, t.GiredErrorTime5 > 0 && t.AD_grid5(!1),
                console.log("grid5初始化失败", e));
        }
        gridLoad5(e) {
            D.Instance.Report_AD_Custom_LoadSucc("grid5");
            let t = Ai.Instance;
            console.log("grid5初始化成功", e), t.customAd5_bool = !0, t.customAd5 && t.isGridShowIng && 5 == t.nowGridShowType && t.customAd5.show();
        }
        AD_grid1(e = !1) {
            let t = 43;
            s.IsIPhoneXScreen && (t = 67), this.customAd = s.WX.createCustomAd({
                adUnitId: this.One_AD_grid_adUnitId,
                adIntervals: 0,
                style: {
                    left: 25,
                    top: t,
                    fixed: !1
                }
            }), this.customAd.offError(this.gridError1), this.customAd.onError(this.gridError1),
                this.customAd.offLoad(this.gridLoad1), this.customAd.onLoad(this.gridLoad1);
        }
        AD_grid2(e) {
            let t = this.platformData.screenWidth, i = this.platformData.screenHeight, o = t - 65, n = i / 2 - 80;
            s.IsIPhoneXScreen && (n = i / 2 - 100), this.customAd_centre = s.WX.createCustomAd({
                adUnitId: this.One_AD_grid_adUnitId,
                adIntervals: 0,
                style: {
                    left: o,
                    top: n,
                    fixed: !1
                }
            }), this.customAd_centre.offError(this.gridError2), this.customAd_centre.onError(this.gridError2),
                this.customAd_centre.offLoad(this.gridLoad2), this.customAd_centre.onLoad(this.gridLoad2);
        }
        AD_grid3(e) {
            let t = this.platformData.screenWidth, i = (this.platformData.screenHeight, (t - 288) / 2), o = 40;
            s.IsIPhoneXScreen && (o = 100), this.customAd_top_grids = s.WX.createCustomAd({
                adUnitId: this.multi_AD_grid_adUnitId,
                adIntervals: 0,
                style: {
                    left: i,
                    top: o,
                    fixed: !1
                }
            }), this.customAd_top_grids.offError(this.gridError3), this.customAd_top_grids.onError(this.gridError3),
                this.customAd_top_grids.offLoad(this.gridLoad3), this.customAd_top_grids.onLoad(this.gridLoad3);
        }
        AD_grid4(e) {
            let t = this.platformData.screenWidth, i = this.platformData.screenHeight, o = this;
            if (s.IsIPhoneXScreen) {
                let e = (t - 288) / 2, n = i - 85 - 10;
                this.customAd_bottom_grids = s.WX.createCustomAd({
                    adUnitId: o.multi_AD_grid_adUnitId,
                    adIntervals: 0,
                    style: {
                        left: e,
                        top: n,
                        fixed: !1
                    }
                }), this.customAd_bottom_grids.offError(this.gridError4), this.customAd_bottom_grids.onError(this.gridError4),
                    this.customAd_bottom_grids.offLoad(this.gridLoad4), this.customAd_bottom_grids.onLoad(this.gridLoad4);
            }
        }
        AD_grid5(e) {
            this.platformData.screenWidth, this.platformData.screenHeight;
            let t = this.platformData.windowHeight / 2 - 100;
            s.IsIPhoneXScreen && (t = this.platformData.windowHeight / 2 - 120), this.customAd5 = s.WX.createCustomAd({
                adUnitId: this.One_AD_grid_adUnitId,
                adIntervals: 0,
                style: {
                    left: 45,
                    top: t,
                    fixed: !1
                }
            }), this.customAd5.offError(this.gridError5), this.customAd5.onError(this.gridError5),
                this.customAd5.offLoad(this.gridLoad5), this.customAd5.onLoad(this.gridLoad5);
        }
        GameConfig_Grid(e) {
            Cn.UIModule().GetNowTopUIName();
            let t = _e.Instance.GameConfig;
            return null == t && (t = new fe()), "0" == t.BoxBannerSwitch ? -1 : e;
        }
        protogenesis_Grid_Show(e) {
            if (s.WX.createCustomAd) try {
                this.protogenesis_Grid_Hide();
                let t = Laya.LocalStorage.getItem("loadAdBtnInfo"), i = e;
                if ("true" != t && -1 == (i = this.GameConfig_Grid(e))) return;
                console.log("显示格子", e), this.nowGridShowType = i, this.isGridShowIng = !0;
                let o = "grid";
                if (o += i < 2 ? i - 1 : i, 0 == i) {
                    if (!this.customAd_bool) return this.GiredErrorTime1 = 2, void this.AD_grid1(!0);
                    this.customAd && this.customAd.show();
                } else if (1 == i) {
                    if (!this.customAd_centre_bool) return this.GiredErrorTime2 = 2, void this.AD_grid2(!0);
                    this.customAd_centre && this.customAd_centre.show();
                } else if (3 == i) {
                    if (!this.customAd_top_grids_bool) return this.GiredErrorTime3 = 2, void this.AD_grid3(!0);
                    this.customAd_top_grids && this.customAd_top_grids.show();
                } else if (4 == i) {
                    if (!this.customAd_bottom_grids_bool) return this.GiredErrorTime4 = 2, void this.AD_grid4(!0);
                    this.customAd_bottom_grids && this.customAd_bottom_grids.show();
                } else if (5 == i) {
                    if (!this.customAd5_bool) return this.GiredErrorTime5 = 2, void this.AD_grid5(!0);
                    this.customAd5 && this.customAd5.show();
                }
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e), we.Instance.Error("显示格子时出错", "Error", !0);
            }
        }
        protogenesis_Grid_Hide() {
            this.isGridShowIng = !1, this.customAdHide(), this.customAd_centreHide(), this.customAd_top_gridsHide(),
                this.customAd_bottom_gridsHide(), this.customAd5Hide();
        }
        customAd5Hide() {
            this.customAd5 && this.customAd5_bool && this.customAd5.hide();
        }
        customAd_bottom_gridsHide() {
            this.customAd_bottom_grids && this.customAd_bottom_grids_bool && this.customAd_bottom_grids.hide();
        }
        customAd_top_gridsHide() {
            this.customAd_top_grids && this.customAd_top_grids_bool && this.customAd_top_grids.hide();
        }
        customAd_centreHide() {
            this.customAd_centre && this.customAd_centre_bool && this.customAd_centre.hide();
        }
        customAdHide() {
            this.customAd && this.customAd_bool && this.customAd.hide();
        }
        WatchVideo(e, t, i, o = null) {
            this.nowPos = t, this.watchFun = e, this.watchFunFail = o, console.warn("开启看视频", t),
                To.ShowShortWait(), Laya.SoundManager.setMusicVolume(0), Laya.SoundManager.setSoundVolume(0),
                this.newLoadVideo(), _e.Instance.fySdk_up3("video_click");
        }
        SaveHight1v1() {
            let e = Cn.DataModule().GetUser().GetData(), t = Math.floor(Ci.gameHight), n = [e.name + "发起了高度挑战:" + t + "m", "有人能超越我的" + t + "m的记录吗？"][xo.GetF1_F2RandomValue(0, 1)], a = Cn.DataModule().GetUser().GetData().skinUId, r = Cn.DataModule().GetUser().GetItemList_TypeAndUuidItem(C.Hero, a), l = yi.GetSkinLv(r.level), h = Ni.openId + o.SystemTime, d = "&1V1Icon=" + e.icon + "&1V1Name=" + e.name + "&1V1Hero=" + r.id + "&1V1HeroLv=" + l + "&1v1Data=" + h + "&1V1H=" + t;
            Ii.GetUI_AlwaryUI().PlayLoadShareIcon();
            let m = Cn.UIModule().GetUI(Jt.UIName);
            m && (m.view.alpha = 0), Laya.timer.once(2e3, this, function () {
                m.view.alpha = 1;
            }), Laya.timer.once(10, this, function () {
                jt.Up1v1Data(h, Ci.AIRecordPointListToString, function () {
                    console.log("上传1v1成功");
                    var e;
                    e = window.canvas.toTempFilePathSync({
                        x: (Laya.Browser.clientWidth - 800) / 2,
                        y: 20,
                        width: window.canvas.width,
                        height: window.canvas.height,
                        destWidth: 800,
                        destHeight: 650
                    }), s.WX.shareAppMessage({
                        title: n,
                        query: d,
                        imageUrl: e,
                        success: e => {
                            i.Warn("分享成功", e);
                        },
                        fail: e => {
                            i.Warn("分享失败", e);
                        },
                        cancel: e => {
                            i.Warn("取消分享", e);
                        }
                    });
                }, function () {
                    To.ShowTip("分享失败,请检查网络或稍后再试");
                });
            });
        }
        LoadHight1v1() {
            if (null != this.lanuchData.query["1V1Name"]) {
                let e = this.lanuchData.query["1V1Name"], t = this.lanuchData.query["1V1Icon"], i = this.lanuchData.query["1v1Data"], o = this.lanuchData.query["1V1Hero"], n = this.lanuchData.query["1V1HeroLv"];
                this.Data1V1H = this.lanuchData.query["1V1H"], this.Name1v1 = e, this.Icon1v1 = t,
                    this.key1V1 = i, this.hero = o, this.heroLv = n, Ni.isLoad1v1 = !0;
            }
        }
        SaveShare() {
            this.ShareBase(null, "save");
        }
        InGameSaveShare(e) {
            let t = JSON.stringify(yi.shareforSave()), i = Ci.gameTime, o = "InGameSaveData=" + t + "&InGameSaveId=" + e.toString() + "&openId=" + Ni.openId + "&saveIdTime=" + Ci.nowSeedTime + "&gameTime=" + i;
            this.ShareBase(null, "", null, o);
        }
        ShareBase(e, t = "", n = null, a = "") {
            this.nowPos = t;
            let r = "";
            "save" == t && (r = JSON.stringify(yi.shareforSave())), Ai.Instance.shareNeedTime = _e.Instance.nowShareTimeList[Ai.ShareTime],
                i.Warn("隐藏时间", o.SystemTime), Ai.Instance.hideTimestamp = xo.GetNewTime(), Ai.Instance.shareFunSave = e,
                this.useFakeShare && (this.useShareCallBack = !0, this.shareOKFun = e, this.shareNOFun = n);
            let l = Ai.Instance.GetShareData(), h = Ci.gameTime, d = "SaveId=" + r + "&saveIdTime=" + Ci.nowSeedTime + "&gameTime=" + h;
            "" != a && (d = a), s.WX.shareAppMessage({
                title: l.title,
                imageUrl: l.imageurl,
                imageUrlId: l.imageUrlId,
                query: d,
                success: e => {
                    i.Warn("分享成功", e);
                },
                fail: e => {
                    i.Warn("分享失败", e);
                },
                cancel: e => {
                    i.Warn("取消分享", e), m.isShareCancel = !0;
                }
            });
            let m = this;
            this.isShareCancel = !1, this.useFakeShare && (this.useShareCallBack = !0, this.shareOKFun = e);
        }
        CustomerService() {
            s.WX.openCustomerServiceConversation({});
        }
        VibrateShort() {
            s.WX.vibrateShort();
        }
        ReCreatBannerUp(e = !1) {
            let t = this, o = t.platformData.windowHeight - 100, n = t.platformData.windowWidth;
            n > 300 && (n = 300);
            let a = (t.platformData.windowWidth - n) / 2;
            null != this.bannerAd_up && this.bannerAd_up.destroy(), this.bannerAd_up = s.WX.createBannerAd({
                adUnitId: Ai.Instance.bannerAdId,
                style: {
                    left: a,
                    top: o,
                    width: n,
                    height: 50
                }
            }), this.bannerAd_up.offError(), this.bannerAd_up.onError(function (e) {
                i.Erro(e), t.ReCreatBannerErrorTime < 3 && Laya.timer.once(1e3, t, t.BannerErrorAgain);
            }), this.bannerAd_up.offLoad(), this.bannerAd_up.onLoad(function (e) {
                let i = 1;
                s.IsIPhoneXScreen && (i = 10), console.warn("banner加载成功"), D.Instance.Report_AD_Banner_LoadSucc("Default"),
                    t.isBannerLoadEnd = !0, t.bannerAd_up.style.top = t.platformData.windowHeight - t.bannerAd_up.style.realHeight - i,
                    t.bannerAd_up.style.left = (t.platformData.windowWidth - t.bannerAd_up.style.realWidth) / 2,
                    t.bannerAd_up_top = t.bannerAd_up.style.top;
            }), null != this.bannerAd_up && (e ? this.bannerAd_up.show() : this.bannerAd_up.hide());
        }
        WeChat_ShareAgain() {
            Ai.Instance.shareNeedTime = 3, Ai.Instance.ShareBase(Ai.Instance.shareFunSave, Ai.Instance.nowPos, Ai.Instance.shareNOFun);
        }
        Load_InterstitialAd() { }
        ShowInterstitialAd() {
            console.log("显示插屏广告");
        }
        AuthorizeUserInfo(e = null) {
            console.log("点击授权"), s.WX.getSetting({
                success(t) {
                    t.authSetting["scope.userInfo"] ? (console.log("已经授权只接获取"), s.WX.getUserInfo({
                        success: function (t) {
                            var i = t.userInfo, o = i.nickName, n = i.avatarUrl;
                            Cn.DataModule().GetUser().GetData().name = o, Cn.DataModule().GetUser().GetData().icon = n,
                                Cn.DataModule().GetUser().SaveData(), null != e && e.call(this), console.log("获得用户信息1", t);
                        }
                    })) : Ai.Instance.CreateUserInfoButton(e);
                }
            });
        }
        AuthorizeWxFriendInteraction() {
            s.WX.getSetting({
                success(e) {
                    e.authSetting["scope.WxFriendInteraction"] ? Cn.UIModule().ShowUI(wi.UIName) : Cn.UIModule().ShowUI(vi.UIName);
                }
            });
        }
        getFriendCloudStorage() {
            s.WX.getFriendCloudStorage({
                keyList: ["win"],
                success: function (e) {
                    console.log("成功1", e);
                },
                fail: function (e) {
                    console.log("失败1", e);
                }
            });
        }
        SetUserCloudStorage() {
            s.WX.setUserCloudStorage({
                KVDataList: {
                    key: "win",
                    value: "1"
                },
                success: function (e) {
                    console.log("成功1", e);
                },
                fail: function (e) {
                    console.log("失败1", e);
                }
            });
        }
        CreateUserInfoButton(e) {
            const t = s.WX.createUserInfoButton({
                type: "text",
                text: "",
                style: {
                    left: 0,
                    top: 0,
                    width: s.WX.getSystemInfoSync().windowWidth,
                    height: s.WX.getSystemInfoSync().windowHeight,
                    lineHeight: 40,
                    backgroundColor: "",
                    color: "#ffffff",
                    textAlign: "center",
                    fontSize: 16,
                    borderRadius: 4
                }
            });
            t.onTap(o => {
                "getUserInfo:ok" == o.errMsg ? (i.Warn(o), s.WX.getUserInfo({
                    success: function (t) {
                        var i = t.userInfo, o = i.nickName, n = i.avatarUrl;
                        Cn.DataModule().GetUser().GetData().name = o, Cn.DataModule().GetUser().GetData().icon = n,
                            Cn.DataModule().GetUser().SaveData(), null != e && e.call(this), console.log("获得用户信息2", t);
                    }
                }), t.destroy()) : t.destroy();
            });
        }
    }
    Ai.isVideoCreationError = !1, Ai.NowIsWinAndFail = !0, Ai.isVideoErrorShareTime = !0,
        Ai.ShareTime = 0;
    class Ui extends ye {
        constructor() {
            super(...arguments), this.jscode = "", this.hideTimestamp = 0, this.isBannerShowing = !1,
                this.platformData = new Ce(), this.videoPath = "", this.screenRecord = !1, this.InsertAD = "bfmhd33m4n92h39imf",
                this.VideoAD = "7gpvbgmssrl2lqml65", this.BannerAD = "7gpvbgmssrl2lqml65", this.BlockCityList = ["广州", "深圳"],
                this.net_openIDTime = 0, this.isBannerOut = !1, this.oldBannerUI = "", this.ismusicOn = !0,
                this.isRecording = !1;
        }
        Init() {
            Ui.Instance = this;
            let e = this;
            null == this.lanuchData && (this.lanuchData = s.Tt.getLaunchOptionsSync()), i.Warn("登录数据1", this.lanuchData),
                s.Tt.onShow(this.OnShow), s.Tt.onHide(this.OnHide), s.Tt.updateShareMenu({
                    withShareTicket: !0
                }), s.Tt.setKeepScreenOn({
                    keepScreenOn: !0
                }), s.Tt.showShareMenu({
                    withShareTicket: !0
                }), s.Tt.onShareAppMessage(function (t) {
                    console.log("onShareAppMessage:", t);
                    o.SystemTime;
                    let i = e.GetShareData();
                    return {
                        title: i.title,
                        imageUrl: i.imageurl,
                        success() {
                            console.log("分享成功"), setTimeout(function () { }, 1e3);
                        },
                        fail(e) {
                            setTimeout(function () { }, 1e3), console.log("分享失败", e);
                        }
                    };
                }), this.GetSystemInfo(), this.LoadVideo(), this.record(), this.getSetting();
        }
        GetShareData() {
            let e = ["我卡在这了，存档分享给你，帮帮我", "卡在难关，求你出手相助", "来帮帮我！我卡在这一关", "怎么跳都要挂，帮我操作一下吧"], t = 2;
            null != Cn.PlatformModule().PlatformSettingData().ShareCount && (t = Cn.PlatformModule().PlatformSettingData().ShareCount),
                null != Cn.PlatformModule().PlatformSettingData().ShareList && (e = Cn.PlatformModule().PlatformSettingData().ShareList);
            let i = xo.GetF1_F2RandomValue(1, t), o = {
                imageurl: "3DRes/res/Share" + i + ".jpg",
                imageUrlId: "",
                shareid: i,
                templateId: "",
                title: e[xo.GetF1_F2RandomValue(0, e.length - 1)]
            };
            return console.log("分享数据", o), o;
        }
        LoadConfig() { }
        getSetting() {
            let e = this;
            s.Tt.getSetting({
                success: t => {
                    e.screenRecord = t.authSetting["scope.screenRecord"], console.log("getSetting", t, " self.screenRecord:", e.screenRecord);
                }
            });
        }
        openSetting(e = null, t = null) {
            let i = this;
            s.Tt.getSetting({
                success: o => {
                    o.authSetting["scope.screenRecord"] ? (e(), console.log("录屏权限开启，直接发布")) : s.Tt.openSetting({
                        complete: o => {
                            console.log("openSetting 调用完成", o), i.screenRecord = o.authSetting["scope.screenRecord"],
                                console.log("openSetting", o, " self.screenRecord:", i.screenRecord), i.screenRecord ? e && e() : t && t();
                        }
                    });
                }
            });
        }
        GetScreenRecord() {
            return this.screenRecord;
        }
        record() {
            let e = s.Tt.getGameRecorderManager();
            e.onError(function (e) {
                console.warn("recorder.onError:", e);
            }), e.onInterruptionBegin(function (e) {
                console.warn("recorder.onInterruptionBegin:", e);
            }), e.onInterruptionEnd(function (e) {
                console.warn("recorder.onInterruptionEnd", e);
            });
        }
        LoadLoginEnd() {
            let e = Ni.openId;
            Cn.DataModule().GetUser().userId = e;
        }
        Login(e = !1) {
            let t = Laya.LocalStorage.getItem("SaveOpenId"), i = this;
            if (null != t && "" != t) return Ni.openId = t, console.log("获取本地openID", Ni.openId),
                void i.LoadLoginEnd();
            s.Tt.login({
                force: e,
                success(e) {
                    console.log(`login 调用成功${e.code} ${e.anonymousCode}`);
                    let t = a.appid, o = e.code;
                    null != o && "" != o && i.net_openID(t, o);
                },
                fail(e) {
                    console.log("login 调用失败");
                }
            });
        }
        net_openID(e, t, i = "") {
            let o = this;
            Cn.NetModule().Request({
                appid: e,
                code: t
            }, "",//https://1416341352848787.cn-shanghai.fc.aliyuncs.com/2016-08-15/proxy/IOG_OpenID.LATEST/TT_GetOpenID/
                this, function (e) {
                    console.log("获取openID", e, e.status, e.data), e && 1 == e.status && (Ni.openId = e.data,
                        Laya.LocalStorage.setItem("SaveOpenId", Ni.openId), Mi.GetOpenIdEnd());
                }, function () {
                    try {
                        if (o.net_openIDTime++, o.net_openIDTime > 3) return;
                        o.net_openID(e, t, i);
                    } catch (e) {
                        e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                        console.log("重试openID错误", e);
                    }
                }, !1);
        }
        OnShow(e) {
            i.Warn("开始显示", e), Ui.fromTTUser;
        }
        static GetfromTTUser() {
            console.warn("GetfromTTUser");
        }
        GetShareKey() { }
        OnHide() {
            i.Warn("隐藏时间", o.SystemTime), Ui.Instance.hideTimestamp = o.SystemTime;
        }
        GetSystem() {
            return this.platformData.system;
        }
        GetSystemInfo() {
            let e = this;
            s.Tt.getSystemInfo({
                success: function (t) {
                    i.Log("设备信息", t), -1 != t.system.indexOf("iOS") && (Ni.IsIos = !0, Ni.IsIosLow = xo.Ios_Ios12DownLow(t.model),
                        Mi.LoadIphoneLevelData()), e.platformData.windowWidth = t.windowWidth, e.platformData.windowHeight = t.windowHeight,
                        e.platformData.screenWidth = t.screenWidth, e.platformData.screenHeight = t.screenHeight,
                        e.platformData.system = t.system, e.platformData.screenRatio = e.platformData.windowHeight / e.platformData.windowWidth,
                        e.platformData.appName = t.appName, i.Warn("屏幕比例", e.platformData.screenRatio, Cn.PlatformModule().GetPlatformData().system),
                        e.ReCreatBanner(), null != e.moregameBtn && e.moregameBtn;
                }
            });
        }
        GetUserInfo(e) {
            console.log("getuser");
            let t = {
                success: function (t) {
                    console.log("返回信息", t), t.authSetting["scope.userInfo"] ? (console.log("已经授权"),
                        s.Tt.getUserInfo({
                            success(t) {
                                console.log("getUserInfo 调用成功", t.userInfo);
                                var i = t.userInfo;
                                Cn.DataModule().GetUser().GetData().icon = i.avatarUrl, Cn.DataModule().GetUser().GetData().name = i.nickName,
                                    Cn.DataModule().GetUser().SaveData(), "" == Cn.DataModule().GetUser().GetData().icon && (Cn.DataModule().GetUser().GetData().icon = r.GetFairyGUI_Icon("Rabbitface_2")),
                                    e.call(this);
                            },
                            fail(e) {
                                console.log("getUserInfo 调用失败", e.errMsg);
                            }
                        })) : Ui.Instance.authorize_userInfo(e);
                },
                fail: function (e) {
                    console.log("error", e);
                }
            };
            s.Tt.getSetting(t);
        }
        authorize_userInfo(e) {
            console.log("开始请求授权");
            let t = {
                scope: "scope.userInfo",
                success: function (t) {
                    s.Tt.getUserInfo({
                        success(t) {
                            console.log("getUserInfo 调用成功", t.userInfo);
                            var i = t.userInfo;
                            Cn.DataModule().GetUser().GetData().icon = i.avatarUrl, Cn.DataModule().GetUser().GetData().name = i.nickName,
                                Cn.DataModule().GetUser().SaveData(), "" == Cn.DataModule().GetUser().GetData().icon && (Cn.DataModule().GetUser().GetData().icon = r.GetFairyGUI_Icon("Rabbitface_2")),
                                e.call(this);
                        },
                        fail(e) {
                            console.log("getUserInfo 调用失败", e.errMsg);
                        }
                    }), console.log("userinfo授权成功", t);
                },
                fail: function (e) {
                    console.log("userinfo授权失败", e), To.ShowTip("授权失败,请手动激活授权"), s.Tt.openSetting({
                        success(e) {
                            console.log(e);
                        },
                        fail(e) {
                            console.log("openSetting 调用失败");
                        }
                    });
                }
            };
            s.Tt.authorize(t);
        }
        GetUserData(e, t) {
            console.log("GetUserData"), s.Tt.getUserInfo({
                success(e) {
                    console.log("getUserInfo 调用成功", e.userInfo);
                    var t = e.userInfo;
                    Cn.DataModule().GetUser().GetData().icon = t.avatarUrl, Cn.DataModule().GetUser().GetData().name = t.nickName,
                        Cn.DataModule().GetUser().SaveData();
                },
                fail(e) {
                    console.log("getUserInfo 调用失败", e.errMsg);
                }
            });
        }
        ReCreatBanner(e = !1) {
            let t = this, o = t.platformData, n = t.platformData.windowHeight - t.platformData.windowWidth / 16 * 9, a = (t.platformData.windowWidth - 300) / 2;
            s.IS_TT_PLATFORM && (this.bannerAd = s.Tt.createBannerAd({
                adUnitId: Ui.Instance.BannerAD,
                style: {
                    left: a,
                    top: n,
                    width: 300
                }
            }), console.warn("create banner"), this.bannerAd.onError(function (e) {
                Ui.Instance.isBannerOut = !0, console.warn("create banner", e);
            }), this.bannerAd.onResize(e => {
                console.log(e.width, e.height), t.bannerAd.style.top = o.windowHeight - e.height,
                    t.bannerAd.style.left = (o.windowWidth - e.width) / 2;
            }), this.bannerAd.onLoad(function (e) {
                let t = 1;
                s.IsIPhoneXScreen && (t = 10), i.Warn("bannerAd.onLoad:", e);
            }));
        }
        BannerAdShow() {
            i.Warn("BannerAdShow"), null != this.bannerAd && this.bannerAd.show().then(() => { }).catch(e => {
                console.warn("banner show fail:" + e.errCode);
            }), this.isBannerShowing = !0;
        }
        BannerAdHide() {
            null != this.bannerAd && this.isBannerShowing && this.bannerAd.hide(), this.isBannerShowing = !1;
        }
        LoadInterstitialAd() {
            let e = this;
            s.Tt.createInterstitialAd && (this.interstitialAd = s.Tt.createInterstitialAd({
                adUnitId: e.InsertAD
            }), this.interstitialAd.load().then(() => {
                this.interstitialAd.show();
            }).catch(e => {
                console.log(e);
            }));
        }
        ShowInterstitialAd() { }
        LoadVideo() {
            try {
                this.rewardedVideoAd1 = s.Tt.createRewardedVideoAd({
                    adUnitId: this.VideoAD
                }), this.rewardedVideoAd1.onClose(this.OnCloseWatchVideo), this.rewardedVideoAd1.onError(function (e) {
                    try {
                        console.warn("video onError:" + JSON.stringify(e)), Laya.SoundManager.setMusicVolume(1),
                            Laya.SoundManager.setSoundVolume(1);
                    } catch (e) { }
                }), this.rewardedVideoAd1.onLoad(function (e) {
                    console.log("video onload:" + JSON.stringify(e));
                });
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.warn("loadvideo err:" + e);
            }
        }
        WatchVideo(e, t) {
            To.ShowShortWait(), this.watchFun = e;
            this.LoadVideoAd1();
        }
        LoadVideoAd1() {
            let e = this;
            console.log("LoadVideoAd1:" + this.rewardedVideoAd1), null != this.rewardedVideoAd1 && this.rewardedVideoAd1.load().then(() => {
                console.warn("load video success"), e.rewardedVideoAd1.show();
            }).catch(t => {
                try {
                    console.warn("loadVIDEOAd1 err:" + t), Laya.timer.once(2e3, e, function () {
                        To.HideShortWait();
                    }), To.ShowTip("暂无视频广告,请稍后再试"), Laya.SoundManager.setMusicVolume(1), Laya.SoundManager.setSoundVolume(1);
                } catch (e) { }
            });
        }
        OnCloseWatchVideo(e) {
            Ui.Instance.ismusicOn && (Laya.SoundManager.setMusicVolume(1), Laya.SoundManager.setSoundVolume(1)),
                e && e.isEnded || void 0 === e ? (null != Ui.Instance.watchFun && Ui.Instance.watchFun.call(this),
                    To.HideShortWait()) : (To.HideShortWait(), null != Ui.Instance.watchFunNO && Ui.Instance.watchFunNO.call(this),
                        Ui.LoadVideoIng = !0, Laya.timer.once(2e3, this, function () {
                            Ui.LoadVideoIng = !1;
                        }));
        }
        CustomerService() {
            s.Tt.openCustomerServiceConversation({});
        }
        VibrateShort() { }
        showTTMoreGameBtn() {
            this.moregameBtn && this.moregameBtn.show();
        }
        hideTTMoreGameBtn() {
            this.moregameBtn && this.moregameBtn.hide();
        }
        crateMoreGaemBtn() {
            const e = s.Tt.createMoreGamesButton({
                type: "image",
                image: "Image/drawerBtn_Image.png",
                style: {
                    left: 1,
                    top: this.platformData.windowHeight / 2,
                    width: 40,
                    height: 50,
                    lineHeight: 40,
                    textColor: "#ffffff",
                    textAlign: "center",
                    fontSize: 16,
                    borderRadius: 4,
                    borderWidth: 0
                },
                appLaunchOptions: window.ttappidList,
                onNavigateToMiniGame(e) {
                    console.log("跳转其他小游戏", e, e.errCode, e.errMsg);
                }
            });
            e.onTap(() => {
                console.log("点击更多游戏");
            }), console.warn("creat moregame btn"), this.moregameBtn = e;
        }
        recordScreen() {
            this.isRecording ? (this.recordScreenEnd(), this.isRecording = !1) : (this.isRecording = !0,
                this.recordScreenStart());
        }
        recordScreenStart() {
            try {
                let e = s.Tt.getGameRecorderManager();
                e.onStart(e => {
                    console.log("录屏开始", e);
                }), e.start({
                    duration: 300
                });
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.warn("recordScreenStart err " + e);
            }
        }
        recordScreenEnd() {
            try {
                let e = this, t = s.Tt.getGameRecorderManager();
                t.onStop(t => {
                    console.log("录屏结束:", t, t.videoPath), e.videoPath = t.videoPath;
                }), t.stop();
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.warn("recordScreenEnd err " + e);
            }
        }
        checkHaveRecord() {
            return "" != this.videoPath;
        }
        shareRecordVideo(e, t) {
            let i = this;
            if ("" == i.videoPath) return console.log("没有视频 分享失败"), i.showToast("没有录屏,不能分享"),
                void (t && t.call(this));
            s.Tt.shareAppMessage({
                channel: "video",
                extra: {
                    videoPath: i.videoPath,
                    videoTopics: [Ui.tips]
                },
                success() {
                    console.log("分享视频成功"), e && e.call(this);
                },
                fail(e) {
                    let o = e.errMsg;
                    console.warn("errMsg:", o), "shareAppMessage:cancel" == o ? setTimeout(function () {
                        t && t.call(this), console.log("分享失败");
                    }, 1e3) : (t && t.call(this), console.log("录屏失败：", o)), console.log("分享录屏失败", e),
                        i.showToast("分享录屏失败");
                }
            });
        }
        showToast(e) {
            s.Tt.showToast({
                title: e,
                icon: "none",
                duration: 2e3,
                success(e) {
                    console.log(`${e}`);
                },
                fail(e) {
                    console.log("showToast调用失败");
                }
            });
        }
        checkIsDouyin(e = !1) {
            let t = s.Tt.getSystemInfoSync();
            return !!(e && t.appName.indexOf("douyin_lite") > -1) || t.appName.indexOf("Douyin") > -1;
        }
        static follow() {
            let e = s.Tt.getSystemInfoSync();
            console.log("sysInfo", e.SDKVersion), s.Tt.openAwemeUserProfile ? s.Tt.openAwemeUserProfile({
                success: function (e) {
                    let t = e.hasFollowed;
                    console.log("hasFollowed:", t), !0 === t && (console.log("关注成功"), Ui.GetfromTTUser());
                },
                fail: function (e) {
                    try {
                        e.errMsg;
                    } catch (e) {
                        e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                        console.log("---follow-try: ", e);
                    }
                    console.log("---- open fail, err: ", e);
                }
            }) : s.Tt.showModal({
                title: "提示",
                content: "当前客户端版本过低，无法使用该功能，请升级客户端或关闭后重启更新。"
            });
        }
        addShortcut(e, t = null) {
            try {
                s.Tt.addShortcut({
                    success: function (t) {
                        console.log("addShortcut ok"), e();
                    },
                    fail: function (e) {
                        console.log("addShortcut fail", e), t();
                    }
                });
            } catch (e) { }
        }
        checkShortcut(e, t = null) {
            try {
                s.Tt.checkShortcut({
                    success: function (i) {
                        console.log("checkShortcut ok", i, i.status.exist), i.status.exist ? t && t() : e && e();
                    },
                    fail: function (e) {
                        console.log("checkShortcut fail", e);
                    }
                });
            } catch (e) { }
        }
    }
    Ui.tips = "一路求升", Ui.ShareTime = 0, Ui.LoadVideoIng = !1, Ui.fromTTUser = !1;
    class Pi extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "TopMessageUI");
        }
        onConstruct() {
            this.m_bg = this.getChildAt(0), this.m_messge = this.getChildAt(1), this.m_g = this.getChildAt(2),
                this.m_TipAni = this.getTransitionAt(0);
        }
    }
    Pi.URL = "ui://lcl1uliguprw3y3gg";
    class Gi extends w {
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(Pi.createInstance()));
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            super.Hide(), this.UnLoad();
        }
        ShowMessage(e) {
            this.view.m_messge.text = e, this.view.m_TipAni.play();
        }
        onUpdate() { }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Gi);
            return e.name = Gi.UIName, t.uiName = Gi.UIName, t.jointOrder = !1, t;
        }
    }
    Gi.UIName = "TopMessageUI";
    class Ti extends ye {
        constructor() {
            super(...arguments), this.isStop = !1, this.leftTime = 0, this.InterstitialAd_IsLoad = !1;
        }
        Init() {
            Ti.Instance = this, window.AndroidPlatform = this, Laya.timer.loop(500, this, this.Login);
        }
        Login() {
            try {
                "" != window.OpenId && (Laya.timer.clear(this, this.Login), Ni.openId = window.OpenId,
                    console.log("设置openID", Ni.openId), Mi.GetOpenIdEnd());
            } catch (e) { }
        }
        OnShow() {
            this.isStop = !1;
            let e = new Date();
            this.leftTime = .001 * (e.getTime() - this.leftTime);
        }
        OnHide() {
            this.isStop = !0;
            let e = new Date();
            this.leftTime = e.getTime(), console.log("onhide::" + this.leftTime);
        }
        WatchVideo(e, t) {
            this.pos = t, this.watchFun = e, console.warn("开启看视频");
            To.ShowShortWait(), window.jsCallNative_VideoStart(t), Cn.UIModule().HideUI(Gi.UIName),
                setTimeout(() => {
                    console.log("超时提示"), "Cannon" != t && "JetPack" != t || Cn.UIModule().HideUI(ni.UIName),
                        To.HideShortWait(), To.ShowTip("暂无视频，请稍后再试");
                }, 4e3);
        }
        LoadVideoSuccess() { }
        onVideoPlaying() { }
        LoadVideoStop() {
            console.log("LoadVideoStop"), To.HideShortWait();
        }
        LoadVideoError() {
            try {
                To.ShowTip("暂无视频，请稍后再试"), To.HideShortWait();
            } catch (e) { }
        }
        PlayVideoError() { }
        OnCloseWatchVideo() {
            To.HideShortWait(), null != Ti.Instance.watchFun && (Ti.Instance.watchFun.call(this),
                Ti.Instance.watchFun = null);
        }
        jsCallNative_setLoginSuccess() {
            window.jsCallNative_setLoginSuccess();
        }
        VibrateShort() {
            window.nativeVibrate(30);
        }
        VibrateLong() {
            window.nativeVibrate(400);
        }
        onInterstitialAdLoaded() {
            this.InterstitialAd_IsLoad = !0;
        }
        onInterstitialAdLoadFail() { }
        CloseInterstitialAd() { }
        BannerAdShow(e = 1) {
            window.jsCallNative_ShowBanner();
        }
        BannerAdHide() {
            window.jsCallNative_HideBanner();
        }
        ShowFlotIconAd(e, t) { }
        HideFlotIconAd() { }
    }
    Ti.isWait = !1;
    class xi extends ye {
        constructor() {
            super(...arguments), this.isStop = !1, this.leftTime = 0, this.pos = "";
        }
        Init() {
            xi.Instance = this, window.IosPlatform = this, Laya.timer.loop(500, this, this.Login);
        }
        Login() {
            try {
                "" != window.OpenId && Laya.timer.clear(this, this.Login);
            } catch (e) { }
        }
        OnShow() {
            this.isStop = !1;
            let e = new Date();
            this.leftTime = .001 * (e.getTime() - this.leftTime);
        }
        OnHide() {
            this.isStop = !0;
            let e = new Date();
            this.leftTime = e.getTime();
        }
        WatchVideo(e, t, i) {
            this.pos = t, this.watchFun = e, this.errorFun = null, console.warn("开启看视频");
            To.ShowShortWait();
            this.errorFun = function () {
                if (i) try {
                    i.grayed = !0;
                } catch (e) {
                    e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                    console.log("设置视频Btn错误", e);
                }
            }, window.jsCallNative_VideoStart(t);
        }
        LoadVideoSuccess() {
            console.log("LoadVideoSuccess 关闭所有声音");
            try {
                Laya.SoundManager.setMusicVolume(0);
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error("关闭音效异常");
            }
        }
        VideoPlaying_ohayoo() { }
        LoadVideoStop() {
            console.log("LoadVideoStop 开启所有声音"), To.HideShortWait();
            try {
                Laya.SoundManager.setMusicVolume(1);
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error("开启音效异常");
            }
        }
        LoadVideoError() {
            this.errorFun && (this.errorFun.call(this), this.errorFun = null), To.HideShortWait();
        }
        PlayVideoError() { }
        OnCloseWatchVideo() {
            To.HideShortWait(), null != xi.Instance.watchFun && (xi.Instance.watchFun.call(this),
                xi.Instance.watchFun = null);
        }
        jsCallNative_setLoginSuccess() {
            window.jsCallNative_setLoginSuccess();
        }
        VibrateShort() {
            window.nativeVibrate(30);
        }
        VibrateLong() {
            window.nativeVibrate(400);
        }
        BannerAdShow(e = 1) {
            window.jsCallNative_ShowBanner();
        }
        BannerAdHide() {
            window.jsCallNative_HideBanner();
        }
        ShowInterstitialAd() {
            window.jsCallNative_ShowInterstitialAd();
        }
    }
    class Di extends ye {
        constructor() {
            super(...arguments), this.jscode = "", this.scene = "", this.hideTimestamp = 0,
                this.useShareCallBack = !1, this.shareOKFun = null, this.shareNOFun = null, this.useFakeShare = !0,
                this.isShareCancel = !1, this.isBannerShowing = !1, this.adHeight = 100, this.bannerAdId = "9f2d911d31c7a1d6cfd65a7bc09524e1",
                this.videoAdId = "cd699b31e828c380536e50bc4704ea28", this.insertscreenAdId = "53752cb1ac96644e2136849541f0351d",
                this.channelId = "", this.net_openIDTime = 0, this.ismusicOn = !0, this.isSV = !1,
                this.isVideoWin = !1, this.nowPos = "default", this.newVideoAdShow = !1, this.videoErr = !1,
                this.shareList = [];
        }
        Init() {
            Di.Instance = this, null == this.lanuchData && (this.lanuchData = s.qq.getLaunchOptionsSync()),
                console.log("qq登录数据", this.lanuchData), s.qq.onShow(this.OnShow), s.qq.onHide(this.OnHide),
                s.qq.updateShareMenu({
                    withShareTicket: !0
                }), s.qq.setKeepScreenOn({
                    keepScreenOn: !0
                }), s.qq.showShareMenu({
                    withShareTicket: !0
                }), s.qq.onShareAppMessage(function () {
                    console.log("onShareAppMessage:");
                    let e = Di.Instance.GetShareData();
                    return {
                        title: e.title,
                        imageUrl: e.imageurl,
                        query: ""
                    };
                }), this.GetSystemInfo(), this.GetlanuchData();
        }
        GetlanuchData() { }
        Login(e = !1) {
            let t = Laya.LocalStorage.getItem("saveOpenId");
            if (console.log("开始登录", t), null != t && "" != t && "NaN" != t) return Ni.openId = t,
                void Mi.GetOpenIdEnd();
            let i = this;
            s.qq.login({
                success(t) {
                    console.log(`login 调用成功${t.code} ${t.anonymousCode}`);
                    let o = a.appid, n = t.code;
                    null != n && "" != n && i.net_openID(o, n, e);
                },
                fail(e) {
                    console.log("login 调用失败");
                }
            });
        }
        net_openID(e, t, i = !1) {
            let o = this;
            Cn.NetModule().Request({
                appid: e,
                code: t
            }, "",//https://ipv6.sh.fcapi.dianli100.com/IOG_OpenID/QQ_GetOpenID
                this, function (e) {
                    console.log("获取openID", e, e.status, e.data), e && 1 == e.status && (Ni.openId = e.data,
                        i && To.HideShortWait(), Mi.GetOpenIdEnd(), console.log("QQ GetLoadConfig"));
                }, function () {
                    try {
                        if (o.net_openIDTime++, o.net_openIDTime > 5) return;
                        o.net_openID(e, t, i);
                    } catch (e) {
                        e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                        console.log("重试openID错误", e);
                    }
                }, !1);
        }
        LoadConfig() { }
        OnShow(e) {
            i.Warn("开始显示", e);
        }
        OnHide() {
            i.Warn("隐藏时间", o.SystemTime);
        }
        GetSystemInfo() {
            s.qq.getSystemInfo({
                success: function (e) {
                    i.Log("设备信息", e), Di.Instance.systemData = e, -1 != e.system.indexOf("iOS") && (Ni.IsIos = !0,
                        Ni.IsIosLow = xo.Ios_Ios12DownLow(e.model), Mi.LoadIphoneLevelData());
                }
            });
        }
        BannerAdShow() { }
        BannerAdHide(e = "") { }
        LoadInterstitialAd() {
            this.interstitialAd = s.qq.createInterstitialAd({
                adUnitId: this.insertscreenAdId
            });
        }
        ShowInterstitialAd() {
            this.interstitialAd && this.interstitialAd.show().catch(e => {
                console.log("ShowInterstitialAd:", e);
            });
        }
        QQ_Authorize_subscribeAppMsg() {
            s.qq.getSetting({
                success(e) {
                    e.authSetting["setting.appMsgSubscribed"] || s.qq.authorize({
                        scope: "setting.appMsgSubscribed",
                        success() {
                            Di.Instance.QQ_subscribeAppMsg();
                        }
                    });
                }
            });
        }
        QQ_subscribeAppMsg() {
            s.qq.subscribeAppMsg({
                tmplIds: ["c585fde09de1c8704e8300901a9df795", "8499c3ef1bab894c34f92748ccbcb3d1"],
                subscribe: !0,
                success(e) {
                    console.log("----subscribeAppMsg----success", e);
                },
                fail(e) {
                    console.log("----subscribeAppMsg----fail", e);
                }
            });
        }
        QQ_Authorize() {
            s.qq.getSetting({
                success(e) {
                    e.authSetting["scope.recentColorSign"] || s.qq.authorize({
                        scope: "scope.recentColorSign",
                        success() {
                            Di.Instance.addRecentColorSign();
                        }
                    });
                }
            });
        }
        addRecentColorSign() {
            s.qq.addRecentColorSign({
                query: "",
                success(e) {
                    console.log("addRecentColorSign success: ", e);
                },
                fail(e) {
                    console.log("addRecentColorSign fail: ", e);
                },
                complete(e) {
                    console.log("addRecentColorSign complete: ", e);
                }
            });
        }
        WatchVideo(e, t, o, n) {
            this.isVideoWin ? i.Log("多次点击视频，判断跳过") : (Di.Instance.nowPos = t, console.warn("开启看视频", t),
                this.watchFun = e, this.watchFunNo = n, To.ShowShortWait(), Laya.SoundManager.setMusicVolume(0),
                Laya.SoundManager.setSoundVolume(0), D.Instance.Report_AD_Video_Play(t), this.newLoadVideo());
        }
        newLoadVideo() {
            let e = this;
            this.videoAd ? this.videoAd.load().then(() => {
                e.videoAd.show();
            }).catch(e => {
                console.error("video_err", e), To.HideShortWait(), Laya.SoundManager.setMusicVolume(1),
                    Laya.SoundManager.setSoundVolume(1), Cn.AudioModule().PlayMusicAgain(), Cn.PlatformModule().PlatformSettingData().UseShare,
                    To.ShowTip("暂无视频广告,请稍后再试");
            }) : (this.videoAd = s.qq.createRewardedVideoAd({
                adUnitId: this.videoAdId
            }), this.videoAd.onClose(this.OnCloseWatchVideo), this.videoAd.onError(function (e) {
                Di.Instance.videoErr || (Di.Instance.videoErr = !0, console.error("video_err", e),
                    To.HideShortWait(), Laya.SoundManager.setMusicVolume(1), Laya.SoundManager.setSoundVolume(1),
                    Cn.AudioModule().PlayMusicAgain(), Cn.PlatformModule().PlatformSettingData().UseShare ? Di.Instance.ShareBase(Di.Instance.watchFun, null) : To.ShowTip("暂无视频广告,请稍后再试"));
            }), this.videoAd.onLoad(function (t) {
                console.log("load成功", t), Di.Instance.newVideoAdShow || (Di.Instance.newVideoAdShow = !0,
                    e.videoAd.show());
            }));
        }
        OnCloseWatchVideo(e) {
            Di.Instance.ismusicOn && (Laya.SoundManager.setMusicVolume(1), Laya.SoundManager.setSoundVolume(1)),
                console.warn("视频回调成功2", e), e && e.isEnded || void 0 === e ? (null != Di.Instance.watchFun && (D.Instance.Report_AD_Video_Reward(Di.Instance.nowPos),
                    Di.Instance.watchFun.call(this)), To.HideShortWait()) : (null != Di.Instance.watchFunNo && Di.Instance.watchFunNo.call(this),
                        To.HideShortWait(), null != Di.Instance.shareNOFun && Di.Instance.shareNOFun.call(this),
                        Di.LoadVideoIng = !0, Laya.timer.once(2e3, this, function () {
                            Di.LoadVideoIng = !1;
                        }));
        }
        GetChanleId() {
            return this.channelId;
        }
        ShareBase(e, t = "", o = null, n = "") {
            let a = this;
            this.isShareCancel = !1, this.useFakeShare && (this.useShareCallBack = !0, this.shareOKFun = e,
                this.shareNOFun = o);
            let r = Di.Instance.GetShareData();
            s.qq.shareAppMessage({
                title: r.title,
                imageUrl: r.imageurl,
                success: e => {
                    i.Warn("分享成功", e);
                },
                fail: e => {
                    i.Warn("分享失败", e);
                },
                cancel: e => {
                    i.Warn("取消分享", e), a.isShareCancel = !0;
                }
            });
        }
        CustomerService() {
            s.qq.openCustomerServiceConversation({});
        }
        VibrateShort() {
            s.qq.vibrateShort();
        }
        GetShareData() {
            let e = ["我卡在这了，存档分享给你，帮帮我", "卡在难关，求你出手相助", "来帮帮我！我卡在这一关", "怎么跳都要挂，帮我操作一下吧"], t = 2;
            null != Cn.PlatformModule().PlatformSettingData().ShareCount && (t = Cn.PlatformModule().PlatformSettingData().ShareCount),
                null != Cn.PlatformModule().PlatformSettingData().ShareList && (e = Cn.PlatformModule().PlatformSettingData().ShareList);
            let i = xo.GetF1_F2RandomValue(1, t), o = {
                imageurl: "3DRes/res/Share" + i + ".jpg",
                imageUrlId: "",
                shareid: i,
                templateId: "",
                title: e[xo.GetF1_F2RandomValue(0, e.length - 1)]
            };
            return console.log("分享数据", o), o;
        }
    }
    Di.LoadVideoIng = !1;
    class bi extends ye {
        constructor() {
            super(...arguments), this.adUnitId_video = "1068478", this.insertAdId = "491641",
                this.windowWidth = 2e3, this.windowHeight = 2e3, this.platformData = new Ce(), this.nowPos = "",
                this.newVideoAdShow = !1, this.videoErr = !1;
        }
        Init() {
            super.Init();
            bi.Instance = this, s.Oppo.setKeepScreenOn({
                keepScreenOn: !0,
                success: function (e) { },
                fail: function () { },
                complete: function () { }
            }), this.GetSystemInfo(), s.Oppo.onShow(this.OnShow), s.Oppo.onHide(this.OnHide);
        }
        OnShow() { }
        Login() {
            try {
                console.log("oppo开始登陆"), s.Oppo.login({
                    success: function (e) {
                        JSON.stringify(e.data), e.data.token;
                        let t = window.qg;
                        console.warn("oppo登录成功", t);
                    },
                    fail: function (e) {
                        console.error("oppo登陆失败", JSON.stringify(e));
                    }
                });
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error("oppo登陆报错", e);
            }
        }
        LoadConfig() { }
        OnHide() { }
        GetSystemInfo() {
            let e = this;
            s.Oppo.getSystemInfo({
                success: function (t) {
                    console.log("设备信息", t), e.windowWidth = t.windowWidth, e.windowHeight = t.windowHeight,
                        e.system = t.system, e.platformData.system = e.system, e.platformData.screenRatio = e.windowHeight / e.windowWidth,
                        console.log("屏幕比例", e.platformData.screenRatio, e.system);
                },
                fail: function () { },
                complete: function () { }
            });
        }
        ShowInterstitialAd() {
            null == this.insertAd && (this.insertAd = s.Oppo.createInterstitialAd({
                adUnitId: bi.Instance.insertAdId
            })), this.insertAd.load().then(() => {
                bi.Instance.insertAd.show();
            }).catch(e => {
                console.log("load fail with:" + e.errCode + "," + e.errMsg);
            });
        }
        isHasShortcutInstalled() {
            s.Oppo.hasShortcutInstalled({
                success: function (e) {
                    0 == e && s.Oppo.installShortcut({
                        success: function (e) { },
                        fail: function (e) { },
                        complete: function () { }
                    });
                },
                fail: function (e) { },
                complete: function () { }
            });
        }
        WatchVideo(e, t, i, o = null) {
            this.nowPos = t, this.watchFun = e, this.watchFunFail = o, console.warn("开启看视频", t),
                To.ShowShortWait(), Laya.SoundManager.setMusicVolume(0), Laya.SoundManager.setSoundVolume(0),
                this.newLoadVideo();
        }
        newLoadVideo() {
            let e = this;
            this.videoAd ? this.videoAd.load().then(() => {
                e.videoAd.show();
            }).catch(e => {
                console.error("video_err", e), To.HideShortWait(), Laya.SoundManager.setMusicVolume(1),
                    Laya.SoundManager.setSoundVolume(1), Cn.AudioModule().PlayMusicAgain(), To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str6"));
            }) : (this.videoAd = s.WX.createRewardedVideoAd({
                adUnitId: this.adUnitId_video
            }), this.videoAd.onClose(this.OnCloseWatchVideo), this.videoAd.onError(function (e) {
                bi.Instance.videoErr || (bi.Instance.videoErr = !0, console.error("video_err", e),
                    To.HideShortWait(), Laya.SoundManager.setMusicVolume(1), Laya.SoundManager.setSoundVolume(1),
                    Cn.AudioModule().PlayMusicAgain(), To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str6")));
            }), this.videoAd.onLoad(function (t) {
                console.log("load成功", t), bi.Instance.newVideoAdShow || (bi.Instance.newVideoAdShow = !0,
                    e.videoAd.show());
            }));
        }
        OnCloseWatchVideo(e) {
            console.log("关闭广告", e), Laya.SoundManager.setMusicVolume(1), Laya.SoundManager.setSoundVolume(1),
                Cn.AudioModule().PlayMusicAgain(), e && e.isEnded ? (null != bi.Instance.watchFun && (i.Warn("视频展示成功给奖励"),
                    bi.Instance.watchFun.call(this), bi.Instance.watchFun = null), To.HideShortWait()) : (null != bi.Instance.watchFunFail && (bi.Instance.watchFunFail.call(this),
                        bi.Instance.watchFunFail = null), To.HideShortWait());
        }
        VibrateShort() { }
        VibrateLong() {
            s.Oppo.vibrateLong();
        }
    }
    class Ri extends ye {
        constructor() {
            super(...arguments), this.adUnitId_video = "591704", this.insertAdId = "491641",
                this.windowWidth = 2e3, this.windowHeight = 2e3, this.platformData = new Ce(), this.nowPos = "",
                this.newVideoAdShow = !1, this.videoErr = !1;
        }
        Init() {
            super.Init();
            Ri.Instance = this, qg.setKeepScreenOn({
                keepScreenOn: !0,
                success: function (e) { },
                fail: function () { },
                complete: function () { }
            }), this.GetSystemInfo(), qg.onShow(this.OnShow), qg.onHide(this.OnHide);
        }
        OnShow() { }
        Login() { }
        LoadConfig() { }
        OnHide() { }
        GetSystemInfo() {
            let e = this;
            qg.getSystemInfo({
                success: function (t) {
                    console.log("设备信息", t), e.windowWidth = t.windowWidth, e.windowHeight = t.windowHeight,
                        e.system = t.system, e.platformData.system = e.system, e.platformData.screenRatio = e.windowHeight / e.windowWidth,
                        console.log("屏幕比例", e.platformData.screenRatio, e.system);
                },
                fail: function () { },
                complete: function () { }
            });
        }
        ShowInterstitialAd() {
            null == this.insertAd && (this.insertAd = qg.createInsertAd({
                adUnitId: Ri.Instance.insertAdId
            })), this.insertAd.load().then(() => {
                Ri.Instance.insertAd.show();
            }).catch(e => {
                console.log("load fail with:" + e.errCode + "," + e.errMsg);
            });
        }
        isHasShortcutInstalled() { }
        WatchVideo(e, t, i, o = null) {
            this.nowPos = t, this.watchFun = e, this.watchFunFail = o, console.warn("开启看视频", t),
                To.ShowShortWait(), Laya.SoundManager.setMusicVolume(0), Laya.SoundManager.setSoundVolume(0),
                this.newLoadVideo();
        }
        newLoadVideo() {
            let e = this;
            this.videoAd ? this.videoAd.load().then(() => {
                e.videoAd.show();
            }).catch(e => {
                console.error("video_err", e), To.HideShortWait(), Laya.SoundManager.setMusicVolume(1),
                    Laya.SoundManager.setSoundVolume(1), Cn.AudioModule().PlayMusicAgain(), To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str6"));
            }) : (this.videoAd = s.WX.createRewardedVideoAd({
                adUnitId: this.adUnitId_video
            }), this.videoAd.onClose(this.OnCloseWatchVideo), this.videoAd.onError(function (e) {
                Ri.Instance.videoErr || (Ri.Instance.videoErr = !0, console.error("video_err", e),
                    To.HideShortWait(), Laya.SoundManager.setMusicVolume(1), Laya.SoundManager.setSoundVolume(1),
                    Cn.AudioModule().PlayMusicAgain(), To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str6")));
            }), this.videoAd.onLoad(function (t) {
                console.log("load成功", t), Ri.Instance.newVideoAdShow || (Ri.Instance.newVideoAdShow = !0,
                    e.videoAd.show());
            }));
        }
        OnCloseWatchVideo(e) {
            console.log("关闭广告", e), Laya.SoundManager.setMusicVolume(1), Laya.SoundManager.setSoundVolume(1),
                Cn.AudioModule().PlayMusicAgain(), e && e.isEnded ? (null != Ri.Instance.watchFun && (i.Warn("视频展示成功给奖励"),
                    Ri.Instance.watchFun.call(this), Ri.Instance.watchFun = null), To.HideShortWait()) : (null != Ri.Instance.watchFunFail && (Ri.Instance.watchFunFail.call(this),
                        Ri.Instance.watchFunFail = null), To.HideShortWait());
        }
        VibrateShort() { }
        VibrateLong() { }
    }
    class Ni extends l {
        constructor() {
            super(...arguments), this.ModuleName = "平台模块", this.isLoadConfigOk = !1, this.useBanner = !0,
                this.chinaState = "", this.oldUI = "", this.bannerDelayTime = 0, this.offSetScale = 1;
        }
        Init() {
            switch (Ni.Instance = this, super.Init(), a.Platform) {
                // case s.WECHAT:
                //     this.platform = new Ai();
                //     break;

                // case s.QQ:
                //     this.platform = new Di();
                //     break;

                // case s.OPPO:
                //     this.platform = new bi();
                //     break;

                // case s.VIVO:
                //     this.platform = new Ri();
                //     break;

                // case s.TT:
                //     this.platform = new Ui();
                //     break;

                // case s.ANDROID:
                //     this.platform = new Ti();
                //     break;

                // case s.IOS:
                //     this.platform = new xi();
            }
            console.warn("platform:" + a.Platform + " isWebTest:" + a.IsInWebTest),
                a.IsInWebTest && (Mi.LoadIphoneLevelData(),
                    this.platform = null), this.platform && this.platform.Init(), this.InitOver(), Laya.timer.frameLoop(1, this, this.update);
        }
        LoadConfig() {
            null != this.platform && this.platform.LoadConfig(), a.IsInWebTest && (this.PlatformSettingData().UseShare = !0,
                this.isLoadConfigOk = !0);
        }
        LoadSubPack(e, t, i, o = null, n = null) {
            if (console.log("加载子包" + e), a.IsInWebTest) return void i.call(t);
            if (a.Platform == s.FBINSTANT) return void i.call(t);
            if (a.Platform == s.TT) return void i.call(t);
            if (a.Platform == s.ANDROID) return void i.call(t);
            if (a.Platform == s.IOS) return void i.call(t);
            if (a.Platform == s.KUAISHOU) return void i.call(t);
            let r;
            a.Platform == s.OPPO ? (console.log("开始加载子包" + e), r = window.qg.loadSubpackage({
                name: e,
                success: function () {
                    console.log("子包加载成功"), i.call(t);
                },
                fail: function (e) {
                    console.log("子包加载失败" + JSON.stringify(e)), null != o && o.call(t);
                },
                complete: function (e) {
                    console.log("子包加载完成" + e);
                }
            })) : a.Platform == s.VIVO ? (console.log("开始加载子包OO" + e), r = qg.loadSubpackage({
                name: e,
                success: function (e) {
                    console.log("子包加载成功" + e), i.call(t);
                },
                fail: function (e) {
                    console.log("子包加载失败" + JSON.stringify(e)), null != o && o.call(t);
                },
                complete: function (e) { }
            })) : a.Platform == s.WECHAT ? r = s.WX.loadSubpackage({
                name: e,
                success: function (e) {
                    i.call(t), console.log("子包加载成功");
                },
                fail: function (e) {
                    null != o && o.call(t), console.log("子包加载失败");
                }
            }) : a.Platform == s.QQ && (r = s.qq.loadSubpackage({
                name: e,
                success: function (e) {
                    i.call(t), console.log("子包加载成功");
                },
                fail: function (e) {
                    null != o && o.call(t), console.log("子包加载失败");
                }
            })), null != r && r.onProgressUpdate(e => {
                null != n && n.call(t, e.progress), console.log("下载进度", e.progress);
            });
        }
        GetPlatformData() {
            return this.platform ? this.platform.platformData : null;
        }
        ShowInterstitialAd() {
            this.platform && this.platform.ShowInterstitialAd();
        }
        BannerAdShow(e) {
            console.log("显示" + e), this.platform && this.platform.BannerAdShow(e);
        }
        BannerAdHide() {
            this.platform && this.platform.BannerAdHide();
        }
        WatchVideo(e, t, i = null, o = null) {
            console.log("调用看视频" + t + " "), this.platform ? this.platform.WatchVideo(e, t, i, o) : e.call(this);
        }
        ShareBase(e, t, i = null) {
            console.log("调用分享"), a.IsInWebTest ? null != e && e.call(this) : this.platform && this.platform.ShareBase(e, t, i);
        }
        VibrateShort() {
            Cn.AudioModule().isVibratesOn && this.platform && this.platform.VibrateShort();
        }
        VibrateLong() {
            Cn.AudioModule().isVibratesOn && (s.IS_WECHAT_PLATFORM && s.WX.vibrateLong(), a.Platform != s.ANDROID && a.Platform != s.IOS && a.Platform != s.OPPO && a.Platform != s.VIVO || this.platform && this.platform.VibrateLong());
        }
        update() {
            this.useBanner && this.BannerDel();
        }
        UseBanner() {
            this.useBanner = !0;
        }
        BannerDel(e = !1, t = 1) {
            if (e && (this.oldUI = ""), this.oldUI != Cn.UIModule().GetNowTopUIName()) {
                this.offSetScale = 1, this.bannerDelayTime = 0, 1 != t && (this.offSetScale = t),
                    this.oldUI = Cn.UIModule().GetNowTopUIName(), console.log("新ui" + this.oldUI);
                let e = Cn.DataModule().GetLocal().platform.GetBannerType(this.oldUI);
                console.error("BannerDel", e, this.oldUI), 0 == e ? this.BannerAdHide() : this.BannerAdShow(this.offSetScale);

                // if (this.oldUI == "GameOverUI") {
                //     YYGGames.gameBanner.visible = false;
                //     console.error(" YYGGames.gameBanner.visible:" + YYGGames.gameBanner.visible);
                // }
            }
        }
        PlatformSettingData() {
            return Cn.DataModule().GetPlatform().PlatformData;
        }
        recordScreenStart() {
            a.Platform != s.TT && a.Platform != s.KUAISHOU || this.platform && this.platform.recordScreenStart();
        }
        recordScreenEnd() {
            a.Platform != s.TT && a.Platform != s.KUAISHOU || this.platform && this.platform.recordScreenEnd();
        }
    }
    Ni.openId = "", Ni.isNewPlayer = !1, Ni.saveId = "", Ni.isLoad1v1 = !1, Ni.isSaveLoad = !1,
        Ni.isNew = !1, Ni.uuid = -1, Ni.loginDataEnd = !1, Ni.userData_saveData = "", Ni.IsIos = !1,
        Ni.IsIosLow = !1, Ni.farPlane = 3e4;
    class Mi {
        static GetTime() {
            o.SetSystemTime(new Date().getTime());
        }
        static IsZc() {
            return a.Platform == s.QQ || a.Platform == s.OPPO || a.Platform == s.VIVO || "233" == window.ProjectSubCode;
        }
        static GameBattleStart() {
            if (a.IsInWebTest) return;
            Cn.DataModule().GetUser().GetData();
        }
        static GameBattleEnd(e) {
            a.IsInWebTest;
        }
        static GetOpenIdEnd() {
            a.IsInWebTest || (Mi.UserDateEnd && Mi.EndOpenIdAndUserData(), Laya.LocalStorage.setItem("saveOpenId", Ni.openId),
                a.Platform == s.WECHAT && (D.Instance.InitUserInfo(Ni.openId), we.Instance.SetUserID(Ni.openId),
                    this.GetSaveUserData()));
        }
        static GetSaveUserData() {
            console.log("读取玩家数据请求"), Mi.IsSetSave && (Mi.IsSetSaveEnd = !0);
        }
        static LoadIphoneLevelData() {
            Ni.IsIos ? (Laya.stage.useRetinalCanvas = !1, Ni.IsIosLow ? (a.AIPlayerNum = 0,
                Ni.farPlane = 110) : (a.AIPlayerNum = 0, Ni.farPlane = 130), a.AutoRecord = !1,
                window.isOnActive = !1) : Ni.farPlane = 300;
        }
        static EndOpenIdAndUserData() { }
        static UpNetData() { }
        static SetUserDataLoadEnd() {
            "" != Ni.openId && Mi.EndOpenIdAndUserData(), Cn.DataModule().GetUser().GetData().loginTimes += 1,
                null == Cn.DataModule().GetUser().GetData().birthday && (Cn.DataModule().GetUser().GetData().birthday = xo.GetNewTime()),
                null == Cn.DataModule().GetUser().GetData().HeightRecord && (Cn.DataModule().GetUser().GetData().HeightRecord = 0),
                null == Cn.DataModule().GetUser().GetData().HeightRecordRank && (Cn.DataModule().GetUser().GetData().HeightRecordRank = 0),
                null == Cn.DataModule().GetUser().GetSaveKey("GetHeightbobx") && Cn.DataModule().GetUser().AddSaveKey("GetHeightbobx", "", 0),
                null == Cn.DataModule().GetUser().GetData().HaveSignBoxNum && (Cn.DataModule().GetUser().GetData().HaveSignBoxNum = 0),
                null == Cn.DataModule().GetUser().GetSaveKey("GetSignbobx") && Cn.DataModule().GetUser().AddSaveKey("GetSignbobx", "", 0),
                Mi.UserDateEnd = !0, Mi.UserTomorrowRefresh(), Cn.DataModule().GetUser().SaveData(),
                s.IS_WECHAT_PLATFORM && (Ai.Instance.LoadWxSave(), Ai.Instance.LoadHight1v1());
        }
        static UserTomorrowRefresh() {
            let e = "", t = Cn.DataModule().GetUser().GetData().nowTime;
            if (t) {
                let i = new Date();
                i.setTime(t);
                let o = i.getDate(), n = i.getMonth();
                e = i.getFullYear() + "_" + n + "_" + o;
            }
            let i = new Date();
            i.setTime(o.SystemTime);
            let n = i.getDate(), s = i.getMonth(), a = i.getFullYear() + "_" + s + "_" + n;
            if (console.log("跨天猫" + e, a), e != a) {
                Cn.DataModule().GetUser().GetData().nowTime = o.SystemTime, Cn.DataModule().GetUser().AddSaveKey("userDayGoTime", "", 0),
                    Cn.DataModule().GetUser().AddSaveKey("userDayWinTime", "", 0), Cn.DataModule().GetUser().AddSaveKey(y.LevelStar, "false"),
                    Cn.DataModule().GetUser().AddSaveKey("Area_all", "", xo.GetF1_F2RandomValue(5e4, 7e4)),
                    Cn.DataModule().GetUser().AddSaveKey("GetHeightbobx", "", 0), Cn.DataModule().GetUser().AddSaveKey("GetSignbobx", "", 0);
            }
            Cn.DataModule().GetUser().SaveData();
        }
        static AddOnlineTime(e) {
            a.isTestLog && console.log("统计在线时间", e);
            try {
                if (!Cn.DataModule().GetUser().GetData()) return;
                if (Cn.DataModule().GetUser().GetData().gameTime += e, Cn.DataModule().GetUser().SaveData(),
                    a.IsInWebTest || "" == Ni.openId) return;
                a.Platform == s.WECHAT && _e.Instance.IoGameSDK_up();
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.log("时长", e);
            }
        }
        static CoverUI_Show() {
            a.IsInWebTest || a.Platform == s.WECHAT && a.Platform == s.WECHAT && Ai.Instance.CreateGameLoopBtn();
        }
        static CoverUI_Hide() {
            a.IsInWebTest || a.Platform == s.WECHAT && Ai.Instance.GameLoopBtnHide();
        }
        static CoverUI_update() {
            if (!a.IsInWebTest && a.Platform == s.WECHAT) {
                Cn.UIModule().GetNowTopUIName() == so.UIName ? Ai.Instance.GameLoopBtnShow() : Ai.Instance.GameLoopBtnHide();
            }
        }
        static TomorrowRefresh() {
            a.IsInWebTest;
        }
        static ModuleLoadOver() {
            a.IsInWebTest || (a.Platform == s.WECHAT && Ai.Instance.Login(), a.Platform == s.TT && Ui.Instance.Login());
        }
    }
    Mi.UserDateEnd = !1, Mi.IsSetSave = !1, Mi.IsSetSaveEnd = !1;
    class ki extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "AuthorizationInterfaceUI");
        }
        onConstruct() {
            this.m_c1 = this.getControllerAt(0), this.m_bg = this.getChildAt(0), this.m_n20 = this.getChildAt(1),
                this.m_n40 = this.getChildAt(2), this.m_n41 = this.getChildAt(3), this.m_n46 = this.getChildAt(4),
                this.m_confirmBtn = this.getChildAt(5), this.m_dropOutBtn = this.getChildAt(6),
                this.m_confirmBtn1 = this.getChildAt(7), this.m_btn2 = this.getChildAt(8), this.m_btn1 = this.getChildAt(9),
                this.m_btn_tick = this.getChildAt(10), this.m_n33 = this.getChildAt(11), this.m_btn22 = this.getChildAt(12),
                this.m_btn11 = this.getChildAt(13), this.m_n38 = this.getChildAt(14), this.m_n1 = this.getChildAt(15),
                this.m_n44 = this.getChildAt(16), this.m_com_qq = this.getChildAt(17), this.m_confirmBtn2 = this.getChildAt(18),
                this.m_n24 = this.getChildAt(19), this.m_xieyi = this.getChildAt(20), this.m_n25 = this.getChildAt(21),
                this.m_n45 = this.getChildAt(22), this.m_n26 = this.getChildAt(23), this.m_confirmBtn3 = this.getChildAt(24),
                this.m_n28 = this.getChildAt(25), this.m_fuwu = this.getChildAt(26);
        }
    }
    ki.URL = "ui://lcl1uligfn8h13y47e";
    class Oi extends w {
        constructor() {
            super(...arguments), this.isOne = !0, this.isA = !0, this.isTongYi = !1;
        }
        Load() {
            if (null == this.view) {
                this.view = this.CreatFGUIViewByView(ki.createInstance());
                let e = this;
                e.SetTongYi(), this.view.m_confirmBtn.onClick(this, function () {
                    e.isA ? e.isTongYi ? (e.Hide(), Laya.LocalStorage.setItem("Authorization", "1")) : To.ShowCheckDialog("还未勾选同意隐私政策按钮", this, function () { }) : e.Hide();
                }), this.view.m_confirmBtn1.onClick(this, function () {
                    e.Hide();
                }), this.view.m_btn_tick.onClick(this, function () {
                    e.isTongYi = !e.isTongYi, e.SetTongYi();
                }), this.view.m_btn1.onClick(this, function () {
                    e.SetZcShow(!0);
                }), this.view.m_btn2.onClick(this, function () {
                    e.SetXyShow(!0);
                }), this.view.m_btn11.onClick(this, function () {
                    e.SetZcShow(!0);
                }), this.view.m_btn22.onClick(this, function () {
                    e.SetXyShow(!0);
                }), this.view.m_confirmBtn2.onClick(this, function () {
                    e.SetZcShow(!1);
                }), this.view.m_confirmBtn3.onClick(this, function () {
                    e.SetXyShow(!1);
                }), this.view.m_dropOutBtn.onClick(this, function () {
                    a.Platform == s.OPPO ? qg.exitApplication({}) : a.Platform == s.QQ ? s.qq.exitMiniProgram() : window.exitGame();
                });
            }
            this.SetLoadInfo();
        }
        SetTongYi() {
            this.view.m_btn_tick.m_tick.visible = this.isTongYi;
        }
        SetZcShow(e) {
            this.view.m_xieyi.visible = e;
        }
        SetXyShow(e) {
            this.view.m_fuwu.visible = e;
        }
        SetLoadInfo() {
            this.isOne ? this.isOne = !1 : this.view.m_c1.setSelectedIndex(1);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            super.Hide(), this.UnLoad();
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Oi);
            return e.name = Oi.UIName, t.uiName = Oi.UIName, t;
        }
    }
    Oi.UIName = "AuthorizationInterfaceUI";
    class Ei extends w {
        constructor() {
            super(...arguments), this.gmTime = 0, this.IsAudio = !0, this.IsVibrates = !0;
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(v.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.gmTime = 0, this.SetLoadInfo();
        }
        LoadImage() { }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_btn_music, this, this.Om_btn_music),
                To.OnClick(this.view.m_btn_shake, this, this.Om_btn_shake), To.OnClick(this.view.m_btn_cover, this, this.m_btn_cover),
                To.OnClick(this.view.m_btn_go, this, this.m_btn_go), Mi.IsZc() && (this.view.m_btn_zc.visible = !0,
                    To.OnClick(this.view.m_btn_zc, this, this.Om_btn_zc));
        }
        m_btn_cover() { }
        m_btn_go() {
            Cn.UIModule().HideUI(Ei.UIName);
        }
        m_btn_gm() {
            this.gmTime++, this.gmTime >= 10 && (a.IsGM = !0, Cn.UIModule().ShowUI(qt.UIName));
        }
        Om_btn_zc() {
            Mi.IsZc() && (Cn.UIModule().GetUI(Oi.UIName).isOne = !1, Cn.UIModule().ShowUI(Oi.UIName));
        }
        Om_btn_music() {
            this.IsAudio = !this.IsAudio, A.Instance.SetSound(this.IsAudio), A.Instance.SetMusic(this.IsAudio),
                this.SetBtnInfo();
        }
        Om_btn_shake() {
            this.IsVibrates = !this.IsVibrates, A.Instance.SetVibrates(this.IsVibrates), this.SetBtnInfo();
        }
        SetBtnInfo() {
            this.IsAudio ? (this.view.m_btn_music.m_c_type.setSelectedIndex(0), this.view.m_c_type_music.setSelectedIndex(0)) : (this.view.m_btn_music.m_c_type.setSelectedIndex(1),
                this.view.m_c_type_music.setSelectedIndex(1)), this.IsVibrates ? (this.view.m_c_type_shake.setSelectedIndex(0),
                    this.view.m_btn_shake.m_c_type.setSelectedIndex(0)) : (this.view.m_c_type_shake.setSelectedIndex(1),
                        this.view.m_btn_shake.m_c_type.setSelectedIndex(1));
        }
        SetLoadInfo() {
            this.IsAudio = "true" == localStorage.getItem("Music"), this.SetBtnInfo();
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(Ei.UIName);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            YYGGames.gameBox.visible = false;
            console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
            super.Show(), this.Load();
        }
        Hide() {
            YYGGames.gameBox.visible = true;
            console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() { }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Ei);
            return e.name = Ei.UIName, t.uiName = Ei.UIName, t;
        }
    }
    Ei.UIName = "SetUI";
    class Bi extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "SkinUI");
        }
        onConstruct() {
            this.m_c_type = this.getControllerAt(0), this.m_c_sell = this.getControllerAt(1),
                this.m_c1 = this.getControllerAt(2), this.m_Bg = this.getChildAt(0), this.m_n1 = this.getChildAt(1),
                this.m_n7 = this.getChildAt(2), this.m_n79 = this.getChildAt(3), this.m_n81 = this.getChildAt(4),
                this.m_n9 = this.getChildAt(5), this.m_btn_close = this.getChildAt(6), this.m_n78 = this.getChildAt(7),
                this.m_n6 = this.getChildAt(8), this.m_n80 = this.getChildAt(9), this.m_n83 = this.getChildAt(10),
                this.m_text_condition = this.getChildAt(11), this.m_SkinShowList = this.getChildAt(12),
                this.m_SkinPropList = this.getChildAt(13), this.m_n26 = this.getChildAt(14), this.m_text_name = this.getChildAt(15),
                this.m_text_SkinInfo = this.getChildAt(16), this.m_text_Skinprop = this.getChildAt(17),
                this.m_SkinBtnList = this.getChildAt(18), this.m_n61 = this.getChildAt(19), this.m_n32 = this.getChildAt(20),
                this.m_text_SkinDebris = this.getChildAt(21), this.m_n33 = this.getChildAt(22),
                this.m_text_SkinLv = this.getChildAt(23), this.m_n15 = this.getChildAt(24), this.m_n53 = this.getChildAt(25),
                this.m_n54 = this.getChildAt(26), this.m_n55 = this.getChildAt(27), this.m_n56 = this.getChildAt(28),
                this.m_n57 = this.getChildAt(29), this.m_n69 = this.getChildAt(30), this.m_n58 = this.getChildAt(31),
                this.m_n72 = this.getChildAt(32), this.m_n84 = this.getChildAt(33), this.m_n70 = this.getChildAt(34),
                this.m_btn_sellYes = this.getChildAt(35), this.m_btn_sellNo = this.getChildAt(36),
                this.m_n75 = this.getChildAt(37), this.m_n77 = this.getChildAt(39);
        }
    }
    Bi.URL = "ui://lcl1uligpy0n3y3lf";
    class Vi extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_ISuse");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_n6 = this.getChildAt(1);
        }
    }
    Vi.URL = "ui://lcl1uligf4af3y3tf";
    class Hi extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_compound");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_c1 = this.getControllerAt(1), this.m_n5 = this.getChildAt(0),
                this.m_n8 = this.getChildAt(1), this.m_n9 = this.getChildAt(2), this.m_n10 = this.getChildAt(3);
        }
    }
    Hi.URL = "ui://lcl1ulig98v33y3ty";
    class Fi extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_use");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_n6 = this.getChildAt(1);
        }
    }
    Fi.URL = "ui://lcl1uligf4af3y3te";
    class Wi extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Skin_Btn_GetSkin");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_c1 = this.getControllerAt(1), this.m_c2 = this.getControllerAt(2),
                this.m_n10 = this.getChildAt(0), this.m_n6 = this.getChildAt(1), this.m_n8 = this.getChildAt(2),
                this.m_n11 = this.getChildAt(3), this.m_n12 = this.getChildAt(4), this.m_n13 = this.getChildAt(5);
        }
    }
    Wi.URL = "ui://lcl1uligsoot3y3vl";
    class zi extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Skin_Btn_Sell");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_c1 = this.getControllerAt(1), this.m_n15 = this.getChildAt(0),
                this.m_text_count = this.getChildAt(1), this.m_text_c111 = this.getChildAt(2), this.m_n12 = this.getChildAt(3),
                this.m_n16 = this.getChildAt(4);
        }
    }
    zi.URL = "ui://lcl1uligsoot3y3vm";
    class ji extends w {
        constructor() {
            super(...arguments), this.BtnList = [];
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(Bi.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.SetLoadInfo(), this.Create3DSkinShowBg();
        }
        LoadImage() { }
        SetLoadInfo() {
            let e = Cn.DataModule().GetUser().GetData();
            this.nowData = Cn.DataModule().GetUser().GetItemList_TypeAndUuidItem(C.Hero, e.skinUId),
                this.List = Cn.DataModule().GetUser().GetSkinList(), this.List = this.SortList(this.List);
            let t = Cn.DataModule().GetUser().GetDSkinList();
            t = this.SortList(t), this.List = this.List.concat(t), this.List_Refresh(), this.ChooseSkin = this.nowData,
                this.UpdateBtn(), this.view.m_text_name.text = Cn.DataModule().GetLz().GetText(this.nowData.id + "_Name");
        }
        SortList(e) {
            let t = [];
            function randomsort(e, t) {
                return t.rare - e.rare;
            }
            var i = e;
            return i.sort(randomsort), t = i.sort(randomsort);
        }
        List_Refresh() {
            this.view.m_SkinShowList.itemRenderer = Laya.Handler.create(this, this.onRenderItem, null, !1),
                this.view.m_SkinShowList.numItems = this.List.length, this.view.m_SkinShowList.on(fairygui.Events.CLICK_ITEM, this, this.On_Item);
        }
        onRenderItem(e, t) {
            let i = this.List[e], o = r.GetSkinIcon(i.id), n = Cn.DataModule().GetLocal().Hero.Get(i.id);
            t.m_n8.m_load_icon.url = o, t.m_n8.m_load_icon.color = xo.RareColor0, t.m_n8.m_load_icon.alpha = 1,
                t.m_n8.m_load_rare.url = r.GetFairyGUI_Icon("RareBg" + n.Rare), i.uuid == Cn.DataModule().GetUser().GetData().skinUId ? t.m_n8.m_c_SkinState.setSelectedIndex(2) : t.m_n8.m_c_SkinState.setSelectedIndex(1),
                i.type == C.SkinDebris ? (t.m_n8.m_c_isD.setSelectedIndex(1), t.m_n8.m_text_count.text = "x" + i.count) : t.m_n8.m_c_isD.setSelectedIndex(0);
            let s = !1;
            this.nowData.uuid == i.uuid && this.nowData.id == i.id && (s = !0), s ? t.m_n8.m_c_ing.setSelectedIndex(1) : t.m_n8.m_c_ing.setSelectedIndex(0);
        }
        On_Item(e) {
            this.nowObj = e;
            let t = this.view.m_SkinShowList.getChildIndex(e), i = this.List[t];
            this.ChooseSkin = i, this.nowData = i;
            let o = !1;
            if (this.view.m_SkinBtnList.removeChildren(), this.BtnList = [], this.view.m_text_name.text = Cn.DataModule().GetLz().GetText(this.nowData.id + "_Name"),
                i.type == C.SkinDebris) {
                this.view.m_c_type.setSelectedIndex(1);
                var n = Hi.createInstance(), s = Wi.createInstance();
                let e = !1;
                this.view.m_SkinBtnList.addChild(s), this.view.m_SkinBtnList.addChild(n), this.BtnList.push(6),
                    this.BtnList.push(7), (e = Cn.DataModule().GetLocal().Hero.GetSkinDebrisIsBuy(i)) ? (n.touchable = !0,
                        n.m_c1.setSelectedIndex(0)) : (n.touchable = !1, n.m_c1.setSelectedIndex(1));
                let t = Cn.DataModule().GetLocal().Hero.Get(i.id).NeedSkinDebris;
                this.view.m_text_SkinDebris.text = i.count + "/" + t, i.count >= t / 2 ? (s.touchable = !0,
                    s.m_c2.setSelectedIndex(0)) : (s.touchable = !1, s.m_c2.setSelectedIndex(1));
            } else {
                var a = Vi.createInstance(), r = Fi.createInstance();
                if (this.view.m_c_type.setSelectedIndex(0), i.uuid == Cn.DataModule().GetUser().GetData().skinUId) this.view.m_SkinBtnList.addChild(a),
                    this.BtnList.push(5), o = !0; else {
                    this.view.m_SkinBtnList.addChild(r), this.BtnList.push(4);
                    var l = zi.createInstance();
                    this.view.m_SkinBtnList.addChild(l), this.BtnList.push(8);
                    let e = Cn.DataModule().GetLocal().gameRule.GetSellSkinCoin(this.nowData.rare);
                    l.m_text_count.text = e.toString();
                }
            }
            this.UpdateInfo(i), this.List_Refresh(), this.List_Refresh2(this.BtnList.length);
        }
        List_Refresh2(e) {
            this.view.m_SkinBtnList.itemRenderer = Laya.Handler.create(this, this.onRenderItem2, null, !1),
                this.view.m_SkinBtnList.numItems = e, this.view.m_SkinBtnList.on(fairygui.Events.CLICK_ITEM, this, this.On_Item2);
        }
        onRenderItem2(e, t) { }
        On_Item2(e) {
            this.ChooseSkin;
            let t = this.view.m_SkinBtnList.getChildIndex(e);
            if (7 == this.BtnList[t]) {
                let e = this;
                YYGGames.showReward(() => {
                    To.GetRewardBtnFun(function () {
                        e.BuySkinDebris(e.nowData), e.On_Item(e.nowObj), e.SetLoadInfo();
                    }, u.compound);
                })
            }
            if (6 == this.BtnList[t]) {
                let e = this;
                YYGGames.showReward(() => {
                    To.GetRewardBtnFun(function () {
                        let t = xo.GetF1_F2RandomValue(1, 3), i = C.SkinDebris + "_" + e.nowData.id + "_" + t;
                        Ii.ItemDataKey_GetAndShow([i], 0), e.On_Item(e.nowObj);
                    }, u.GetSkinDebris);
                })
            }
            4 == this.BtnList[t] && this.Choose(this.nowData), 5 != this.BtnList[t] && (8 == this.BtnList[t] && this.view.m_c_sell.setSelectedIndex(1),
                this.List_Refresh());
        }
        SellSkin() {
            this.view.m_c_sell.setSelectedIndex(0);
            let e = Cn.DataModule().GetLocal().gameRule.GetSellSkinCoin(this.nowData.rare), t = C.Coin + "_" + e;
            Ii.ItemDataKey_GetAndShow([t], 2), Cn.DataModule().GetUser().Hero_RemoveHero(this.nowData);
            let i = Cn.DataModule().GetUser().GetData();
            this.nowData = Cn.DataModule().GetUser().GetItemList_TypeAndUuidItem(C.Hero, i.skinUId),
                this.SetLoadInfo();
        }
        BuySkinDebris(e) {
            let t = Cn.DataModule().GetLocal().Hero.Get(e.id);
            Cn.DataModule().GetUser().UseItem(e, t.NeedSkinDebris);
            let i = C.Hero + "_" + e.id;
            Ii.ItemDataKey_GetAndShow([i], 0), this.view.m_text_SkinDebris.text = e.count + "/" + Cn.DataModule().GetLocal().Hero.Get(e.id).NeedSkinDebris,
                this.UpdateInfo(e), this.List_Refresh(), this.List_Refresh2(this.BtnList.length),
                this.UpdateBtn();
        }
        Choose(e) {
            Cn.DataModule().GetUser().SetSkin(e.uuid), this.List_Refresh(), this.UpdateBtn();
        }
        UpdateInfo(e) {
            let t = Cn.DataModule().GetLocal().Hero.Get(e.id);
            if (this.Create3DSkinShow(), this.view.m_text_condition.text = Cn.DataModule().GetLz().GetText("Other_Str1") + ": " + t.ConditionS,
                e.type == C.SkinDebris) this.view.m_text_Skinprop.text = Cn.DataModule().GetLz().GetText("Other_Str2"),
                    this.view.m_text_Skinprop.color = "#9cff00", this.view.m_text_SkinInfo.text = Cn.DataModule().GetLz().GetText(t.ID + "_Info"),
                    this.view.m_text_SkinLv.text = ""; else {
                this.view.m_text_Skinprop.color = "#FFFFCC", this.view.m_text_Skinprop.text = Cn.DataModule().GetLz().GetText("WearValue") + ": " + Number(e.level).toFixed(2);
                let i = yi.GetSkinLv(e.level);
                this.view.m_text_SkinLv.text = yi.GetSkinLvName(i), this.view.m_text_SkinLv.color = xo["RareColor" + (6 - i)];
                let o = Cn.DataModule().GetLz().GetText(t.ID + "_Info");
                this.view.m_text_SkinInfo.text = o;
            }
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_btn_sellYes, this, this.SellSkin),
                To.OnClick(this.view.m_btn_sellNo, this, this.m_btn_sellNo);
        }
        m_btn_sellNo() {
            this.view.m_c_sell.setSelectedIndex(0);
        }
        onBtn_Close() {
            Cn.UIModule().ShowUI(so.UIName), Cn.UIModule().HideUI(ji.UIName);
        }
        UpdateBtn() {
            this.ChooseSkin = this.nowData;
            this.view.m_SkinBtnList.removeChildren();
            Vi.createInstance(), Fi.createInstance();
            this.BtnList = [], this.UpdateInfo(this.nowData);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            YYGGames.gameBox.visible = false;
            window["SkinUIShow"] = true;
            console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
            Ci.SkinUIShow = !0, super.Show(), this.Load();
        }
        Hide() {
            YYGGames.gameBox.visible = true;
            window["SkinUIShow"] = false;
            console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
            null != this.Skin3Did && (Ps.NowGameWorld.GetEntityByID(this.Skin3Did).Destory(),
                this.Skin3Did = void 0, i.Warn("关闭界面销毁完成")), null != this.Skin3DBgid && (Ps.NowGameWorld.GetEntityByID(this.Skin3DBgid).Destory(),
                    this.Skin3DBgid = void 0, i.Warn("关闭界面销毁完成")), Ci.SkinUIShow = !1, this.SetHideInfo(),
                super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        CreateSkinShow() { }
        Create3DSkinShow() {
            null != this.Skin3Did && Ps.NowGameWorld.GetEntityByID(this.Skin3Did).Destory();
            var e = Rt.CreatPrefabEntityUsePos(yi.HeroPrefabName(this.nowData.id), new Laya.Vector3(10.5, 0, 0));
            let t = Cn.DataModule().GetUser().GetItemList_TypeAndUuidItem(C.Hero, this.nowData.uuid);
            var i = new St();
            this.nowData.type == C.SkinDebris ? (i.skinID = this.nowData.id, i.skinLv = 1) : (i.skinID = t.id,
                i.skinLv = yi.GetSkinLv(t.level)), e.AddComponentAdv(St, i);
            var o = e.GetComponent(He);
            o.updateTransfrom = !0, o.updateScale = !0, o.updateRotation = !0;
            var n = e.GetComponent(Oe);
            n.rigid.gravity = new Laya.Vector3(0, 0, 0), n.rigid.enabled = !1, Laya.timer.once(500, this, function () {
                n.rigid.gravity = new Laya.Vector3(0, 0, 0), n.rigid.enabled = !1;
            }), e.GetComponent(Te).rotation.y = 180, e.GetComponent(Te).rotation.x = -10, e.GetComponent(Te).scale.x = 5,
                e.GetComponent(Te).scale.y = 5, e.GetComponent(Te).scale.z = 5, this.Skin3Did = e.id;
            let s = ["Run", "Idle", "Idle2"];
            var a = e.GetComponent($e);
            let r = s[xo.GetF1_F2RandomValue(0, s.length - 1)];
            "Idle2" == r ? a.SetAnimation(1, r, .1, 1, "Idle") : a.SetAnimation(1, r, .1, 1);
        }
        Create3DSkinShowBg() {
            null != this.Skin3DBgid && Ps.NowGameWorld.GetEntityByID(this.Skin3DBgid).Destory();
            var e = Rt.CreatPrefabEntityUsePos(Ae.HeroSkinBG, new Laya.Vector3(16, -15, 35));
            e.GetComponent(Te).rotation.x = 20, e.GetComponent(Te).scale.x = 6, e.GetComponent(Te).scale.y = 6,
                e.GetComponent(Te).scale.z = 6, this.Skin3DBgid = e.id;
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(ji);
            return e.name = ji.UIName, t.uiName = ji.UIName, t;
        }
    }
    ji.UIName = "SkinUI";
    class Ki extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "RankWorldUI");
        }
        onConstruct() {
            this.m_n1 = this.getChildAt(0), this.m_n3 = this.getChildAt(1), this.m_n6 = this.getChildAt(2),
                this.m_btn_close = this.getChildAt(3), this.m_n20 = this.getChildAt(4), this.m_n21 = this.getChildAt(5),
                this.m_List = this.getChildAt(6), this.m_myCom = this.getChildAt(7), this.m_n19 = this.getChildAt(8),
                this.m_n9 = this.getChildAt(9), this.m_n12 = this.getChildAt(10), this.m_n15 = this.getChildAt(11),
                this.m_n16 = this.getChildAt(12), this.m_n17 = this.getChildAt(13), this.m_n18 = this.getChildAt(14),
                this.m_n8 = this.getChildAt(15);
        }
    }
    Ki.URL = "ui://lcl1uligpy0n3y3lm";
    class Ji extends w {
        constructor() {
            super(...arguments), this.List = [];
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(Ki.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() {
            this.List = Ci.rankList, this.List_Refresh(), this.SetMyCom(Ci.Myrank, this.view.m_myCom);
        }
        SetMyCom(e, t) {
            if ("" == Cn.DataModule().GetUser().GetData().icon) return t.m_text_MyName.text = "未授权用户无法上榜",
                t.m_text_MyName.x += 55, t.m_e0.visible = !1, t.m_Head_icon.visible = !1, t.m_text_rank.text = "",
                t.m_text_PlayerHeightValue.text = "", void (t.m_text_UseTime.text = "");
            if (e) {
                if ("" == e.openId) return t.m_text_MyName.text = "未知玩家", t.m_text_MyName.x += 55,
                    t.m_e0.visible = !1, t.m_Head_icon.visible = !1, t.m_text_rank.text = "", t.m_text_PlayerHeightValue.text = "",
                    void (t.m_text_UseTime.text = "");
                if (9999 == e.rank || e.rank > 100 || -1 == e.rank) return t.m_text_rank.text = "",
                    t.m_text_PlayerHeightValue.text = "", t.m_text_UseTime.text = "", t.m_text_MyName.text = "未上榜",
                    t.m_text_MyName.x += 100, t.m_Head_icon.visible = !1, void (t.m_e0.visible = !1);
                t.m_c_rank.setSelectedIndex(0), 1 == e.rank ? t.m_c_rank.setSelectedIndex(1) : 2 == e.rank ? t.m_c_rank.setSelectedIndex(2) : 3 == e.rank && t.m_c_rank.setSelectedIndex(3),
                    t.m_text_rank.text = e.rank.toString(), t.m_Head_icon.url = e.icon, t.m_text_MyName.text = xo.Text_AutoLength(e.name, 10),
                    t.m_text_PlayerHeightValue.text = e.height.toString() + "m", t.m_text_UseTime.text = xo.Time_SecondToMinute(e.passedTime / 100);
            }
        }
        List_Refresh() {
            let e = this.view.m_List;
            e.setVirtual(), e.itemRenderer = Laya.Handler.create(this, this.onRenderItem, null, !1),
                e.numItems = this.List.length;
        }
        onRenderItem(e, t) {
            let i = this.List[e];
            t.m_c_rank.setSelectedIndex(0), 1 == i.rank ? t.m_c_rank.setSelectedIndex(1) : 2 == i.rank ? t.m_c_rank.setSelectedIndex(2) : 3 == i.rank && t.m_c_rank.setSelectedIndex(3),
                t.m_text_rank.text = i.rank.toString(), t.m_Head_icon.url = i.icon, t.m_text_PlayerName.text = xo.Text_AutoLength(i.name, 10),
                t.m_text_PlayerHeightValue.text = i.height.toString() + "m", t.m_text_UseTime.text = xo.Time_SecondToMinute(i.passedTime / 100);
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close);
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(Ji.UIName);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Ji);
            return e.name = Ji.UIName, t.uiName = Ji.UIName, t;
        }
    }
    Ji.UIName = "RankWorldUI";
    class Yi {
        constructor() {
            this.nowTouchPos = new Laya.Vector3(0, 0, 0), this.touchId = -1, this.oldTime = 0,
                this.speed = 0;
        }
        Init(e) {
            this.ui = e;
            let t = this;
            this.ui.on(Laya.Event.MOUSE_DOWN, this, function (e) {
                -1 == this.touchId && (t.nowTouchPos.x = e.stageX, t.nowTouchPos.y = e.stageY, this.touchId = e.touchId,
                    t.oldTime = Laya.timer.currTimer, t.speed = 0, Ps.NowGameWorld.GetSingleCompoent(je).touchMoveSpeed = 0,
                    Ps.NowGameWorld.GetSingleCompoent(je).moveSpeed = 0);
            }), this.ui.on(Laya.Event.MOUSE_MOVE, this, function (e) {
                if (this.touchId == e.touchId) {
                    var i = e.stageX - t.nowTouchPos.x;
                    t.nowTouchPos.x = e.stageX, t.nowTouchPos.y = e.stageY;
                    var o = .001 * (Laya.timer.currTimer - t.oldTime);
                    t.speed = 0, 0 != o && (t.speed = .07 * i / o), t.oldTime = Laya.timer.currTimer,
                        Ps.NowGameWorld.GetSingleCompoent(je).floatDis -= .1 * i;
                }
            }), this.ui.on(Laya.Event.MOUSE_OUT, this, function (e) {
                this.touchId = -1;
            }), this.ui.on(Laya.Event.MOUSE_UP, this, function (e) {
                if (this.touchId == e.touchId) {
                    var t = Ps.NowGameWorld.GetSingleCompoent(je);
                    Math.abs(t.touchMoveSpeed) > 100 && (Math.abs(t.touchMoveSpeed) > 400 && (t.touchMoveSpeed = 400 * Math.sign(t.touchMoveSpeed)),
                        Ps.NowGameWorld.GetSingleCompoent(je).moveSpeed = -t.touchMoveSpeed), this.touchId = -1;
                }
            }), this.ui.on(Laya.Event.MOUSE_OVER, this, function (e) {
                this.touchId = -1;
            });
        }
        Update() { }
        Dispose() { }
    }
    class Xi extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "TopUI");
        }
        onConstruct() {
            this.m_isIphoneX = this.getControllerAt(0), this.m_n163 = this.getChildAt(0), this.m_coin = this.getChildAt(1),
                this.m_countText = this.getChildAt(2), this.m_addCoinBtn = this.getChildAt(3), this.m_n168 = this.getChildAt(4),
                this.m_t0 = this.getTransitionAt(0), this.m_t1 = this.getTransitionAt(1);
        }
    }
    Xi.URL = "ui://lcl1uliguprw3y3fr";
    class qi extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "LuckBoxUI");
        }
        onConstruct() {
            this.m_c1 = this.getControllerAt(0), this.m_n1 = this.getChildAt(0), this.m_n62 = this.getChildAt(1),
                this.m_n63 = this.getChildAt(2), this.m_n94 = this.getChildAt(3), this.m_n98 = this.getChildAt(4),
                this.m_n97 = this.getChildAt(5), this.m_n99 = this.getChildAt(6), this.m_btn_close = this.getChildAt(7),
                this.m_text_SkinInfo2 = this.getChildAt(8), this.m_n70 = this.getChildAt(9), this.m_text_SkinInfo = this.getChildAt(10),
                this.m_text_SkinInfo3 = this.getChildAt(11), this.m_n79 = this.getChildAt(12), this.m_n78 = this.getChildAt(13),
                this.m_n80 = this.getChildAt(14), this.m_n81 = this.getChildAt(15), this.m_text_SkinInfo233 = this.getChildAt(16),
                this.m_text_SkinInfo33 = this.getChildAt(17), this.m_n88 = this.getChildAt(18),
                this.m_n100 = this.getChildAt(19), this.m_load_box1 = this.getChildAt(20), this.m_load_box2 = this.getChildAt(21),
                this.m_text_SkinInfo31 = this.getChildAt(22), this.m_n86 = this.getChildAt(23),
                this.m_n87 = this.getChildAt(24), this.m_n91 = this.getChildAt(25), this.m_n102 = this.getChildAt(26),
                this.m_text_SkinCount = this.getChildAt(27), this.m_n75 = this.getChildAt(28);
        }
    }
    qi.URL = "ui://lcl1uligosef3y3tq";
    class Zi extends w {
        constructor() {
            super(...arguments), this.StorList = [], this.BtnList = [];
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(qi.createInstance()),
                this.AllOnClick()), this.LoadImage(), this.SetLoadInfo();
        }
        LoadImage() {
            this.view.m_load_box1.url = r.GetItemIcon("ShopBox1"), this.view.m_load_box2.url = r.GetItemIcon("ShopBox2");
        }
        SetLoadInfo() {
            this.List_Refresh(), this.SetBoxSkinCount();
        }
        AddBoxSkinCount(e) {
            Cn.DataModule().GetUser().AddSaveKey("BoxSkinMax", "", e);
        }
        SetBoxSkinCount() {
            let e = Cn.DataModule().GetLocal().gameRule.GetNowBoxSkinMax(),
                t = Cn.DataModule().GetLocal().gameRule.GetBoxSkinMax() - e,
                i = Cn.DataModule().GetLz().GetTextByPar("LuckBoxUI_tip1", t.toString());
            this.view.m_text_SkinCount.text = i;
        }
        List_Refresh() { }
        onRenderItem(e, t) { }
        On_Item(e) { }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_n70, this, this.onBtn_OpenBox1),
                To.OnClick(this.view.m_n91, this, this.onBtn_OpenBox2);
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(Zi.UIName);
        }
        onBtn_OpenBox1() {
            Cn.DataModule().GetUser().GetData().coin >= 300 ? (
                Cn.DataModule().GetUser().DeductCoin(300),
                this.GetLuckBox1()
            ) : To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str9"));
        }
        onBtn_OpenBox2() {
            let e = this;
            YYGGames.showReward(() => {
                To.GetRewardBtnFun(function () {
                    e.GetLuckBox2();
                }, u.buyLuckBox, null, null, 0);
            })
        }
        GetLuckBox1() {
            let e = Cn.DataModule().GetLocal().Lottery.GetReward("Chest_1"),
                t = Ii.ItemDataKey_GetAndShow(e, 0);
            Ii.ShowGetRes(t, "ShopBox1", null);
        }
        GetLuckBox2() {
            let e = Cn.DataModule().GetLocal().Lottery.GetReward("Chest_2"),
                t = Cn.DataModule().GetLocal().gameRule.GetNowBoxSkinMax();
            Cn.DataModule().GetLocal().gameRule.GetBoxSkinMax() - t <= 1 && (e = Cn.DataModule().GetLocal().Lottery.GetReward("Chest_2Low"));
            let i = Ii.ItemDataKey_GetAndShow(e, 0), o = !1;
            for (let e = 0; e < i.length; e++) {
                let t = i[e];
                t.type == C.Hero && t.rare >= 3 && (o = !0);
            }
            if (o) this.AddBoxSkinCount(0); else {
                let e = Cn.DataModule().GetLocal().gameRule.GetNowBoxSkinMax();
                this.AddBoxSkinCount(e + 1);
            }
            let n = this;
            Ii.ShowGetRes(i, "ShopBox2", function () {
                n.SetBoxSkinCount();
            });
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            YYGGames.gameBox.visible = false;
            window["LuckBoxUIShow"] = true;
            console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
            super.Show(), this.Load();
        }
        Hide() {
            YYGGames.gameBox.visible = true;
            window["LuckBoxUIShow"] = false;
            console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        CreateLuckBoxShow() { }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Zi);
            return e.name = Zi.UIName, t.uiName = Zi.UIName, t;
        }
    }
    Zi.UIName = "LuckBoxUI";
    class Qi extends w {
        constructor() {
            super(...arguments), this.ShowCoinNumber = !1;
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(Xi.createInstance())),
                this.UpdateNumber(), this.ShowCoinNumber = !0;
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            super.Hide(), this.UnLoad();
        }
        onUpdate() {
            this.view && (Cn.UIModule().GetNowTopUIName() != so.UIName && Cn.UIModule().GetNowTopUIName() != ji.UIName && Cn.UIModule().GetNowTopUIName() != Zi.UIName && Cn.UIModule().GetNowTopUIName() != hi.UIName || this.view.m_countText.text !== Cn.DataModule().GetUser().GetData().coin.toString() && this.UpdateNumber());
        }
        UpdateNumber() {
            this.view.m_countText.text = Cn.DataModule().GetUser().GetData().coin.toString();
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Qi);
            return e.name = Qi.UIName, t.uiName = Qi.UIName, t.jointOrder = !1, t;
        }
    }
    Qi.UIName = "TopUI";
    class $i extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "GetNewPlayerBoxUI");
        }
        onConstruct() {
            this.m_c1 = this.getControllerAt(0), this.m_n16 = this.getChildAt(0), this.m_n2 = this.getChildAt(1),
                this.m_n22 = this.getChildAt(2), this.m_n4 = this.getChildAt(3), this.m_btn_close = this.getChildAt(4),
                this.m_n12 = this.getChildAt(5), this.m_n13 = this.getChildAt(6), this.m_load_box1 = this.getChildAt(7),
                this.m_n15 = this.getChildAt(8), this.m_n20 = this.getChildAt(9), this.m_n23 = this.getChildAt(10),
                this.m_n5 = this.getChildAt(11);
        }
    }
    $i.URL = "ui://lcl1uligipya3y3x2";
    class eo extends w {
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView($i.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.SetLoadInfo();
        }
        LoadImage() {
            this.view.m_load_box1.url = r.GetItemIcon("NewPlayerBox");
        }
        SetLoadInfo() {
            this.List_Refresh();
        }
        List_Refresh() { }
        onRenderItem(e, t) { }
        On_Item(e) { }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_n15, this, this.onBtn_OpenBox1);
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(eo.UIName);
        }
        onBtn_OpenBox1() {
            if (Cn.DataModule().GetUser().GetData().HaveNewPlayerBox)
                return void To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str7"));
            let e = this;
            YYGGames.showReward(() => {
                To.GetRewardBtnFun(function () {
                    e.GetLuckBox1(), Cn.DataModule().GetUser().SetHaveNewPlayerBox(!0);
                }, u.GetNewPlayerBox, null, null, 0);
            })
        }
        GetLuckBox1() {
            Cn.UIModule().HideUI(eo.UIName);
            let e = [];
            e.push(Cn.DataModule().GetLocal().Quest.GetNewPlayerBox());
            let t = Ii.ItemDataKey_GetAndShow(e, 2);
            Ii.ShowGetRes(t, "NewPlayerBox", null),
                Cn.UIModule().GetUI(so.UIName).view.m_btn_NewPlayerBox.visible = !1;
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            YYGGames.gameBox.visible = false;
            console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
            super.Show(), this.Load();
        }
        Hide() {
            YYGGames.gameBox.visible = true;
            console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        CreateLuckBoxShow() { }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(eo);
            return e.name = eo.UIName, t.uiName = eo.UIName, t;
        }
    }
    eo.UIName = "GetNewPlayerBoxUI";
    class to extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "SignUI");
        }
        onConstruct() {
            this.m_Showbtn = this.getControllerAt(0), this.m_Day7Show = this.getControllerAt(1),
                this.m_n16 = this.getChildAt(0), this.m_n2 = this.getChildAt(1), this.m_n4 = this.getChildAt(2),
                this.m_n44 = this.getChildAt(3), this.m_n34 = this.getChildAt(4), this.m_n35 = this.getChildAt(5),
                this.m_btn_close = this.getChildAt(6), this.m_n32 = this.getChildAt(7), this.m_n38 = this.getChildAt(8),
                this.m_n48 = this.getChildAt(9), this.m_n41 = this.getChildAt(10), this.m_n5 = this.getChildAt(11),
                this.m_n23 = this.getChildAt(12), this.m_n25 = this.getChildAt(13), this.m_n46 = this.getChildAt(14),
                this.m_n37 = this.getChildAt(15), this.m_n26 = this.getChildAt(16), this.m_text_name7 = this.getChildAt(17),
                this.m_text_Day = this.getChildAt(18), this.m_n47 = this.getChildAt(19), this.m_n27 = this.getChildAt(20);
        }
    }
    to.URL = "ui://lcl1uligox313y3x3";
    class io extends w {
        constructor() {
            super(...arguments), this.ListShow = [], this.GetSignNum = 0, this.IsGet = !0, this.key = [];
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(to.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() {
            this.key = [];
            let e = Cn.DataModule().GetLocal().Quest.GetDatas();
            for (let t = 0; t < e.length; t++) e[t].QuestID.includes("Login") && (e[t].QuestID.includes("LoginAfterwards") || this.key.push(e[t].Bonus));
            let t = Cn.DataModule().GetUser().GetSaveKey("GetSignbobx"), i = yi.GetUserItemDataList(this.key);
            this.ListShow = i, this.GetSignNum = Cn.DataModule().GetUser().GetData().HaveSignBoxNum,
                this.GetSignNum + 1 == 2 || this.GetSignNum + 1 == 7 ? this.view.m_Showbtn.setSelectedIndex(1) : this.view.m_Showbtn.setSelectedIndex(0),
                t.count > 0 || this.GetSignNum >= 7 ? (this.view.m_Showbtn.setSelectedIndex(2),
                    this.IsGet = !0) : this.IsGet = !1;
            Cn.DataModule().GetLocal().Hero.Get("Hero8");
            this.view.m_n26.url = r.GetSkinIcon("Hero8"), this.view.m_text_name7.text = Cn.DataModule().GetLz().GetText("Hero8_Name"),
                this.view.m_text_name7.color = xo.RareColor5, this.view.m_text_Day.text = Cn.DataModule().GetLz().GetText("Show_day7"),
                6 == this.GetSignNum ? this.view.m_Day7Show.setSelectedIndex(1) : this.view.m_Day7Show.setSelectedIndex(0),
                this.List_Refresh();
        }
        List_Refresh() {
            let e = this.view.m_n23;
            e.itemRenderer = Laya.Handler.create(this, this.onRenderItem, null, !1), e.numItems = this.ListShow.length - 1,
                e.on(fairygui.Events.CLICK_ITEM, this, this.On_Item);
        }
        onRenderItem(e, t) {
            let i = this.ListShow[e];
            e <= this.GetSignNum - 1 && t.m_n0.m_c_ing.setSelectedIndex(1), t.m_n0.m_IsChoose.setSelectedIndex(0),
                e == this.GetSignNum && (t.m_n0.m_IsChoose.setSelectedIndex(1), this.IsGet || t.m_t0.play(null, -1));
            let o = "Show_day" + (e + 1);
            t.m_n0.m_text_Day.text = Cn.DataModule().GetLz().GetText(o), Ii.ShowAward(i, t);
        }
        On_Item(e) {
            this.view.m_n23.getChildIndex(e);
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_n32, this, this.onBtn_OpenBox1),
                To.OnClick(this.view.m_n41, this, this.onBtn_OpenBox3), To.OnClick(this.view.m_n48, this, this.onBtn_OpenBox2);
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(io.UIName);
        }
        onBtn_OpenBox1() {
            let e = Cn.DataModule().GetUser().GetSaveKey("GetSignbobx");
            e.count > 0 ? To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str10")) : Cn.DataModule().GetUser().GetData().HaveSignBoxNum != this.key.length ? (e.count += 1,
                this.GetBox1()) : To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str11"));
        }
        onBtn_OpenBox2() {
            let e = this;
            YYGGames.showReward(() => {
                To.GetRewardBtnFun(function () {
                    let t = Cn.DataModule().GetUser().GetSaveKey("GetSignbobx");
                    t.count > 0 ? To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str10")) : Cn.DataModule().GetUser().GetData().HaveSignBoxNum != e.key.length ? (t.count += 1,
                        e.GetBox1()) : To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str11"));
                }, u.GetSignBox, null, null, 0);
            })
        }
        onBtn_OpenBox3() {
            let e = this;
            YYGGames.showReward(() => {
                To.GetRewardBtnFun(function () {
                    let t = Cn.DataModule().GetUser().GetSaveKey("GetSignbobx");
                    t.count > 0 ? To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str10")) : Cn.DataModule().GetUser().GetData().HaveSignBoxNum != e.key.length ? (t.count += 1,
                        e.GetBox2()) : To.ShowTip(Cn.DataModule().GetLz().GetText("Other_Str11"));
                }, u.GetSignBox, null, null, 0);
            })
        }
        GetBox1() {
            Cn.DataModule().GetUser().GetSaveKey("GetSignbobx");
            let e = [], t = Cn.DataModule().GetUser().GetData().HaveSignBoxNum;
            e.push(this.key[t]), t += 1, Cn.DataModule().GetUser().SetSignBox(t);
            let i = Ii.ItemDataKey_GetAndShow(e, 2);
            // Ii.ShowGetRes(i), 

            Cn.UIModule().HideUI(io.UIName), Cn.UIModule().ShowUI(io.UIName);
        }
        GetBox2() {
            let e = [], t = Cn.DataModule().GetUser().GetData().HaveSignBoxNum;
            e.push(this.key[t]), e.push(this.key[t]), t += 1, Cn.DataModule().GetUser().SetSignBox(t),
                console.log(e), Ii.ItemDataKey_GetAndShow(e, 0), Cn.UIModule().HideUI(io.UIName),
                Cn.UIModule().ShowUI(io.UIName);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            YYGGames.gameBox.visible = false;
            window["SignUIShow"] = true;
            console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
            super.Show(), this.Load();
        }
        Hide() {
            YYGGames.gameBox.visible = true;
            window["SignUIShow"] = false;
            console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        CreateLuckBoxShow() { }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(io);
            return e.name = io.UIName, t.uiName = io.UIName, t;
        }
    }
    io.UIName = "SignUI";
    class oo extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "RankWorldLoadUI");
        }
        onConstruct() {
            this.m_n1 = this.getChildAt(0), this.m_n14 = this.getChildAt(1), this.m_n15 = this.getChildAt(2),
                this.m_btn_close = this.getChildAt(3), this.m_n17 = this.getChildAt(4), this.m_n18 = this.getChildAt(5),
                this.m_n21 = this.getChildAt(6), this.m_n22 = this.getChildAt(7), this.m_n28 = this.getChildAt(8),
                this.m_n23 = this.getChildAt(9), this.m_n24 = this.getChildAt(10), this.m_n25 = this.getChildAt(11),
                this.m_n26 = this.getChildAt(12), this.m_n27 = this.getChildAt(13), this.m_n12 = this.getChildAt(14),
                this.m_n8 = this.getChildAt(15);
        }
    }
    oo.URL = "ui://lcl1uligpr0g3y3zs";
    class no extends w {
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(oo.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() {
            s.IS_TT_PLATFORM ? this.view.m_n12.touchable = !0 : Ai.Instance.CreateUserInfoButton(function () {
                jt.DownRank(function (e) {
                    Cn.UIModule().HideUI(no.UIName), Ci.rankList = e.rank, Ci.Myrank = e.myRank, Ci.Getrank = !0,
                        jt.SetRankRes(10, e), Cn.UIModule().ShowUI(Ji.UIName);
                });
            });
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_n12, this, this.m_n12);
        }
        m_n12() {
            console.log("点击按钮"), Ui.Instance.GetUserInfo(function () {
                jt.DownRank(function (e) {
                    Cn.UIModule().HideUI(no.UIName), Ci.rankList = e.rank, Ci.Myrank = e.myRank, Ci.Getrank = !0,
                        jt.SetRankRes(10, e), Cn.UIModule().ShowUI(Ji.UIName);
                });
            });
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(no.UIName);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(no);
            return e.name = no.UIName, t.uiName = no.UIName, t;
        }
    }
    no.UIName = "RankWorldLoadUI";
    class so extends w {
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(L.createInstance()),
                this.sfCom = new Yi(), this.sfCom.Init(this.view.m_TouchArea), jt.DownRank(function (e) {
                    Ci.rankList = e.rank, Ci.Myrank = e.myRank, Ci.Getrank = !0, jt.SetRankRes(10, e);
                }, !1), Cn.DataModule().GetUser().GetData().HaveNewPlayerBox && (this.view.m_btn_NewPlayerBox.visible = !1),
                this.view.m_n167.onClick(this, function () {
                    YYGGames.showInterstitial(() => {
                        YYGGames.gameBox.visible = false;
                        console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
                        let e = function () {
                            Cn.UIModule().HideUI(so.UIName), Cn.UIModule().HideUI(Qi.UIName), Us.StartMainGameWithBigin();
                        }, t = a.IsTryHeroSkin;
                        a.IsGM && (t = !1);
                        let i = Cn.DataModule().GetLocal().Hero.GetTryHeroList();
                        i.length < 1 && (t = !1), t ? Ii.ShowUI_TrySkin(i[xo.GetF1_F2RandomValue(0, i.length - 1)].ID, e) : e();
                    })
                }), this.AllOnClick(), this.LoadEnforcementShowUI()), Cn.UIModule().ShowUI(Qi.UIName),
                this.SetLoadInfo();
                this.view.m_iBtn.visible=false;
        }
        SetLoadInfo() { }
        playGame() {
            Cn.UIModule().HideUI(so.UIName), Cn.UIModule().HideUI(Qi.UIName), Us.StartMainGameWithBigin();
        }
        LoadEnforcementShowUI() {
            xo.PrioritySetAdd([]), xo.PrioritySetShow();
        }
        IsShowSignUI() {
            let e = !0, t = Cn.DataModule().GetUser().GetSaveKey("GetSignbobx"), i = Cn.DataModule().GetUser().GetData().HaveSignBoxNum;
            return (t.count > 0 || i >= 7) && (e = !1), console.log("今天是否领取过或是否全部领取", e), e;
        }
        IsShowDailyLevelUI() {
            let e = Cn.DataModule().GetUser().GetSaveKey(y.LevelStar);
            return (null == e || "false" == e.data) && (Cn.DataModule().GetUser().AddSaveKey(y.LevelStar, "true"),
                !0);
        }
        IsShowDailyItemUIUI() {
            if (Cn.DataModule().GetUser().GetData().levelData.win + Cn.DataModule().GetUser().GetData().levelData.fail >= 3) {
                let e = Cn.DataModule().GetUser().GetSaveKey(y.ItemCard);
                if (null == e || "false" == e.data) {
                    Cn.DataModule().GetUser().AddSaveKey(y.ItemCard, "true");
                    let e = yi.GetUserItemData(C.ItemCard);
                    return Cn.DataModule().GetUser().AddItemList(e), !0;
                }
            }
            return !1;
        }
        SetMyAreaData() { }
        AllOnClick() {
            let e = this;

            To.OnClick(this.view.m_settingBtn, this, function () {
                // Cn.UIModule().ShowUI(Ei.UIName);

                YYGGames.audio.pause = !YYGGames.audio.pause;
                if (YYGGames.audio.pause) {
                    this.view.m_settingBtn.getChildAt(0).visible = true;
                    this.view.m_settingBtn.getChildAt(1).visible = false;
                } else {
                    this.view.m_settingBtn.getChildAt(0).visible = false;
                    this.view.m_settingBtn.getChildAt(1).visible = true;
                    Cn.AudioModule().PlayMusic(r.GetBGM("Cover"))
                }
                Laya.LocalStorage.setItem("Going-Up-3d-Parkour-MusicState", YYGGames.audio.pause);
            }), To.OnClick(this.view.m_btn_shop, this, function () {
                YYGGames.showInterstitial(() => {
                    Cn.UIModule().ShowUI(Zi.UIName);
                })
            }), s.IS_WECHAT_PLATFORM || s.IS_TT_PLATFORM || (this.view.m_btn_rankWorld.visible = !1),
                To.OnClick(this.view.m_btn_rankWorld, this, function () {
                    "" == Cn.DataModule().GetUser().GetData().icon ? Cn.UIModule().ShowUI(no.UIName) : jt.DownRank(function (e) {
                        Ci.rankList = e.rank, Ci.Myrank = e.myRank, Ci.Getrank = !0, Cn.UIModule().ShowUI(Ji.UIName),
                            jt.SetRankRes(10, e);
                    });
                }), 0 == s.IS_WECHAT_PLATFORM && (this.view.m_btn_rankFriend.visible = !1), To.OnClick(this.view.m_btn_rankFriend, this, function () {
                    Ai.Instance.AuthorizeWxFriendInteraction();
                }), To.OnClick(this.view.m_btn_skin, this, function () {
                    YYGGames.showInterstitial(() => {
                        Cn.UIModule().ShowUI(ji.UIName);
                    })
                }), To.OnClick(this.view.m_btn_NewPlayerBox, this, function () {
                    Cn.UIModule().ShowUI(eo.UIName);
                }), To.OnClick(this.view.m_btn_SignUI, this, function () {
                    Cn.UIModule().ShowUI(io.UIName);
                }), this.view.m_btn_addDesktop.visible = !1, a.Platform == s.TT && (Ui.Instance.checkShortcut(function () {
                    e.view.m_btn_addDesktop.visible = !0;
                }), function () {
                    e.view.m_btn_addDesktop.visible = !1;
                } && To.OnClick(this.view.m_btn_addDesktop, this, function () {
                    Ui.Instance.addShortcut(function () {
                        let t = C.Coin + "_100";
                        Ii.ItemDataKey_GetAndShow([t], 0), e.view.m_btn_addDesktop.visible = !1;
                    });
                }));
   
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            window["CoverUI"] = true;
            h5splash.hideLoading();
            YYGGames.gameBox.visible = true;
            console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
            super.Show(), this.Load();
            YYGGames.audio.pause = Laya.LocalStorage.getItem("Going-Up-3d-Parkour-MusicState") ? Laya.LocalStorage.getItem("Going-Up-3d-Parkour-MusicState") == "true" ? true : false : false;
            if (YYGGames.audio.pause) {
                this.view.m_settingBtn.getChildAt(0).visible = true;
                this.view.m_settingBtn.getChildAt(1).visible = false;
            } else {
                this.view.m_settingBtn.getChildAt(0).visible = false;
                this.view.m_settingBtn.getChildAt(1).visible = true;
            }
        }
        Hide() {
            window["CoverUI"] = false;
            YYGGames.gameBox.visible = false;
            console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
            super.Hide(), this.UnLoad();
        }
        onUpdate() {
            if (this.isShow) {
                let e = Cn.UIModule().GetNowTopUIName();
                e == ji.UIName || e == mi.UIName ? (this.view.m_Bg.visible = !1, this.view.m_n189.visible = !1) : (this.view.m_Bg.visible = !0,
                    this.view.m_n189.visible = !0), Cn.DataModule().GetUser().GetSaveKey("GetSignbobx").count > 0 && (this.view.m_btn_SignUI.m_n12.visible = !1);
            }
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(so);
            return e.name = so.UIName, t.uiName = so.UIName, t;
        }
    }
    so.UIName = "CoverUI";
    class ao extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "ReviveUI");
        }
        onConstruct() {
            this.m_c_typ1 = this.getControllerAt(0), this.m_c1 = this.getControllerAt(1), this.m_n205 = this.getChildAt(0),
                this.m_n209 = this.getChildAt(1), this.m_n211 = this.getChildAt(2), this.m_n171 = this.getChildAt(3),
                this.m_n173 = this.getChildAt(4), this.m_n207 = this.getChildAt(5), this.m_btn_close = this.getChildAt(6),
                this.m_reviveBtn = this.getChildAt(7), this.m_n206 = this.getChildAt(8), this.m_n175 = this.getChildAt(9),
                this.m_n178 = this.getChildAt(10), this.m_n179 = this.getChildAt(11), this.m_n210 = this.getChildAt(12),
                this.m_n180 = this.getChildAt(13), this.m_n193 = this.getChildAt(14), this.m_n194 = this.getChildAt(15),
                this.m_n195 = this.getChildAt(16), this.m_n196 = this.getChildAt(17), this.m_n197 = this.getChildAt(18),
                this.m_n198 = this.getChildAt(19), this.m_n199 = this.getChildAt(20), this.m_n200 = this.getChildAt(21),
                this.m_n201 = this.getChildAt(22), this.m_n202 = this.getChildAt(23), this.m_n203 = this.getChildAt(24),
                this.m_Show = this.getTransitionAt(0), this.m_t1 = this.getTransitionAt(1);
        }
    }
    ao.URL = "ui://lcl1uligahdo3y3iy";
    class ro extends w {
        Load() {
            window["Revive2UI"] = this.view;
            if (null == this.view) {
                this.view = this.CreatFGUIViewByView(ao.createInstance()), this.view.m_Show.play();
                let e = this;
                e.view.m_reviveBtn.m_text_reviveCount.text = "(" + Ci.ReviveCount + "/2)", Laya.timer.once(5e3, this, function () {
                    e.view && (e.view.m_n200.text = Ci.gameMAXHight.toFixed(0) + "m", e.view.m_n195.text = Ci.HeightRecord.toFixed(0) + "m",
                        e.view.m_n203.visible = !0, e.view.m_n197.visible = !0);
                }), Laya.timer.once(2e3, this, function () {
                    if (Ci.gameMAXHight > Ci.HeightRecord && (Ci.HeightRecord = Ci.gameMAXHight, Cn.DataModule().GetUser().SetHeightRecord(Ci.HeightRecord),
                        e.view.m_n202.visible = !0), e.view.m_reviveBtn.m_c_type.setSelectedIndex(1), Ci.ReviveCount >= 2) Ci.isWin = !1,
                            Ci.isEnd = !0, Cn.UIModule().HideUI(ro.UIName); else {
                        Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_Revive;
                        let e = Ps.NowGameWorld.GetSingleCompoentEntity(Re), t = e.GetComponent(Oe);
                        Ci.Revive(e, 1);
                        Rt.CreatPrefabEntityUsePos(Ae.item_ReviveQuan, t.transform.position);
                    }
                }), this.view.m_reviveBtn.onClick(this, function () {
                    YYGGames.showReward(() => {
                        To.GetRewardBtnFun(function () {
                            Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_InGame, Ci.Revive(Ps.NowGameWorld.GetSingleCompoentEntity(Re), 2),
                                Ci.isNeedReivie = !1, Cn.UIModule().HideUI(ro.UIName), Cn.AudioModule().PlayOnce(r.GetSound("Heart")),
                                Ci.ReviveCount++;
                        }, u.revive, null, null, 0);
                    })
                }), this.view.m_btn_close.onClick(this, function () {
                    Ci.isWin = !1, Ci.isEnd = !0, Cn.UIModule().HideUI(ro.UIName);
                });
            }
        }
        SetType() {
            this.view.m_c_typ1.setSelectedIndex(1);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();

        }
        Hide() {
            Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_InGame, super.Hide(), this.UnLoad();
        }
        onUpdate() {
            this.isShow;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(ro);
            return e.name = ro.UIName, t.uiName = ro.UIName, t;
        }
    }
    ro.UIName = "ReviveUI";
    class lo extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "CoverHudUI");
        }
        onConstruct() {
            this.m_t0 = this.getTransitionAt(0);
        }
    }
    lo.URL = "ui://lcl1uligq1983y3lu";
    class ho extends w {
        constructor() {
            super(...arguments), this.Area_Icon = [], this.Area_rank = [];
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(lo.createInstance()),
                this.Area_Icon = [], this.Area_rank = [], this.AllOnClick(), this.LoadImage()),
                this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() { }
        GetArea_Icon(e) {
            return null;
        }
        PutArea_Icon(e) {
            null != e && (e.visible = !1, this.Area_Icon.push(e));
        }
        AllOnClick() { }
        onBtn_Close() {
            Cn.UIModule().HideUI(ho.UIName);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(ho);
            return e.name = ho.UIName, t.uiName = ho.UIName, t;
        }
    }
    ho.UIName = "CoverHudUI";
    class mo extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "UserInfoUI");
        }
        onConstruct() {
            this.m_c_type = this.getControllerAt(0), this.m_n1 = this.getChildAt(0), this.m_n2 = this.getChildAt(1),
                this.m_n34 = this.getChildAt(2), this.m_n26 = this.getChildAt(3), this.m_n3 = this.getChildAt(4),
                this.m_n22 = this.getChildAt(5), this.m_text_name = this.getChildAt(6), this.m_btn_close = this.getChildAt(7),
                this.m_text_day = this.getChildAt(8), this.m_text_n4 = this.getChildAt(9), this.m_n8 = this.getChildAt(10),
                this.m_n18 = this.getChildAt(11), this.m_n9 = this.getChildAt(12), this.m_n25 = this.getChildAt(13),
                this.m_n17 = this.getChildAt(14), this.m_n10 = this.getChildAt(15), this.m_text_n1 = this.getChildAt(16),
                this.m_text_id = this.getChildAt(17), this.m_n13 = this.getChildAt(18), this.m_load_icon = this.getChildAt(19),
                this.m_text_area = this.getChildAt(20), this.m_n19 = this.getChildAt(21), this.m_n20 = this.getChildAt(22),
                this.m_n21 = this.getChildAt(23), this.m_text_n99 = this.getChildAt(24), this.m_text_win = this.getChildAt(25),
                this.m_text_nn = this.getChildAt(26), this.m_text_nowTime = this.getChildAt(27),
                this.m_n29 = this.getChildAt(28), this.m_n30 = this.getChildAt(29), this.m_n33 = this.getChildAt(30),
                this.m_n31 = this.getChildAt(31);
        }
    }
    mo.URL = "ui://lcl1uligive93y3pf";
    class co extends w {
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(mo.createInstance()),
                this.AllOnClick(), this.LoadImage()), this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() {
            Cn.DataModule().GetUser();
            let e = Cn.DataModule().GetUser().GetData(), t = 0, i = 0, o = Cn.DataModule().GetUser().GetSaveKey("userDayWinTime");
            o && (t = o.count);
            let n = Cn.DataModule().GetUser().GetSaveKey("userDayGoTime");
            n && (i = n.count), this.view.m_text_win.text = e.levelData.win.toString(), this.view.m_text_nowTime.text = i.toString(),
                this.view.m_text_area.text = Cn.DataModule().GetUser().GetData().area;
            let s = Cn.DataModule().GetUser().GetData().birthday, a = new Date();
            a.setTime(s);
            let r = a.getFullYear(), l = a.getMonth() + 1, h = a.getDate();
            this.view.m_text_day.text = "于" + r + "年" + l + "月" + h + "日诞生", t >= 1 && this.view.m_c_type.setSelectedIndex(1);
            let d = Cn.DataModule().GetUser().GetData().icon, m = Cn.DataModule().GetUser().GetData().name;
            console.log("头像和icon", d, m), this.view.m_load_icon.url = d, this.view.m_text_name.text = m;
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close);
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(co.UIName);
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(co);
            return e.name = co.UIName, t.uiName = co.UIName, t;
        }
    }
    co.UIName = "UserInfoUI";
    class uo extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "InGameDeadItemUI");
        }
        onConstruct() {
            this.m_c_type = this.getControllerAt(0), this.m_n1 = this.getChildAt(0), this.m_n2 = this.getChildAt(1),
                this.m_n3 = this.getChildAt(2), this.m_n4 = this.getChildAt(3), this.m_btn_close = this.getChildAt(4),
                this.m_text_tip1 = this.getChildAt(5), this.m_n18 = this.getChildAt(6), this.m_n19 = this.getChildAt(7),
                this.m_n5 = this.getChildAt(8), this.m_n6 = this.getChildAt(9), this.m_text_info1 = this.getChildAt(10),
                this.m_n15 = this.getChildAt(11), this.m_n9 = this.getChildAt(12), this.m_btn_video1 = this.getChildAt(13),
                this.m_btn_video2 = this.getChildAt(14), this.m_text_info2 = this.getChildAt(15),
                this.m_n13 = this.getChildAt(16), this.m_n14 = this.getChildAt(17);
        }
    }
    uo.URL = "ui://lcl1uligtigf3y3qz";
    class po extends w {
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(uo.createInstance()),
                this.AllOnClick(), this.LoadImage()), o.TimeScale = 0, Laya.physicsTimer.pause(),
                this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() {
            Ci.itemJetPackCount > 0 && Ci.itemCannonCount > 0 && this.view.m_c_type.setSelectedIndex(0),
                Ci.itemCannonCount < 1 && this.view.m_c_type.setSelectedIndex(1), Ci.itemJetPackCount < 1 && this.view.m_c_type.setSelectedIndex(2);
        }
        GetItem() {
            this.nowChoose == Ci.ItemID_Cannon && Ci.itemCannonCount--, this.nowChoose == Ci.ItemID_JetPack && Ci.itemJetPackCount--,
                this.nowChoose == Ci.ItemID_PauseTime && Ci.itemPauseTimeCount--;
        }
        SaveItem() {
            this.nowChoose == Ci.ItemID_Cannon && Ci.itemCannonSaveCount++, this.nowChoose == Ci.ItemID_JetPack && Ci.itemJetPackSaveCount++,
                this.nowChoose == Ci.ItemID_PauseTime && Ci.itemPauseTimeSaveCount++;
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_btn_video1, this, this.m_btn_video1),
                To.OnClick(this.view.m_btn_video2, this, this.m_btn_video2);
        }
        m_btn_video1() {
            this.nowChoose = Ci.ItemID_JetPack;
            let e = this;
            a.IsFreeVideo ? (
                this.GetItem(), this.SaveItem(), this.UseItem(), Cn.UIModule().HideUI(po.UIName)
            ) :
                YYGGames.showReward(() => {
                    To.GetRewardBtnFun(function () {
                        e.GetItem(), e.SaveItem(), e.UseItem(), Cn.UIModule().HideUI(po.UIName);
                    }, this.nowChoose)
                });
        }
        m_btn_video2() {
            this.nowChoose = Ci.ItemID_Cannon;
            let e = this;
            a.IsFreeVideo ? (this.GetItem(), this.SaveItem(), this.UseItem(), Cn.UIModule().HideUI(po.UIName)) :
                YYGGames.showReward(() => {
                    To.GetRewardBtnFun(function () {
                        e.GetItem(), e.SaveItem(), e.UseItem(), Cn.UIModule().HideUI(po.UIName);
                    }, this.nowChoose)
                });
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(po.UIName);
        }
        UnLoad() {
            null != this.view && (o.TimeScale = 1, Laya.physicsTimer.resume(), this.view.dispose(),
                this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        UseItem() {
            Ci.UseItem(Ps.NowGameWorld.GetSingleCompoentEntity(Re), this.nowChoose);
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(po);
            return e.name = po.UIName, t.uiName = po.UIName, t;
        }
    }
    po.UIName = "InGameDeadItemUI";
    class go extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Revive2UI");
        }
        onConstruct() {
            this.m_c1 = this.getControllerAt(0), this.m_n194 = this.getChildAt(0), this.m_n195 = this.getChildAt(1),
                this.m_n199 = this.getChildAt(2), this.m_n171 = this.getChildAt(3), this.m_n198 = this.getChildAt(4),
                this.m_n173 = this.getChildAt(5), this.m_n196 = this.getChildAt(6), this.m_reviveBtn = this.getChildAt(7),
                this.m_n175 = this.getChildAt(8), this.m_cgameBtn = this.getChildAt(9), this.m_n179 = this.getChildAt(10),
                this.m_n192 = this.getChildAt(11), this.m_btn_close = this.getChildAt(12), this.m_n197 = this.getChildAt(13),
                this.m_n180 = this.getChildAt(14), this.m_n187 = this.getChildAt(15), this.m_n188 = this.getChildAt(16),
                this.m_n189 = this.getChildAt(17), this.m_n190 = this.getChildAt(18), this.m_n191 = this.getChildAt(19),
                this.m_n181 = this.getChildAt(20), this.m_n182 = this.getChildAt(21), this.m_n183 = this.getChildAt(22),
                this.m_n184 = this.getChildAt(23), this.m_n185 = this.getChildAt(24), this.m_n186 = this.getChildAt(25),
                this.m_Show = this.getTransitionAt(0), this.m_t1 = this.getTransitionAt(1);
        }
    }
    go.URL = "ui://lcl1uligupjj3y3vj";
    class Io extends w {
        constructor() {
            super(...arguments), this.pos = new Laya.Vector3();
        }
        Load() {
            window["Revive2UI"] = this.view;
            if (null == this.view) {
                this.view = this.CreatFGUIViewByView(go.createInstance()), this.view.m_Show.play(),
                    Laya.timer.once(5e3, this, function () {
                        Ci.gameMAXHight > Ci.HeightRecord && (Ci.HeightRecord = Ci.gameMAXHight, Cn.DataModule().GetUser().SetHeightRecord(Ci.HeightRecord),
                            this.view.m_n185.visible = !0), this.view.m_n183.text = Ci.gameMAXHight.toFixed(0) + "m",
                            this.view.m_n189.text = Ci.HeightRecord.toFixed(0) + "m", this.view.m_n186.visible = !0,
                            this.view.m_n191.visible = !0;
                    })
                let e = this, t = Ps.NowGameWorld.GetSingleCompoentEntity(Re), i = t.GetComponent(Oe);
                this.pos.x = i.transform.position.x, this.pos.y = i.transform.position.y, this.pos.z = i.transform.position.z,
                    Laya.timer.once(2e3, this, function () {
                        Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_Revive, Ci.Revive(t, 1, !1);
                        Rt.CreatPrefabEntityUsePos(Ae.item_ReviveQuan, i.transform.position);
                    }), this.view.m_reviveBtn.onClick(this, function () {
                        YYGGames.showReward(() => {
                            To.GetRewardBtnFun(function () {
                                Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_InGame, Ci.Revive(Ps.NowGameWorld.GetSingleCompoentEntity(Re), 2, !1),
                                    Ci.isNeedReivie = !1, Cn.UIModule().HideUI(Io.UIName), Cn.AudioModule().PlayOnce(r.GetSound("Heart"));
                            }, u.revive, null, null, 0);
                        })
                    }), this.view.m_cgameBtn.onClick(this, function () {
                        YYGGames.showInterstitial(() => {
                            Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_InGame;
                            let t = Ps.NowGameWorld.GetSingleCompoentEntity(Re);
                            t.GetComponent(ke);
                            Ci.Revive(t, 2, !1, e.pos), Ci.isNeedReivie = !1, Cn.UIModule().HideUI(Io.UIName);
                        })
                    }), this.view.m_btn_close.onClick(this, function () {
                        Ci.isWin = !1, Ci.isEnd = !0, Cn.UIModule().HideUI(Io.UIName);
                    });
            }
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_InGame, super.Hide(), this.UnLoad();
        }
        onUpdate() {
            this.isShow;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Io);
            return e.name = Io.UIName, t.uiName = Io.UIName, t;
        }
    }
    Io.UIName = "Revive2UI";
    class Co extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "InGameSaveUI");
        }
        onConstruct() {
            this.m_n1 = this.getChildAt(0), this.m_n2 = this.getChildAt(1), this.m_n14 = this.getChildAt(2),
                this.m_n9 = this.getChildAt(3), this.m_n4 = this.getChildAt(4), this.m_btn_close = this.getChildAt(5),
                this.m_btn_save = this.getChildAt(6), this.m_n6 = this.getChildAt(7), this.m_n7 = this.getChildAt(8),
                this.m_n12 = this.getChildAt(9), this.m_n8 = this.getChildAt(10);
        }
    }
    Co.URL = "ui://lcl1uligpr0g3y3zo";
    class yo extends w {
        constructor() {
            super(...arguments), this.nowIndex = 0;
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(Co.createInstance()),
                this.AllOnClick(), this.LoadImage()), o.TimeScale = 0, Laya.physicsTimer.pause(),
                this.SetLoadInfo();
        }
        LoadImage() { }
        SetLoadInfo() { }
        SetIndex(e) {
            this.nowIndex = e;
        }
        AllOnClick() {
            To.OnClick(this.view.m_btn_close, this, this.onBtn_Close), To.OnClick(this.view.m_btn_save, this, this.m_btn_save);
        }
        onBtn_Close() {
            Cn.UIModule().HideUI(yo.UIName);
        }
        m_btn_save() {

            let e = "InGameSaveData=" + JSON.stringify(yi.shareforSave()) + "&InGameSaveId=" + this.nowIndex.toString()
                + "&openId=" + Ni.openId + "&saveIdTime=" + Ci.nowSeedTime;
            Cn.DataModule().GetUser().AddSaveKey("testSave1", e);

            // if (a.IsInWebTest) {
            // }
            // else Ai.Instance.InGameSaveShare(this.nowIndex);
            Cn.UIModule().HideUI(yo.UIName);
        }
        UnLoad() {
            null != this.view && (o.TimeScale = 1, Laya.physicsTimer.resume(), this.view.dispose(),
                this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            this.SetHideInfo(), super.Hide(), this.UnLoad();
        }
        SetHideInfo() {
            xo.PrioritySetShow();
        }
        onUpdate() {
            this.view;
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(yo);
            return e.name = yo.UIName, t.uiName = yo.UIName, t;
        }
    }
    yo.UIName = "InGameSaveUI";
    class _o extends w {
        InitSubUI() {
            this.AddSubUI(ho.CreatUINode()), this.AddSubUI(ri.CreatUINode()), this.AddSubUI(Mt.CreatUINode()),
                this.AddSubUI(yo.CreatUINode()), this.AddSubUI(ro.CreatUINode()), this.AddSubUI(Io.CreatUINode()),
                this.AddSubUI(ii.CreatUINode()), this.AddSubUI(so.CreatUINode()), this.AddSubUI(ni.CreatUINode()),
                this.AddSubUI(co.CreatUINode()), this.AddSubUI(ji.CreatUINode()), this.AddSubUI(eo.CreatUINode()),
                this.AddSubUI(io.CreatUINode()), this.AddSubUI(wi.CreatUINode()), this.AddSubUI(Ji.CreatUINode()),
                this.AddSubUI(vi.CreatUINode()), this.AddSubUI(no.CreatUINode()), this.AddSubUI(Zi.CreatUINode()),
                this.AddSubUI(ti.CreatUINode()), this.AddSubUI(Jt.CreatUINode()), this.AddSubUI(Wt.CreatUINode()),
                this.AddSubUI(hi.CreatUINode()), this.AddSubUI(gi.CreatUINode()), this.AddSubUI(mi.CreatUINode()),
                this.AddSubUI(ai.CreatUINode()), this.AddSubUI(po.CreatUINode()), this.AddSubUI(ui.CreatUINode()),
                this.AddSubUI(Ei.CreatUINode()), this.AddSubUI(Xt.CreatUINode()), this.AddSubUI(qt.CreatUINode()),
                this.AddSubUI(Qi.CreatUINode());
        }
        static GetResPaths() {
            return [];
        }
        Load() { }
        UnLoad() { }
        Show() {
            super.Show();
        }
        Hide() {
            super.Hide();
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(_o);
            return e.name = _o.UIName, t.uiName = _o.UIName, t;
        }
    }
    _o.UIName = "GameUI";
    class fo extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("BaseUI", "BaseDialogUI");
        }
        onConstruct() {
            this.m_n0 = this.getChildAt(0), this.m_window = this.getChildAt(1), this.m_t0 = this.getTransitionAt(0);
        }
    }
    fo.URL = "ui://3u5yggm9c7k6h";
    class So extends w {
        constructor() {
            super(...arguments), this.onClickOK = new e(), this.onClickNo = new e(), this.onClickSure = new e();
        }
        Load() {
            if (null == this.view) {
                this.view = this.CreatFGUIViewByView(fo.createInstance());
                let e = this;
                this.view.m_window.m_OKBtn.onClick(this, function () {
                    e.onClickOK.Call(), e.Hide();
                }), this.view.m_window.m_YesBtn.onClick(this, function () {
                    e.onClickSure.Call(), e.Hide();
                }), this.view.m_window.m_NoBtn.onClick(this, function () {
                    e.onClickNo.Call(), e.Hide();
                });
            }
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load(), i.Warn("显示对话框");
        }
        Hide() {
            super.Hide(), this.UnLoad();
        }
        ShowCheckDialog(e, t = null, i = null) {
            this.view.m_window.m_c1.setSelectedIndex(0), this.view.m_window.m_info.text = e,
                this.CleanAllCallBack(), this.onClickOK.AddCallBack(t, i);
        }
        ShowSureDialog(e, t = null, i = null, o = null) {
            this.view.m_window.m_c1.setSelectedIndex(1), this.view.m_window.m_info.text = e,
                this.CleanAllCallBack(), this.onClickSure.AddCallBack(t, i), this.onClickNo.AddCallBack(t, o);
        }
        CleanAllCallBack() {
            this.onClickOK.CleanAllCallBack(), this.onClickNo.CleanAllCallBack(), this.onClickSure.CleanAllCallBack();
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(So);
            return e.name = So.UIName, t.uiName = So.UIName, t;
        }
    }
    So.UIName = "DialogUI";
    class wo extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("BaseUI", "BaseLoadingUI");
        }
        onConstruct() {
            this.m_newYear = this.getControllerAt(0), this.m_c1 = this.getControllerAt(1), this.m_c2 = this.getControllerAt(2),
                this.m_type = this.getControllerAt(3), this.m_n38 = this.getChildAt(0), this.m_n46 = this.getChildAt(1),
                this.m_n25 = this.getChildAt(2), this.m_LoadingFrame = this.getChildAt(3), this.m_LoadingBar = this.getChildAt(4),
                this.m_n34 = this.getChildAt(5), this.m_loadingLable = this.getChildAt(6), this.m_n40 = this.getChildAt(7),
                this.m_n41 = this.getChildAt(8), this.m_n33 = this.getChildAt(9), this.m_ver_Text = this.getChildAt(10),
                this.m_tip1 = this.getChildAt(11), this.m_load_title = this.getChildAt(12), this.m_n43 = this.getChildAt(13),
                this.m_n44 = this.getChildAt(14);
        }
    }
    wo.URL = "ui://3u5yggm9c7k6p";
    class Lo extends w {
        constructor() {
            super(...arguments), this.isOne = !0, this.barWidth = 564, this.isProgress = !1,
                this.simulationValue = 0, this.simulationSpeed = 6;
        }
        Load() {
            if (null == this.view) {
                this.view = this.CreatFGUIViewByView(wo.createInstance()), Laya.loader.getRes("res/BaseUI_atlas0.png").bitmap.lock = !0;
                this.SetGameLoadInfo(), a.Platform == s.TT && (this.view.m_load_title.visible = !0,
                    this.view.m_c1.setSelectedIndex(1)), "fy" == a.HeZuoFang && (this.view.m_n34.visible = !1,
                        this.view.m_n40.visible = !1), s.IS_Android && this.view.m_type.setSelectedIndex(1),
                    this.isOne && (this.isOne = !1);
            }
        }
        ErrorToStr(e) {
            return e.stack ? e.stack : e.message;
        }
        SetGameLoadInfo() {
            this.view.asCom.getChild("ver_Text").asLabel.text = a.v + "(" + a.v_release + a.v_releaseMark.toString() + ")";
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            super.Hide(), this.UnLoad();
        }
        onUpdate() {
            this.view && 0 == this.isProgress && (this.simulationValue += o.TimeDelta * this.simulationSpeed,
                this.simulationValue >= 100 && (this.simulationValue = 100), this.SetProgress(this.simulationValue / 100));
        }
        SetProgress(e) {
            let t = e * this.barWidth;
            t < 30 && (t = 30), this.view.m_LoadingBar.width = t, this.view.m_loadingLable.text = Math.floor(100 * e) + "%";
        }
        ShowProgress(e) {
            if (!(e > .1)) return;
            this.isProgress = !0, this.view.m_tip1.text = e > .95 ? "Decompressing resources. This operation does not consume traffic." : "Loading...";
            let t = e * this.barWidth;
            t < 30 && (t = 30), this.view.m_LoadingBar.width = t, this.view.m_loadingLable.text = Math.floor(100 * e) + "%";
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Lo);
            return e.name = Lo.UIName, t.uiName = Lo.UIName, t;
        }
    }
    Lo.UIName = "LoadingUI";
    class vo extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("BaseUI", "BaseWaitUI");
        }
        onConstruct() {
            this.m_n0 = this.getChildAt(0), this.m_n1 = this.getChildAt(1), this.m_infotext = this.getChildAt(2),
                this.m_t0 = this.getTransitionAt(0), this.m_show = this.getTransitionAt(1);
        }
    }
    vo.URL = "ui://3u5yggm9c7k610";
    class Ao extends w {
        constructor() {
            super(...arguments), this.hideTime = 0;
        }
        Load() {
            null == this.view && (this.view = this.CreatFGUIViewByView(vo.createInstance())),
                console.log("显示wait"), this.hideTime = 3.5;
        }
        UnLoad() {
            null != this.view && (this.view.dispose(), this.view = null);
        }
        Show() {
            super.Show(), this.Load();
        }
        Hide() {
            super.Hide(), this.UnLoad();
        }
        Init(e, t) {
            this.view.m_infotext.text = e, this.hideTime = t;
        }
        onUpdate() {
            this.isShow && (this.hideTime -= .016, this.view.m_n1.rotation += 5.76, this.hideTime < 0 && Cn.UIModule().HideUI(Ao.UIName));
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Ao);
            return e.name = Ao.UIName, t.uiName = Ao.UIName, t.jointOrder = !1, t;
        }
    }
    Ao.UIName = "WaitUI";
    class Uo extends w {
        InitSubUI() {
            this.AddSubUI(Lo.CreatUINode()), this.AddSubUI(Oi.CreatUINode()), this.AddSubUI(So.CreatUINode()),
                this.AddSubUI(Ao.CreatUINode()), this.AddSubUI(Gi.CreatUINode());
        }
        static GetResPaths() {
            return [];
        }
        Load() { }
        UnLoad() { }
        Show() {
            super.Show();
        }
        Hide() {
            super.Hide();
        }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Uo);
            return e.name = Uo.UIName, t.uiName = Uo.UIName, t.jointOrder = !1, t;
        }
    }
    Uo.UIName = "GlobleUI";
    class Po extends w {
        InitSubUI() {
            this.AddSubUI(_o.CreatUINode()), this.AddSubUI(Uo.CreatUINode());
        }
        Load() { }
        UnLoad() { }
        Show() {
            super.Show();
        }
        Hide() {
            super.Hide();
        }
        onUpdate() { }
        static CreatUINode() {
            let e = new Laya.Box(), t = e.addComponent(Po);
            return e.name = Po.UIName, t.uiName = Po.UIName, t.jointOrder = !1, t;
        }
    }
    Po.UIName = "RootUI";
    class Go extends l {
        constructor() {
            super(...arguments), this.ModuleName = "UI模块";
        }
        Init() {
            if ("EN" == a.language && (fairygui.UIPackage.branch = "EN"), "TT" == a.Platform && (fairygui.UIPackage.branch = "TT"),
                Go.Instance = this, super.Init(), Laya.stage.addChild(fairygui.GRoot.inst.displayObject),
                s.IS_KuaiShou) {
                let e = Gs.width, t = Laya.stage.height / Laya.stage.width * Gs.width;
                fairygui.GRoot.inst.displayObject.width = e, fairygui.GRoot.inst.displayObject.height = t,
                    fairygui.GRoot.inst.width = e, fairygui.GRoot.inst.height = t;
            }
            fairygui.GRoot.inst.displayObject.zOrder = 1e3, Laya.Text.defaultFont = "Survivors",
                fairygui.UIConfig.defaultFont = "Survivors", fairygui.UIConfig.packageFileExtension = "zip";
            let e = Po.CreatUINode(), t = e.owner;
            Laya.stage.addChild(t), t.top = 0, t.left = 0, t.right = 0, t.bottom = 0, t.mouseEnabled = !0,
                t.mouseThrough = !0, t.zOrder = 1, Go.Instance.MasterUI().CreatUIList(e), i.Warn("生成结束"),
                Laya.timer.frameLoop(1, this, this.update), this.InitOver();
        }
        update() {
            this.MasterUI().Update();
        }
        ShowUI(e) {
            console.error("Show UI:" + e);
            this.MasterUI().UI_Show(e);
        }
        HideUI(e) {
            this.MasterUI().UI_Hide(e);
        }
        GetUI(e) {
            return this.MasterUI().GetUI(e);
        }
        GetNowTopUIName() {
            return this.MasterUI().GetNowTopUIName();
        }
        GetNowTopUI() {
            return this.MasterUI().GetNowTopUI();
        }
        AddSortFun(e, t, i) {
            return this.MasterUI().AddSortFun(e, t, i);
        }
        HideAllUI() {
            this.MasterUI().UI_ALLHide();
        }
        MasterUI() {
            return h.Instance();
        }
    }
    class To {
        static OnClick(e, t, i) {
            e.onClick(t, function () {
                Cn.AudioModule().PlayOnce(r.GetSound("Click")), i.call(t);
            });
        }
        static GetFairyGuiImage(e) {
            return "ui://InGameUI/" + e;
        }
        static ShowLoading(e) {
            Go.Instance.ShowUI(Lo.UIName), Go.Instance.GetUI(Lo.UIName).ShowProgress(e);
        }
        static HideLoading() {
            Go.Instance.HideUI(Lo.UIName);
        }
        static ShowCheckDialog(e, t = null, i = null) {
            Go.Instance.ShowUI(So.UIName), Go.Instance.GetUI(So.UIName).ShowCheckDialog(e, t, i);
        }
        static ShowSureDialog(e, t = null, i = null, o = null) {
            Go.Instance.ShowUI(So.UIName), Go.Instance.GetUI(So.UIName).ShowSureDialog(e, t, i, o);
        }
        static ShowShortWait(e = "", t = 3.5) {
            Go.Instance.ShowUI(Ao.UIName), Go.Instance.GetUI(Ao.UIName).Init(e, t);
        }
        static HideShortWait() {
            Go.Instance.HideUI(Ao.UIName);
        }
        static ShowTip(e) {
            // Go.Instance.ShowUI(Gi.UIName), 
            // Go.Instance.GetUI(Gi.UIName).ShowMessage(e);
            YYGGames.showTip(e);

        }
        static ShowGetCoin(e, t, i) {
            Cn.UIModule().GetUI(Qi.UIName);
        }
        static NameDisplayProcessing(e, t = 5) {
            // return e.length > t ? e.substr(0, t) + "..." : e;
            return e;
        }
        static FixLabelWidth(e, t) {
            t.asTextField.textWidth > e ? t.scaleX = e / t.asTextField.textWidth : t.scaleX = 1;
        }
        static GetENStrSize(e) {
            return e.length > 150 ? 18 : 22;
        }
        static GetRewardBtnFun(e, t = "default", o = null, n = null, s = 0) {
            if (a.IsFreeVideo || a.IsInWebTest) return console.log("videoPos", t), void e.call(this);
            console.log("当前看视频pos:", t);
            let r = s;
            Cn.DataModule().GetPlatform().PlatformData.UseShare || 1 == r && (r = 0), 0 == r && (Cn.PlatformModule().WatchVideo(e, t, o, n),
                i.Warn("此时调用看视频")), 1 == r && (Cn.PlatformModule().ShareBase(e, null), i.Warn("此时调用分享"));
        }
    }
    class xo {
        static Rare_GetColor(e) {
            return xo["BGRareColor" + e];
        }
        static Rare_GetName(e) {
            return 1 == e ? Cn.DataModule().GetLz().GetText("SkinTry_Lv" + e) : 2 == e ? Cn.DataModule().GetLz().GetText("SkinTry_Lv" + e) : 3 == e ? Cn.DataModule().GetLz().GetText("SkinTry_Lv" + e) : 4 == e ? Cn.DataModule().GetLz().GetText("SkinTry_Lv" + e) : 5 == e ? Cn.DataModule().GetLz().GetText("SkinTry_Lv" + e) : Cn.DataModule().GetLz().GetText("SkinTry_Lv0");
        }
        static GetF1_F2RandomValue(e, t, i = "floor") {
            "floor" == i && (t += 1);
            let o = e + (t - e) * Math.random();
            return "floor" == i && (o = Math.floor(o)), o;
        }
        static GetRandomInt(e) {
            return Math.floor(Math.random() * e);
        }
        static GetRandomValue(e) {
            return !(100 * Math.random() > e);
        }
        static NumTransition_(e) {
            let t = e.split("-"), i = parseInt(t[0]), o = parseInt(t[1]);
            return xo.GetF1_F2RandomValue(i, o);
        }
        static GetWeightRandom(e, t = []) {
            if (t.length > 0) {
                e = [];
                for (let i = 0; i < t.length; i++) e.push(parseInt(t[i]));
            }
            let i = 0;
            for (let t = 0; t < e.length; t++) i += e[t];
            let o = Math.random(), n = 0;
            for (let t = 0; t < e.length; t++) {
                if (o < e[t] / i + n) return t;
                n += e[t] / i;
            }
            return 0;
        }
        static SetRandomList(e) {
            if (null == e || e.length < 1) return e;
            return e.sort(function (e, t) {
                return Math.random() > .5 ? -1 : 1;
            }), e;
        }
        static SetNumPriorityList(e) {
            if (null == e || e.length < 1) return null;
            return e.sort(function (e, t) {
                return t - e;
            }), e;
        }
        static RandomF1F2Num(e, t) {
            let i = [];
            for (let t = 0; t < e; t++) i.push(t);
            i = this.SetRandomList(i);
            let o = [];
            for (let e = 0; e < t; e++) o.push(i[e]);
            return o;
        }
        static GetNewTime() {
            return new Date().getTime();
        }
        static Time_GetNowDayRemaining() {
            let e = o.SystemTime;
            return this.Time_SetTimeTransition(e);
        }
        static Time_SetTimeTransition(e) {
            let t = new Date();
            t.setTime(e);
            let i = t.getDate(), o = t.getHours(), n = t.getMinutes(), s = t.getSeconds(), a = t.getMonth();
            return {
                year: t.getFullYear(),
                month: a,
                day: i,
                hour: o,
                minute: n,
                second: s
            };
        }
        SetFairyGui_List_Opaque(e) {
            e.opaque = !1;
        }
        static Ios_Ios12DownLow(e) {
            let t = ["iPhone 8", "iPhone X", "iPhone 7", "iPhone 6", "iPhone 11", "iPhone SE", "iPad 7", "iPad 8", "iPad 9", "iPad Air 3", "iPad mini 5"];
            for (let i = 0; i < t.length; i++) if (-1 != e.indexOf(t[i])) return console.log("设备为ios low"),
                !0;
            return !1;
        }
        static Time_TransitionMinute(e) {
            let t = Math.floor(e / 1e3 % 60);
            return Math.floor(e / 1e3 / 60 % 60) + "分 " + t + "秒";
        }
        static Time_SecondToMinute(e) {
            let t, i, o, n, s = parseInt(e.toFixed(0)), a = Math.abs(parseInt((100 * e % 100).toFixed(0))), r = Math.floor(s % 60), l = Math.floor(s / 60 % 60);
            return n = a < 10 ? "0" + a : a, 100 == a && (n = 10), t = (i = l < 10 ? "0" + l : l) + ":" + (o = r < 10 ? "0" + r : r) + ":" + n;
        }
        static Time_MinuteTransitionTime(e, t, i) {
            return 1e3 * (i + 60 * t + 60 * e * 60);
        }
        static Time_TransitionHour(e) {
            let t = Math.floor(e / 1e3 % 60), i = Math.floor(e / 1e3 / 60 % 60);
            return " " + Math.floor(e / 1e3 / 60 / 60 % 24) + Cn.DataModule().GetLz().GetText("Hour") + " " + i + Cn.DataModule().GetLz().GetText("Minute") + " " + t + Cn.DataModule().GetLz().GetText("Seconds");
        }
        static Time_TransitionHour2(e) {
            const t = Math.floor(e / 1e3), i = (e % 1e3).toFixed(0);
            return t + "." + (parseInt(i) < 10 ? "0" : "") + i;
        }
        static Time_TransitionDay(e) {
            return Math.floor(e / 864e5) + "天 " + Math.floor(e % 864e5 / 36e5) + "时";
        }
        static Time_Day(e) {
            return Math.floor(e / 864e5);
        }
        static Time_Refresh_Interval(e, t) {
            return t - (e + 288e5) % 864e5 % t;
        }
        static Text_AutoSize(e, t, i) {
            e.text = i;
            const o = e.width;
            o > t && (e.scaleX = t / o);
        }
        static Text_AutoLength(e, t = 6) {
            let i = e;
            // return i.length > t && (i = e.substring(0, t) + "..."), i;
            return i;
        }
        static Animation_Yuan(e, t, i, o, n) {
            let s = i * Math.cos(e), a = i * Math.sin(e);
            t.x = o + s, t.y = n + a;
        }
        static Text_NameRestrict(e) {
            if ("" == e) return To.ShowTip("需要输入昵称"), !1;
            if (e.length >= 17) return To.ShowTip("昵称太长啦"), !1;
            return new RegExp("[\\[\\]《》]").test(e) ? (To.ShowTip("不能包含特殊符号"), !1) : -1 == e.indexOf("\n") && -1 == e.indexOf("\r") || (To.ShowTip("请不要使用换行噢"),
                !1);
        }
        static TextB_StrColor(e, t) {
            return "[color=" + t + "]" + e + "[/color]";
        }
        static List_Destop(e, t) {
            for (let i = 0; i < e.length; i++) if (e[i] == t) return void e.splice(i, 1);
        }
        static List_own_key(e, t) {
            for (let i = 0; i < e.length; i++) if (e[i] == t) return !0;
            return !1;
        }
        static List_DestopIndex(e, t) {
            e.splice(t, 1);
        }
        static SetSortingOrder(e) {
            e.sortingOrder = 100;
        }
        static For_My(e) {
            for (var t in e) console.log(t, e[t]);
        }
        static GoldTransition(e, t = !1, i = 2) {
            return null == e ? "0" : e.toString();
        }
        static Equals(e, t) {
            return e.x === t.x && e.y === t.y && e.z === t.z;
        }
        static ClearSave_Web() {
            a.IsGM && (Laya.LocalStorage.clear(), window.location.reload());
        }
        static ClearSave_Wx() {
            a.IsGM && (Laya.LocalStorage.clear(), s.WX.exitMiniProgram());
        }
        static StringReplaceRegExp(e) {
            e = e.replace(new RegExp("X", "g"), "替换的字符");
        }
        static StringReplace(e, t, i) {
            return e.replace(t, i);
        }
        static StringIsOwnEnglish(e) {
            return !!/[a-zA-Z]/.test(e);
        }
        static String_keywordValueReplace(e, t, i, o, n) {
            let s = e.split(n), a = "";
            for (let e = 0; e < s.length; e++) if (-1 != s[e].indexOf(t + i)) {
                a += s[e].split(i)[0] + i + o + n;
            } else a += s[e] + n;
            return a = a.substring(0, a.length - 1);
        }
        Array_splice() { }
        static EnumTransitionList(e) {
            return Object.keys(e);
        }
        static PrioritySetShow() {
            if (xo.nowPriorityIndex++, xo.PriorityShowList.length < 1 || xo.nowPriorityIndex >= xo.PriorityShowList.length) return void (xo.PriorityShowList = []);
            let e = xo.PriorityShowList[xo.nowPriorityIndex];
            e.ishow ? null != e.succeedCall && e.succeedCall.call(this) : (null != e.failCall && e.failCall.call(this),
                xo.PrioritySetShow());
        }
        static PrioritySetAdd(e) {
            function randomsort(e, t) {
                return t.priorityValue - e.priorityValue;
            }
            xo.nowPriorityIndex = -1;
            var t = e;
            t.sort(randomsort), xo.PriorityShowList = t.sort(randomsort);
        }
        static String_StartAndEnd_Lst(e, t, i) {
            let o = e, n = [], s = 5e3;
            for (; -1 != o.indexOf(t) || s < 0;) {
                s--;
                let e = o.substring(o.indexOf(t), o.indexOf(i) + 1);
                n.push(e), o = o.substring(o.indexOf(i) + 1, o.length);
            }
            return console.log("返回的数值list", n), n;
        }
        static PrioritySetData(e, t, i = null, o = null) {
            return {
                priorityValue: e,
                ishow: t,
                succeedCall: i,
                failCall: o
            };
        }
    }
    xo.Time_Week = 6048e5, xo.Time_OneDay = 864e5, xo.RareColorblack = "#000000", xo.RareColor0 = "#FFFFFF",
        xo.RareColor1 = "#c9e6d4", xo.RareColor2 = "#77f85d", xo.RareColor3 = "#25f7ff",
        xo.RareColor4 = "#FE44FC", xo.RareColor5 = "#FFC807", xo.RareColor6 = "##FF0000",
        xo.RareColor7 = "##FF0000", xo.BGRareColor1 = "#c9e6d4", xo.BGRareColor2 = "#5cf2ff",
        xo.BGRareColor3 = "#f57eff", xo.BGRareColor4 = "#ffa927", xo.timeData = new Date(),
        xo.PriorityShowList = [], xo.nowPriorityIndex = -1;
    class Do {
        constructor() {
            this.hasSaveUserDataKey = "HasSaveUserData1", this.UserDataKey = "UserData1", this.ShareVieoKey = "ShareVieoKey",
                this.isLoadData = !1, this.chooseModeId = "", this.newGetHeroList = [], this.newGetBookList = [],
                this.userId = "", this.uuidIndex = 0;
        }
        Init() {
            this.LoadData();
        }
        LoadData() {
            let e = xo.GetNewTime();
            if ("Save" != Laya.LocalStorage.getItem(this.hasSaveUserDataKey)) Laya.LocalStorage.setItem(this.hasSaveUserDataKey, "Save"),
                this.userData = Cn.ResModule().GetJson(r.UserData).user, this.userData.birthday = e,
                Laya.LocalStorage.setItem(this.UserDataKey, JSON.stringify(this.userData)), i.Warn("模版"),
                Ni.isNewPlayer = !0, Ni.isNew = !0; else {
                let e = Laya.LocalStorage.getItem(this.UserDataKey);
                i.Warn("储存", e), this.userData = JSON.parse(e), i.Warn("储存", this.userData);
            }
            this.isLoadData = !0, i.Warn(this.userData), o.SetSystemTime(e), Mi.SetUserDataLoadEnd();
        }
        ResetData() {
            i.Warn("已重置数据请重启"), Laya.LocalStorage.clear();
        }
        SaveShareVieoCount(e) {
            Laya.LocalStorage.setItem(this.ShareVieoKey, e.toString());
        }
        GetShareVieoCount() {
            let e = Laya.LocalStorage.getItem(this.ShareVieoKey);
            return "NaN" === e || null == e ? 0 : parseInt(e);
        }
        SetHeightRecord(e) {
            this.userData.HeightRecord = e, this.SaveData(), i.Log("记录最高点"), Ci.HeightRecord = Cn.DataModule().GetUser().GetData().HeightRecord;
        }
        SetHaveNewPlayerBox(e) {
            this.userData.HaveNewPlayerBox = e, this.SaveData();
        }
        SetSignBox(e) {
            this.userData.HaveSignBoxNum = e, this.SaveData();
        }
        SaveData() {
            Laya.LocalStorage.setItem(this.UserDataKey, JSON.stringify(this.userData));
        }
        SetNullData() {
            this.userData = Cn.ResModule().GetJson(r.UserData).userData, Laya.LocalStorage.setItem(this.UserDataKey, JSON.stringify(this.userData)),
                Laya.LocalStorage.clear();
        }
        GetData() {
            return this.userData;
        }
        GetSaveKey(e) {
            return Cn.DataModule().GetUser().GetItemList_IdAndType(e, C.SaveData);
        }
        GetDSkinList() {
            let e = [];
            for (let t = 0; t < this.userData.itemList.length; t++) this.userData.itemList[t].type == C.SkinDebris && e.push(this.userData.itemList[t]);
            return e;
        }
        GetSkinList() {
            let e = [];
            for (let t = 0; t < this.userData.itemList.length; t++) this.userData.itemList[t].type == C.Hero && e.push(this.userData.itemList[t]);
            return e;
        }
        SetSkin(e) {
            this.userData.skinUId = e, Cn.DataModule().GetUser().SaveData();
        }
        AddSaveKey(e, t, i = 1, o = 0, n = "") {
            let s = yi.NewUserItemData();
            s.id = e, s.type = C.SaveData, s.data = t, s.count = i, s.buyCount = o, s.tableID = n,
                Cn.DataModule().GetUser().GetItem([s]);
        }
        GetItemList_Id(e) {
            let t = this.userData.itemList;
            for (let i = 0; i < t.length; i++) if (t[i].id == e) return t[i];
            return null;
        }
        GetItemList_TypeAndUuidItem(e, t) {
            let i = this.userData.itemList;
            for (let o = 0; o < i.length; o++) if (i[o].uuid == t && i[o].type == e) return i[o];
            return null;
        }
        GetItemList_IdAndType(e, t) {
            let i = this.userData.itemList;
            for (let o = 0; o < i.length; o++) if (i[o].id == e && i[o].type == t) return i[o];
            return null;
        }
        GetItem(e, t = "") {
            for (let t = 0; t < e.length; t++) e[t].type == C.Coin ? this.AddCoin(e[t].count) : e[t].type == C.Diamond ? this.AddDiamond(e[t].count) : e[t].type == C.Hero ? this.AddHero(e[t]) : this.AddItemList(e[t]);
        }
        AddItemList(e) {
            a.isTestLog && console.log("添加数据", e);
            let t = this.userData.itemList;
            for (let i = 0; i < t.length; i++) if (e.type == t[i].type && e.id == t[i].id) return e.type == C.SaveData ? t[i] = e : t[i].count += e.count,
                void this.SaveData();
            t.push(e), this.SaveData();
        }
        UseItem(e, t) {
            let i = this.GetItemList_IdAndType(e.id, e.type);
            null != i && (i.count -= t), this.SaveData();
        }
        AddCoin(e) {
            this.userData.coin += e, this.SaveData();
        }
        DeductCoin(e) {
            this.userData.coin -= e, this.SaveData();
        }
        AddDiamond(e) {
            this.userData.diamond += e, this.SaveData();
        }
        AddHero(e) {
            this.uuidIndex++, e.uuid = (o.SystemTime + this.uuidIndex).toString(), this.userData.itemList.push(e),
                this.SaveData();
        }
        Hero_IsOwn(e) {
            let t = this.userData.itemList;
            for (let i = 0; i < t.length; i++) if (t[i].type == C.Hero && t[i].id == e) return !0;
            return !1;
        }
        Hero_RemoveHero(e) {
            console.error("出售", e);
            let t = this.userData.itemList;
            for (let i = 0; i < t.length; i++) if (t[i].uuid == e.uuid && t[i].type == e.type) return this.userData.itemList.splice(i, 1),
                console.error("出售完", this.userData.itemList), void this.SaveData();
        }
        SetShareCount(e) {
            this.userData.shareCount += e, this.SaveData();
        }
    }
    class bo {
        Parse(e) {
            var t = e;
            this.datas = [], this.dictionary = [];
            for (var i = 0; i < t.GameRuleDataList.length; i++) this.datas.push(t.GameRuleDataList[i]),
                this.dictionary[this.datas[i].Setting] = t.GameRuleDataList[i];
        }
        Get(e) {
            for (let t = 0; t < this.datas.length; t++) if (this.datas[t].Setting == e) return this.datas[t];
            return console.warn("CanNotFind " + e + " in GameRuleDataHandler"), null;
        }
        GetByKey(e) {
            var t = this.dictionary[e];
            return null == t && console.warn("CanNotFind " + e + " in GameRuleDataHandler"),
                t;
        }
        GetDatas() {
            return this.datas;
        }
        GetSkinLvList() {
            let e = [], t = this.Get("Skinlv1").F1, i = this.Get("Skinlv2").F1, o = this.Get("Skinlv3").F1, n = this.Get("Skinlv4").F1, s = this.Get("Skinlv5").F1;
            return e.push(t), e.push(i), e.push(o), e.push(n), e.push(s), e;
        }
        GetSellSkinCoin(e) {
            let t = this.Get("SellSkinCoin");
            return Number(t["F" + e]);
        }
        GetNowBoxSkinMax() {
            let e = Cn.DataModule().GetUser().GetSaveKey("BoxSkinMax");
            return e ? e.count : 0;
        }
        GetBoxSkinMax() {
            return 6;
        }
    }
    class Ro {
        constructor() {
            this.bannersettings = [], this.LongBannerSetting = [], this.shareList = [], this.gridsettings = [],
                this.LongGridSetting = [];
        }
        Parse(e) {
            // if (Cn.PlatformModule().isLoadConfigOk) return;
            var t = e;
            this.datas = [], this.dictionary = [], this.bannersettings = [], this.LongBannerSetting = [],
                this.gridsettings = [], this.LongGridSetting = [];
            for (var i = 0; i < t.PlatformSettingDataList.length; i++) this.datas.push(t.PlatformSettingDataList[i]),
                this.dictionary[this.datas[i].ID] = t.PlatformSettingDataList[i];
            let o = this.PlatformData.BannerSetting;
            if (null != o) {
                let e = o.split("|");
                for (let t = 0; t < e.length; t++) {
                    let i = e[t].split("_"), o = new No();
                    o.uiId = i[0], o.uiOffset = Number(i[1]), o.bannerType = Number(i[2]), this.bannersettings.push(o);
                }
            }
            let n = this.PlatformData.LongBannerSetting;
            if (null != n) {
                let e = n.split("|");
                for (let t = 0; t < e.length; t++) {
                    let i = e[t].split("_"), o = new No();
                    o.uiId = i[0], o.uiOffset = Number(i[1]), o.bannerType = Number(i[2]), this.LongBannerSetting.push(o);
                }
            }
            let s = this.PlatformData.GridSetting;
            if (null != s) {
                let e = s.split("|");
                for (let t = 0; t < e.length; t++) {
                    let i = e[t].split("_"), o = new No();
                    o.uiId = i[0], o.uiOffset = Number(i[1]), o.bannerType = Number(i[2]), this.gridsettings.push(o);
                }
            }
            let a = this.PlatformData.LongGridSetting;
            if (null != a) {
                let e = a.split("|");
                for (let t = 0; t < e.length; t++) {
                    let i = e[t].split("_"), o = new No();
                    o.uiId = i[0], o.uiOffset = Number(i[1]), o.bannerType = Number(i[2]), this.LongGridSetting.push(o);
                }
            }
        }
        Get(e) {
            for (let t = 0; t < this.datas.length; t++) if (this.datas[t].ID == e) return this.datas[t];
            return console.warn("CanNotFind " + e + " in PlatformSettingDataHandler"), null;
        }
        GetByKey(e) {
            var t = this.dictionary[e];
            return null == t && console.warn("CanNotFind " + e + " in PlatformSettingDataHandler", this.dictionary),
                t;
        }
        GetDatas() {
            return this.datas;
        }
        get PlatformData() {
            return this.Get(a.Platform);
        }
        GetBannerType(e) {
            for (let t = 0; t < this.bannersettings.length; t++) if (this.bannersettings[t].uiId == e) return this.bannersettings[t].bannerType;
            return 0;
        }
        GetLongBannerType(e) {
            for (let t = 0; t < this.LongBannerSetting.length; t++) if (this.LongBannerSetting[t].uiId == e) return this.LongBannerSetting[t].bannerType;
            return 0;
        }
        GetGridType(e) {
            for (let t = 0; t < this.gridsettings.length; t++) if (this.gridsettings[t].uiId == e) return this.gridsettings[t].bannerType;
            return 0;
        }
        GetLongGridType(e) {
            for (let t = 0; t < this.LongGridSetting.length; t++) if (this.LongGridSetting[t].uiId == e) return this.LongGridSetting[t].bannerType;
            return 0;
        }
        GetUIPos(e) {
            for (let t = 0; t < this.gridsettings.length; t++) if (this.gridsettings[t].uiId == e) return this.gridsettings[t].uiOffset;
            return 0;
        }
        GetUILongPos(e) {
            for (let t = 0; t < this.LongGridSetting.length; t++) if (this.LongGridSetting[t].uiId == e) return this.LongGridSetting[t].uiOffset;
            return 0;
        }
        GetUIOffset(e) {
            for (let t = 0; t < this.bannersettings.length; t++) if (this.bannersettings[t].uiId == e) return this.bannersettings[t].uiOffset;
            return 0;
        }
        RandomGetShareImage() {
            return this.shareList[Math.floor(Math.random() * this.shareList.length)];
        }
    }
    class No {
        constructor() {
            this.uiId = "", this.uiOffset = 0, this.bannerType = 0;
        }
    }
    class Mo {
        Parse(e) {
            var t = e;
            this.datas = [], this.dictionary = [];
            for (var i = 0; i < t.LocalizationDataList.length; i++) this.datas.push(t.LocalizationDataList[i]),
                this.dictionary[this.datas[i].code] = t.LocalizationDataList[i];
        }
        GetText(e) {
            let t = this.Get(e);
            return null == t ? "" : "ZH_CN" == a.language ? t.ZH_CN : "EN" == a.language ? t.EN : t.ZH_CN;
        }
        GetTextByPar(e, t = "", i = "", o = "", n = "", s = "") {
            let a = this.GetText(e);
            return "" != t && (a = a.replace("[F1]", t)), "" != i && (a = a.replace("[F2]", i)),
                "" != o && (a = a.replace("[F3]", o)), "" != n && (a = a.replace("[F4]", n)), "" != s && (a = a.replace("[F5]", s)),
                a;
        }
        Get(e) {
            for (let t = 0; t < this.datas.length; t++) if (this.datas[t].code == e) return this.datas[t];
            return console.warn("CanNotFind " + e + " in LocalizationDataHandler"), null;
        }
        GetByKey(e) {
            var t = this.dictionary[e];
            return null == t && console.warn("CanNotFind " + e + " in LocalizationDataHandler"),
                t;
        }
        GetTips() {
            let e = this.GetTipsList();
            return e.length < 1 ? "" : e[xo.GetF1_F2RandomValue(0, e.length - 1)].ZH_CN;
        }
        GetTipsList() {
            let e = [];
            for (let t = 0; t < this.datas.length; t++) -1 != this.datas[t].code.indexOf("Tip_") && e.push(this.datas[t]);
            return e;
        }
        GetDatas() {
            return this.datas;
        }
        GetTalkDatas(e) {
            let t = [], i = "InGameTalk_" + e;
            for (let e = 0; e < this.datas.length; e++) -1 != this.datas[e].code.indexOf(i) && t.push(this.datas[e].ZH_CN);
            return t;
        }
    }
    class ko {
        Parse(e) {
            var t = e;
            console.log("xxx", e), this.datas = [], this.weightDatas = [], this.dictionary = [];
            for (var i = 0; i < t.LotteryDataList.length; i++) this.datas.push(t.LotteryDataList[i]),
                this.dictionary[this.datas[i].LotteryID] = t.LotteryDataList[i];
        }
        Get(e) {
            for (let t = 0; t < this.datas.length; t++) if (this.datas[t].LotteryID == e) return this.datas[t];
            return console.warn("CanNotFind " + e + " in LotteryDataHandler"), null;
        }
        GetByKey(e) {
            var t = this.dictionary[e];
            return null == t && console.warn("CanNotFind " + e + " in LotteryDataHandler"),
                t;
        }
        GetKeyIndex(e, t) {
            let i = [];
            for (let t = 0; t < this.datas.length; t++) this.datas[t].LotteryID == e && i.push(this.datas[t]);
            return i[t];
        }
        GetAllIndex(e) {
            let t = [];
            for (let i = 0; i < this.datas.length; i++) this.datas[i].LotteryID == e && t.push(this.datas[i]);
            return t;
        }
        GetDatas() {
            return this.datas;
        }
        GetReward(e) {
            let t = [], i = e;
            for (let e = 1; e < 10; e++) {
                let o = i + "_" + e, n = this.GetAllIndex(o);
                if (!(n && n.length > 0)) break;
                {
                    let e = [];
                    for (let t = 0; t < n.length; t++) e.push(n[t].Weight);
                    let i = xo.GetWeightRandom(e);
                    if ("Null" == n[i].Bonus) continue;
                    let o = n[i].Bonus;
                    if ("SkinDebris_Random" == o) {
                        let e = Cn.DataModule().GetLocal().Hero.GetDatas(), t = n[i].Amount1, s = n[i].Amount2, a = xo.GetF1_F2RandomValue(t, s);
                        o = C.SkinDebris + "_" + e[xo.GetF1_F2RandomValue(0, e.length - 1)].ID + "_" + a;
                    }
                    t.push(o);
                }
            }
            return a.isTestLog && console.log("获得抽奖数据", t), t;
        }
    }
    class Oo {
        Parse(e) {
            var t = e;
            this.datas = [], this.dictionary = [];
            for (var i = 0; i < t.HeroDataList.length; i++) this.datas.push(t.HeroDataList[i]),
                this.dictionary[this.datas[i].ID] = t.HeroDataList[i];
        }
        Get(e) {
            for (let t = 0; t < this.datas.length; t++) if (this.datas[t].ID == e) return this.datas[t];
            return console.warn("CanNotFind " + e + " in HeroDataHandler"), null;
        }
        GetByKey(e) {
            var t = this.dictionary[e];
            return null == t && console.warn("CanNotFind " + e + " in HeroDataHandler"), t;
        }
        GetDatas() {
            return this.datas;
        }
        GetSkinDebrisIsBuy(e) {
            let t = this.Get(e.id);
            return e.count >= t.NeedSkinDebris;
        }
        GetTryHeroList() {
            let e = [];
            for (let t = 0; t < this.datas.length; t++) this.datas[t].IsTry && !Cn.DataModule().GetUser().Hero_IsOwn(this.datas[t].ID) && e.push(this.datas[t]);
            return e;
        }
        GetAIHeroList() {
            let e = [], t = Cn.DataModule().GetUser().GetData().levelData;
            for (let i = 0; i < this.datas.length; i++) t.win + t.fail >= 2 ? this.datas[i].IsAI && e.push(this.datas[i]) : this.datas[i].IsAI && !this.datas[i].IsCDN && e.push(this.datas[i]);
            return e;
        }
        GetAIHero() {
            let e = this.GetAIHeroList(), t = [];
            for (let i = 0; i < e.length; i++) t.push(e[i].AIWeight);
            return e[xo.GetWeightRandom(t)].ID;
        }
        GetAISkinLv() {
            return xo.GetWeightRandom([1, 70, 80, 90, 100]) + 1;
        }
    }
    class Eo {
        constructor() {
            this.cdnList = [];
        }
        Parse(e) {
            var t = e;
            this.datas = [], this.dictionary = [];
            for (var i = 0; i < t.MapDataList.length; i++) this.datas.push(t.MapDataList[i]),
                this.dictionary[this.datas[i].Date] = t.MapDataList[i];
        }
        Get(e) {
            for (let t = 0; t < this.datas.length; t++) if (this.datas[t].Date == e) return this.datas[t];
            return console.warn("CanNotFind " + e + " in MapDataHandler"), null;
        }
        GetByKey(e) {
            var t = this.dictionary[e];
            return null == t && console.warn("CanNotFind " + e + " in MapDataHandler"), t;
        }
        GetDatas() {
            return this.datas;
        }
        GetSeed(e) {
            if (null != yi.TestMapSeed) return yi.TestMapSeed;
            let t = xo.Time_SetTimeTransition(o.SystemTime), i = t.month.toString(), n = t.day.toString();
            for (let t = 0; t < e.length; t++) {
                let o = e[t].Date.split("_"), s = o[0], a = o[1];
                if (s == i && a == n) return e[t];
            }
            for (let t = 0; t < e.length; t++) {
                if (e[t].Date.split("_")[1] == n) return e[t];
            }
            return console.warn("获取种子失败返回默认种子", i, n), null;
        }
        GetNowSeed() {
            let e = this.cdnList, t = [];
            for (let i = 0; i < e.length; i++) {
                let o = e[i].split(","), n = {
                    Date: o[0],
                    Seed: o[1],
                    TargetTime: o[2]
                };
                t.push(n);
            }
            let i = this.GetSeed(t);
            if (null != i) return i;
            {
                let e = this.GetSeed(this.datas);
                return null != e ? e : this.datas[0];
            }
        }
        Seed_GetTargetTime(e) {
            return 2;
        }
        Seed_Random(e) {
            let t = {
                Date: e.Date,
                Seed: e.Seed,
                TargetTime: e.TargetTime
            }, i = t.Seed.split("|"), o = i[0].split("_"), n = i[1].split("_");
            o = xo.SetRandomList(o), n = xo.SetRandomList(n);
            let s = "";
            for (let e = 0; e < o.length; e++) e == o.length - 1 ? s += o[e] + "|" : s += o[e] + "_";
            for (let e = 0; e < n.length; e++) e == n.length - 1 ? s += n[e] : s += n[e] + "_";
            return t.Seed = s, console.log("新种子", s), t;
        }
        GetNowStar() {
            return 5;
        }
        StarTest() { }
        GetSeedListTime(e) {
            return 0;
        }
    }
    class Bo {
        Parse(e) {
            var t = e;
            this.datas = [], this.dictionary = [];
            for (var i = 0; i < t.PropDataList.length; i++) this.datas.push(t.PropDataList[i]),
                this.dictionary[this.datas[i].ID] = t.PropDataList[i];
        }
        Get(e) {
            for (let t = 0; t < this.datas.length; t++) if (this.datas[t].ID == e) return this.datas[t];
            return console.warn("CanNotFind " + e + " in PropDataHandler"), null;
        }
        GetByKey(e) {
            var t = this.dictionary[e];
            return null == t && console.warn("CanNotFind " + e + " in PropDataHandler"), t;
        }
        GetDatas() {
            return this.datas;
        }
    }
    class Vo {
        Parse(e) {
            var t = e;
            this.datas = [], this.dictionary = [];
            for (var i = 0; i < t.AIWayDataList.length; i++) this.datas.push(t.AIWayDataList[i]),
                this.dictionary[this.datas[i].ID] = t.AIWayDataList[i];
        }
        Get(e) {
            for (let t = 0; t < this.datas.length; t++) if (this.datas[t].ID == e) return this.datas[t];
            return console.warn("CanNotFind " + e + " in AIWayDataHandler"), null;
        }
        GetByKey(e) {
            var t = this.dictionary[e];
            return null == t && console.warn("CanNotFind " + e + " in AIWayDataHandler"), t;
        }
        GetDatas() {
            return this.datas;
        }
    }
    class Ho {
        Parse(e) {
            var t = e;
            this.datas = [], this.dictionary = [];
            for (var i = 0; i < t.QuestDataList.length; i++) this.datas.push(t.QuestDataList[i]),
                this.dictionary[this.datas[i].QuestID] = t.QuestDataList[i];
        }
        Get(e) {
            for (let t = 0; t < this.datas.length; t++) if (this.datas[t].QuestID == e) return this.datas[t];
            return console.warn("CanNotFind " + e + " in QuestDataHandler"), null;
        }
        GetByKey(e) {
            var t = this.dictionary[e];
            return null == t && console.warn("CanNotFind " + e + " in QuestDataHandler"), t;
        }
        GetDatas() {
            return this.datas;
        }
        GetNewPlayerBox() {
            return this.Get("NewPlayerBox").Bonus;
        }
    }
    class Fo {
        constructor() {
            this.localization = new Mo(), this.gameRule = new bo(), this.Hero = new Oo(), this.platform = new Ro(),
                this.Map = new Eo(), this.prop = new Bo(), this.Lottery = new ko(), this.AIWay = new Vo(),
                this.Quest = new Ho();
        }
        Init() {
            this.localization.Parse(Cn.ResModule().GetJson(r.localizationJsonData)), this.gameRule.Parse(Cn.ResModule().GetJson(r.GameRuleData)),
                this.platform.Parse(Cn.ResModule().GetJson(r.PlatformSettingData)), this.Hero.Parse(Cn.ResModule().GetJson(r.HeroData)),
                this.Map.Parse(Cn.ResModule().GetJson(r.MapData)), this.prop.Parse(Cn.ResModule().GetJson(r.PropData)),
                this.AIWay.Parse(Cn.ResModule().GetJson(r.AIWayData)), this.Lottery.Parse(Cn.ResModule().GetJson(r.LotteryData)),
                this.Quest.Parse(Cn.ResModule().GetJson(r.QuestData));
        }
    }
    class Wo extends l {
        constructor() {
            super(...arguments), this.ModuleName = "数据模块", this.user = new Do(), this.local = new Fo();
        }
        Init() {
            Wo.Instance = this, super.Init(), this.InitOver();
        }
        GetLz() {
            return this.local.localization;
        }
        GetUser() {
            return this.user;
        }
        GetLocal() {
            return this.local;
        }
        GetPlatform() {
            return this.local.platform;
        }
    }
    class zo {
        constructor() {
            this.changedSpeed = 10, this.nowValue = 0, this.addIsDown = !1, this.subIsDown = !1,
                this.isUseKey = !0, this.lastDownDir = 0;
        }
        static CreatInputAxis(e, t, i, o = 10) {
            let n = new zo();
            return n.axisName = e, n.AddKey = t, n.SubKey = i, n.changedSpeed = 10, n;
        }
        DetectAndDeal() {
            jo.Instance.IsKeyDown(this.AddKey) && (this.isUseKey = !0, this.addIsDown = !0,
                this.lastDownDir = 1), jo.Instance.IsKeyDown(this.SubKey) && (this.isUseKey = !0,
                    this.subIsDown = !0, this.lastDownDir = -1), jo.Instance.IsKeyUp(this.AddKey) && (this.isUseKey = !0,
                        this.addIsDown = !1), jo.Instance.IsKeyUp(this.SubKey) && (this.isUseKey = !0, this.subIsDown = !1),
                this.isUseKey && (this.addIsDown && !this.subIsDown && (this.lastDownDir = 1), !this.addIsDown && this.subIsDown && (this.lastDownDir = -1),
                    this.addIsDown || this.subIsDown || (this.lastDownDir = 0), this.nowValue = Yt.MoveTowards(this.nowValue, this.lastDownDir, o.TimeDeltaNoScale * this.changedSpeed));
        }
        SetAxisValue(e) {
            this.nowValue = e, this.isUseKey = !1;
        }
        GetValue() {
            return this.nowValue;
        }
    }
    class jo extends l {
        constructor() {
            super(...arguments), this.ModuleName = "输入模块", this.keyUpList = [], this.keyDownList = [],
                this.axiss = [], this.isAdd = !1;
        }
        Init() {
            super.Init(), jo.Instance = this, this.InitOver(), Laya.stage.on(Laya.Event.KEY_DOWN, this, this.onKeyDown),
                Laya.stage.on(Laya.Event.KEY_UP, this, this.onKeyUp), Laya.timer.frameLoop(1, this, this.update),
                Laya.timer.frameLoop(1, this, this.lateUpdate);
        }
        CreatAxis(e, t, i, o = 10) {
            let n = zo.CreatInputAxis(e, t, i, o);
            this.axiss[e] = n;
        }
        GetAxisValue(e) {
            let t = this.axiss[e];
            return null == t ? (i.Warn("没找到这个轴" + e), 0) : t.GetValue();
        }
        SetAxisValue(e, t) {
            let o = this.axiss[e];
            null != o ? o.SetAxisValue(t) : i.Warn("没找到这个轴" + e);
        }
        TriggerKeyUp(e) {
            this.isAdd = !0, this.keyUpList[e] = 1, null != this.keyDownList[e] && (this.keyDownList[e] = 0);
        }
        TriggerKeyDown(e) {
            this.isAdd = !0, 2 != this.keyDownList[e] && (this.keyDownList[e] = 1);
        }
        TriggerKeyClick(e) {
            2 != this.keyDownList[e] && (this.keyDownList[e] = 1);
            let t = this;
            this.TriggerKeyDown(e), Laya.timer.once(100, this, function () {
                t.TriggerKeyUp(e);
            });
        }
        update() {
            for (const e in this.axiss) if (this.axiss.hasOwnProperty(e)) {
                this.axiss[e].DetectAndDeal();
            }
        }
        lateUpdate() {
            for (const e in this.keyUpList) this.keyUpList.hasOwnProperty(e) && (this.keyUpList[e] = 0);
            for (const e in this.keyDownList) this.keyDownList.hasOwnProperty(e) && 1 == this.keyDownList[e] && (this.keyDownList[e] = 2);
        }
        IsKeyUp(e) {
            return 1 == this.keyUpList[e];
        }
        IsKeyDown(e) {
            return 1 == this.keyDownList[e];
        }
        onKeyDown(e) {
            this.TriggerKeyDown(e.keyCode);
        }
        onKeyUp(e) {
            this.TriggerKeyUp(e.keyCode);
        }
    }
    class Ko {
        constructor() {
            this.server = "";//https://conglin.17tcw.com:8701/ssccc/extra/
        }
        Init(e) {
            this.server = e;
        }
        Request(e, t, i, o, n = null, s = "post") {
            let a = new Laya.HttpRequest();
            a.once(Laya.Event.COMPLETE, this, function (e) {
                try {
                    i && o && o.call(this, e);
                } catch (e) {
                    e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                    console.warn("请求出现error", e), i && n && n.call(this, e);
                }
            }), a.once(Laya.Event.ERROR, this, function (e) {
                i && n && n.call(this, e);
            }), a.send(t, JSON.stringify(e), s, "json", ["Content-Type", "application/json"]);
        }
    }
    class Jo extends l {
        constructor() {
            super(...arguments), this.ModuleName = "网络模块", this.httpClient = new Ko();
        }
        Init() {
            Jo.Instance = this, super.Init(), this.InitOver();
        }
        Request(e, t, i, o, n, s = !0, a = "post") {
            s && To.ShowShortWait("加载中", 10), this.httpClient.Request(e, t, i, function (e) {
                i && o && (o.call(i, e), To.HideShortWait());
            }, function () {
                i && n && (n.call(i), To.HideShortWait());
            }, a);
        }
    }
    class Yo {
        constructor(e) {
            this.name = "BitSetException", this.message = "", this.message = e;
        }
        toString() {
            return "{" + this.name + ": " + this.message + "}";
        }
    }
    !function (e) {
        e[e.OneZero = 0] = "OneZero", e[e.Hex = 1] = "Hex", e[e.Base64 = 2] = "Base64";
    }(_ || (_ = {}));
    class Xo {
        constructor(e) {
            if (void 0 === e) throw new Yo("Constructor for 'undefined' is not implemented!");
            if ("number" == typeof e) this.assertLEN(e), this.buf = new Uint32Array((e + 31) / 32 | 0),
                this.len = e; else if (e instanceof Xo) this.init(e.buf), this.len = e.len; else if (e instanceof ArrayBuffer) this.init(new Uint32Array(e)); else {
                    if (!(e instanceof Uint32Array)) throw new Yo(`Constructor for type: '${typeof e}' is not implemented!`);
                    this.init(e);
                }
        }
        buffer() {
            return this.buf;
        }
        init(e) {
            this.assertLEN(32 * e.length), this.len = 32 * e.length, this.buf = new Uint32Array(e.length);
            for (let t = 0; t < e.length; t++) this.buf[t] = e[t];
        }
        assertEQ(e) {
            if (this.len !== e.len) throw new Yo("Length of two BitSet objects not equal!");
        }
        assertLEN(e) {
            if (void 0 === e) throw new Yo("Length of BitSet not defined!");
            if (e <= 0) throw new Yo("Length of BitSet has to be greater than zero!");
            if (e !== (0 | e)) throw new Yo("Length of BitSet has to be an integer value!");
            if (e % 32 != 0) throw new Yo("Length of BitSet have to be the multiply of 32 bit!");
        }
        assertIDX(e) {
            if (e != (0 | e)) throw new Yo("Index has to be an integer value!");
            if (e < 0) throw new Yo("Index out of range: index has to be greater than 0!");
            if (e >= this.len) throw new Yo("Index out of range: index has to be lower than length!");
        }
        clone() {
            return new Xo(this);
        }
        resize(e) {
            if (this.assertLEN(e), this.len !== e) {
                let t = new Uint32Array((e + 31) / 32 | 0), i = this.buf;
                for (let e = 0; e < this.buf.length && e < t.length; e++) t[e] = i[e];
                this.buf = t, this.len = e;
            }
            return this;
        }
        range(e, t) {
            void 0 === t && (t = this.len - 1), this.assertIDX(e), this.assertIDX(t);
            let i = t - e + 1;
            if (i % 32 != 0) throw new Yo("Range has to be multiply of 32 bits!");
            let o = new Xo(i);
            for (let i = e, n = 0; i <= t; i++, n++) !0 === this.isset(i) && o.set(n);
            return null;
        }
        length() {
            return this.len;
        }
        set(e, t) {
            if (void 0 !== e) if (this.assertIDX(e), null == t) this.buf[e / 32 | 0] |= 1 << e % 32; else {
                this.assertIDX(t);
                for (let i = e; i <= t; i++) this.buf[i / 32 | 0] |= 1 << i % 32;
            } else this.buf.fill(4294967295);
            return this;
        }
        unset(e, t) {
            if (void 0 !== e) if (this.assertIDX(e), null == t) this.buf[e / 32 | 0] &= ~(1 << e % 32); else {
                this.assertIDX(t);
                for (let i = e; i <= t; i++) this.buf[e / 32 | 0] &= ~(1 << i % 32);
            } else this.buf.fill(0);
            return this;
        }
        and(e) {
            this.assertEQ(e);
            let t = this.buf, i = t.length, o = e.buf;
            for (let e = 0; e < i; e++) t[e] &= o[e];
            return this;
        }
        or(e) {
            this.assertEQ(e);
            let t = this.buf, i = t.length, o = e.buf;
            for (let e = 0; e < i; e++) t[e] |= o[e];
            return this;
        }
        xor(e) {
            this.assertEQ(e);
            let t = this.buf, i = t.length, o = e.buf;
            for (let e = 0; e < i; e++) t[e] ^= o[e];
            return this;
        }
        nand(e) {
            return this.and(e).not();
        }
        nor(e) {
            return this.or(e).not();
        }
        equal(e) {
            this.assertEQ(e);
            let t = this.buf, i = t.length, o = e.buf;
            for (let e = 0; e < i; e++) if (t[e] !== o[e]) return !1;
            return !0;
        }
        not() {
            let e = this.buf, t = e.length;
            for (let i = 0; i < t; i++) e[i] = ~e[i];
            return this;
        }
        isset(e) {
            if (void 0 === e) {
                let e = this.buf, t = e.length;
                for (let i = 0; i < t; i++) if (0 !== e[i]) return !0;
                return !1;
            }
            return this.assertIDX(e), 0 != (this.buf[e / 32 | 0] & 1 << e % 32);
        }
        static stringify(e, t) {
            let i = e.len, o = (e.buf.length, "");
            if (void 0 === t || t === _.OneZero) {
                t === _.OneZero && (o = `BitSet:01(${i}):`);
                for (let t = i - 1; t >= 0; t--) !0 === e.isset(t) ? o += "1" : o += "0";
                return o;
            }
            return null;
        }
        static parseOneZero(e) {
            let t = e.length, i = e;
            if (0 === e.indexOf("BitSet:01")) {
                let o = /^BitSet:01\((\d+)\):([01]+)/g.exec(e);
                if (null === o) throw new Yo("Parse OneZero format (prefixed) failed - syntax error!");
                if (t = parseInt(o[1]), o[2].length !== t) throw new Yo("Parse OneZero format (prefixed) failed - length mismatch!");
                i = o[2];
            }
            let o = new Xo(t);
            for (let e = 0; e < t; e++) if ("1" === i.charAt(e)) o.set(t - e - 1); else if ("0" !== i.charAt(e)) throw new Yo("Parse OneZero format failed zero-one string expected - syntax error!");
            return o;
        }
    }
    class qo {
        static IsInclude(e, t) {
            let i = this.tempBitSet2.buffer();
            for (let t = 0; t < e.buffer().length; t++) i[t] = e.buffer()[t];
            return this.tempBitSet2.and(t).equal(e);
        }
        static CopyToTempBitSet(e) {
            let t = this.tempBitSet.buffer();
            for (let i = 0; i < e.buffer().length; i++) t[i] = e.buffer()[i];
            return this.tempBitSet;
        }
    }
    qo.ComponentCount = 96, qo.emptyBitSet = new Xo(qo.ComponentCount), qo.tempBitSet = new Xo(qo.ComponentCount),
        qo.tempBitSet2 = new Xo(qo.ComponentCount);
    class Zo {
        constructor() {
            this._id = 0, this._isActive = !0, this.components = {}, this._componentIdMask = new Xo(qo.ComponentCount),
                this.destoryed = !1;
        }
        get isActive() {
            return this._isActive;
        }
        get id() {
            return this._id;
        }
        get componentIdMask() {
            return this._componentIdMask;
        }
        Init(e, t) {
            this._id = e, this._world = t;
        }
        AddComponentAdv(e, t) {
            const i = e.id;
            if (null != this.components[i]) return;
            let o = t;
            return o.InitComponentId(i), this._componentIdMask.set(i), this.components[i] = o,
                this._world.AddToGroup(this, this._componentIdMask), this._world.onAddComponent.Call(this, this.components[i]),
                o;
        }
        GetComponents() {
            return this.components;
        }
        AddComponent(e) {
            const t = e.id;
            if (null != this.components[t]) return;
            let i = new e();
            return i.InitComponentId(t), this._componentIdMask.set(t), this.components[t] = i,
                this._world.AddToGroup(this, this._componentIdMask), this._world.onAddComponent.Call(this, this.components[t]),
                i;
        }
        GetComponent(e) {
            return this.components[e.id];
        }
        RemoveComponent(e) {
            const t = e.id;
            if (null == this.components[t]) return;
            let i = qo.CopyToTempBitSet(this._componentIdMask);
            this._componentIdMask.unset(t), this._world.RemoveFromGroup(this, i, this._componentIdMask),
                this._world.onRemoveComponent.Call(this, this.components[t]), delete this.components[t];
        }
        HasComponent(e) {
            return !!this._componentIdMask.isset(e);
        }
        Destory() {
            if (this.destoryed) return;
            this.destoryed = !0;
            const e = Object.keys(this.components), t = e.length;
            for (let i = 0; i < t; i++) {
                let t = Number(e[i]), o = qo.CopyToTempBitSet(this._componentIdMask);
                this._componentIdMask.unset(t), this._world.RemoveFromGroup(this, o, this._componentIdMask),
                    null != this.components[t] && this._world.onRemoveComponent.Call(this, this.components[t]);
            }
            this._world.DestoryEntity(this);
        }
        IsDestory() {
            return this.destoryed;
        }
        SetActive(e) {
            this._isActive = e, this._world.SetActiveEntity(this);
        }
    }
    class Qo {
        constructor() {
            this.entitysMap = {};
        }
        Init(e, t) {
            this.componentIdMask = e.clone(), this._entitysCache = [];
            for (let e = 0; e < t.length; e++) qo.IsInclude(this.componentIdMask, t[e].componentIdMask) && (this.entitysMap[t[e].id] = t[e],
                this._entitysCache.push(t[e]));
        }
        Remove(e, t, i) {
            if (qo.IsInclude(this.componentIdMask, t) && !qo.IsInclude(this.componentIdMask, i) && e.id in this.entitysMap) {
                delete this.entitysMap[e.id];
                const t = Object.keys(this.entitysMap), i = t.length;
                this._entitysCache = new Array(i);
                for (let e = 0; e < i; e++) this._entitysCache[e] = this.entitysMap[t[e]];
            }
        }
        Add(e, t) {
            qo.IsInclude(this.componentIdMask, t) && null == this.entitysMap[e.id] && (this.entitysMap[e.id] = e,
                this._entitysCache.push(e));
        }
        GetEntitys(e) {
            let t = [];
            for (let i = 0; i < this._entitysCache.length; i++) (this._entitysCache[i].isActive || e) && t.push(this._entitysCache[i]);
            return t;
        }
    }
    class $o {
        constructor() {
            this.callList = [];
        }
        AddCallBack(e, t) {
            if (null != t && null != e) {
                let i = new en();
                i.fun = t, i.target = e, this.callList.push(i);
            }
        }
        RemoveCallBack(e, t) {
            for (let i = 0; i < this.callList.length; i++) this.callList[i].target == e && this.callList[i].fun == t && this.callList.splice(i, 1);
        }
        Call(e, ...t) {
            let i = this.callList.concat();
            for (let o = 0; o < i.length; o++) {
                let n = i[o];
                n.target && n.fun.call(n.target, e, ...t);
            }
        }
        CleanAllCallBack() {
            this.callList = [];
        }
    }
    class en { }
    class tn {
        constructor() {
            this.idIndex = 0, this.entitys = [], this.groups = {}, this.entitysMap = {}, this.onAddComponent = new $o(),
                this.onRemoveComponent = new $o(), this.onCreatEntity = new $o(), this.onDestroyEntity = new $o(),
                this.onActiveEntity = new $o(), bt.ComponentIdInit();
        }
        CreatEntity() {
            let e = new Zo();
            return e.Init(this.idIndex, this), this.entitys.push(e), this.entitysMap[this.idIndex] = e,
                this.onCreatEntity.Call(e), this.idIndex++, e;
        }
        GetEntityByID(e) {
            return this.entitysMap[e];
        }
        GetAllEntity() {
            let e = [];
            for (let t = 0; t < this.entitys.length; t++) e.push(this.entitys[t]);
            return e;
        }
        GetEntitys(e, t = !1) {
            let i = "";
            qo.tempBitSet.unset();
            for (let t = 0; t < e.length; t++) i += e[t] + "_", qo.tempBitSet.set(e[t]);
            if (null == this.groups[i]) {
                let e = new Qo();
                e.Init(qo.tempBitSet, this.entitys), this.groups[i] = e;
            }
            return this.groups[i].GetEntitys(t);
        }
        GetEntitysByMatcher(e, t = !1) {
            if (null == this.groups[e.id]) {
                let t = new Qo();
                t.Init(e.mask, this.entitys), this.groups[e.id] = t;
            }
            return this.groups[e.id].GetEntitys(t);
        }
        SetActiveEntity(e) {
            this.onActiveEntity.Call(e);
        }
        DestoryEntity(e) {
            for (let t = 0; t < this.entitys.length; t++) if (this.entitys[t].id == e.id) {
                this.entitys.splice(t, 1), this.onDestroyEntity.Call(e), delete this.entitysMap[e.id];
                break;
            }
            const t = Object.keys(this.groups), i = t.length;
            for (let o = 0; o < i; o++) {
                this.groups[t[o]].Remove(e, e.componentIdMask, qo.emptyBitSet);
            }
        }
        GetSingleCompoent(e) {
            const t = e.id;
            let i = this.GetEntitys([t]);
            return i.length > 0 ? i[0].GetComponent(e) : null;
        }
        GetSingleCompoentEntity(e) {
            const t = e.id;
            let i = this.GetEntitys([t]);
            return i.length > 0 ? i[0] : null;
        }
        DestoryAllEntitys() {
            let e = this.GetAllEntity();
            for (let t = 0; t < e.length; t++) e[t].Destory();
            this.idIndex = 0, this.entitys = [], this.groups = {}, this.entitysMap = {};
        }
        RemoveFromGroup(e, t, i) {
            const o = Object.keys(this.groups), n = o.length;
            for (let s = 0; s < n; s++) {
                this.groups[o[s]].Remove(e, t, i);
            }
        }
        AddToGroup(e, t) {
            const i = Object.keys(this.groups), o = i.length;
            for (let n = 0; n < o; n++) {
                this.groups[i[n]].Add(e, t);
            }
        }
    }
    class on {
        constructor(e) {
            this.systems = [], this.world = e, this.world.onAddComponent.AddCallBack(this, this.OnAddComponent),
                this.world.onRemoveComponent.AddCallBack(this, this.OnRemoveComponent), this.world.onActiveEntity.AddCallBack(this, this.OnEntityActiveChanged);
        }
        AddSystem(e) {
            e.LoadWorld(this.world), this.systems.push(e);
        }
        RemoveSystem(e) {
            for (let t = 0; t < this.systems.length; t++) this.systems[t].systemName == e && (this.systems[t].Destroy(),
                this.systems.splice(t, 1));
        }
        DestroyAllSystem() {
            for (let e = 0; e < this.systems.length; e++) this.systems[e].Destroy();
            this.systems = [];
        }
        OnAddComponent(e, t) {
            for (let i = 0; i < this.systems.length; i++) this.systems[i].OnAddComponent(e, t);
        }
        OnRemoveComponent(e, t) {
            for (let i = 0; i < this.systems.length; i++) this.systems[i].OnRemoveComponent(e, t);
        }
        OnEntityActiveChanged(e) {
            for (let t = 0; t < this.systems.length; t++) this.systems[t].OnEntityActiveChanged(e);
        }
        InitSystems() {
            for (let e = 0; e < this.systems.length; e++) this.systems[e].Init();
        }
        UpdateSystems() {
            for (let e = 0; e < this.systems.length; e++) this.systems[e].Update();
        }
        LateUpdateSystems() {
            for (let e = 0; e < this.systems.length; e++) this.systems[e].LateUpdate();
        }
        FixedUpdateSystems() {
            for (let e = 0; e < this.systems.length; e++) this.systems[e].FixedUpdate();
        }
    }
    class nn {
        constructor() {
            this.packName = "", this.path = "", this.isLoader = !1, this.isLoading = !1, this.isInsideMode = !1;
        }
        Init(e, t) {
            this.packName = e, this.path = t;
        }
        StartLoad() {
            this.spineTemplet = new Laya.SpineTemplet(Laya.SpineVersion.v4_0), this.spineTemplet.loadAni(this.path),
                this.spineTemplet.on(Laya.Event.COMPLETE, this, this.parseComplete), this.isLoading = !0;
        }
        StartLoad2() {
            this.insideTemplet = new Laya.Templet(), this.insideTemplet.on(Laya.Event.COMPLETE, this, this.parseComplete),
                this.insideTemplet.loadAni(this.path), this.isLoading = !0;
        }
        parseComplete() {
            this.isLoader = !0, this.isLoading = !1;
        }
        Destory() {
            this.spineTemplet && this.spineTemplet.destroy(), this.insideTemplet && this.insideTemplet.destroy();
        }
    }
    var sn, an, rn = Laya.Loader;
    class ln {
        constructor() {
            this.resList = [], this.spines = [], this.progress = 0, this.target = null, this.onComplete = null,
                this.onResLoad = null, this.onResErro = null, this.isResLoadOK = !1;
        }
        AddImage(e) {
            this.resList.push({
                url: e,
                type: rn.IMAGE
            });
        }
        AddTEXTURE2D(e) {
            this.resList.push({
                url: e,
                type: rn.TEXTURE2D
            });
        }
        AddSound(e) {
            this.resList.push({
                url: e,
                type: rn.SOUND
            });
        }
        AddPrefab(e) {
            this.resList.push({
                url: e,
                type: rn.PREFAB
            });
        }
        AddJson(e) {
            this.resList.push({
                url: e,
                type: rn.JSON
            });
        }
        AddSpine(e, t, i = !1) {
            let o = new nn();
            o.Init(e, t), o.isInsideMode = i, this.spines.push(o);
        }
        AddATLAS(e) {
            this.resList.push({
                url: e,
                type: rn.ATLAS
            });
        }
        Add3D(e) {
            this.resList.push({
                url: e
            });
        }
        AddMESH(e) {
            this.resList.push({
                url: e,
                type: rn.MESH
            });
        }
        AddBUFFER(e) {
            this.resList.push({
                url: e,
                type: rn.BUFFER
            });
        }
        AddZip(e) {
            this.resList.push({
                url: e,
                type: "Zip"
            });
        }
        StartLoad(e = null, t = null, i = null, o = null, n = "Default", s = !1) {
            this.target = e, this.onComplete = t, this.onResLoad = i, this.onResErro = o;
            let a = null, r = null;
            null != e && (a = Laya.Handler.create(this, this.OnLoadComplete_In), r = Laya.Handler.create(this, this.OnResLoad_In, null, !1)),
                s || Laya.loader.offAll(null);
            for (let e = 0; e < this.resList.length; e++)
                Laya.loader.setGroup(this.resList[e].url, n);

            Laya.loader.create(this.resList, a, r),

                Laya.loader.on(Laya.Event.ERROR, this, this.OnErro_In),
                0 == this.resList.length && (this.isResLoadOK = !0), this.spines.length > 0 && Laya.timer.frameOnce(1, this, this.loop),
                0 == this.resList.length && 0 == this.spines.length && this.onComplete.call(this.target);
        }
        OnLoadComplete_In() {
            this.isResLoadOK = !0, 0 == this.spines.length && this.onComplete && this.onComplete.call(this.target);
        }
        OnResLoad_In(e) {
            this.progress = e, this.spines.length > 0 || this.onResLoad && this.onResLoad.call(this.target, this.progress);
        }
        OnErro_In(e) {
            null != this.onResErro && this.onResErro.call(this.target, e);
        }
        loop() {
            let e = this.spines.length, t = 0;
            for (let e = 0; e < this.spines.length; e++) this.spines[e].isLoader && t++;
            if (this.isResLoadOK && t == e) return this.onResLoad && this.onResLoad.call(this.target, .8 * this.progress + t / e * .3),
                void (this.onComplete && this.onComplete.call(this.target));
            this.onResLoad && this.onResLoad.call(this.target, .8 * this.progress + t / e * .3),
                Laya.timer.frameOnce(1, this, this.loop);
        }
    }
    class hn extends Laya.Script {
        UseDestory() {
            this.pool.put(this.owner);
        }
    }
    class dn {
        constructor() {
            this.poolName = "", this.nodeType = 0, this.usePositionHide = !1, this.nodesList = [],
                this.layer = 0;
        }
        put(e) {
            this.usePositionHide ? (this.nodeType == dn.nodeType_Sprite2D && (e.x = -1e3), this.nodeType == dn.nodeType_Sprite2DAni && (e.x = -1e3),
                this.nodeType == dn.nodeType_Sprite3D && (e.transform.localPositionY = -1e4)) : (e.active = !1,
                    this.nodeType == dn.nodeType_Sprite2D && (e.visible = !1), this.nodeType == dn.nodeType_Sprite2DAni && (e.visible = !1),
                    this.nodeType == dn.nodeType_Spine2D && (e.visible = !1, e.filters = null)), this.parent.addChild(e);
            let t = e.getComponent(hn);
            null == t ? (t = e.addComponent(hn)).pool = this : t.pool = this, this.nodesList.push(e);
        }
        get() {
            let e = this.nodesList.shift();
            return e.active = !0, this.usePositionHide || (this.nodeType == dn.nodeType_Sprite2D && (e.visible = !0,
                e.alpha = 1), this.nodeType == dn.nodeType_Sprite2DAni && (e.visible = !0, e.alpha = 1),
                this.nodeType == dn.nodeType_Spine2D && (e.visible = !0)), e;
        }
        size() {
            return this.nodesList.length;
        }
        CreatNode() {
            if (this.nodeType == dn.nodeType_Sprite2D) {
                let e = new Laya.Sprite();
                return e.loadImage(this.layaTexPath), e.pivot(this.layaAnchor.x, this.layaAnchor.y),
                    e.addComponent(hn).pool = this, this.parent.addChild(e), e;
            }
            if (this.nodeType == dn.nodeType_Sprite2DAni) {
                let e = new Laya.Animation();
                return e.pivot(this.layaAnchor.x, this.layaAnchor.y), e.addComponent(hn).pool = this,
                    this.parent.addChild(e), e;
            }
            if (this.nodeType == dn.nodeType_Spine2D) {
                let e = Cn.ResModule().GetSpine(this.poolName);
                if (e.isInsideMode) {
                    let t = e.insideTemplet.buildArmature(0);
                    return t.addComponent(hn).pool = this, this.parent.addChild(t), t;
                }
                {
                    let t = e.spineTemplet.buildArmature();
                    return t.addComponent(hn).pool = this, this.parent.addChild(t), t;
                }
            }
            if (this.nodeType == dn.nodeType_Sprite3D) {
                let e = Laya.Sprite3D.instantiate(this.sprite3d, null, !1, new Laya.Vector3(0, 0, 0));
                return this.parent.addChild(e), e.addComponent(hn).pool = this, e;
            }
            return null;
        }
        Clear() {
            for (let e = 0; e < this.nodesList.length; e++) this.nodesList[e].destroy();
            this.nodesList = [], this.sprite3d && this.sprite3d.destroy(), this.sprite3d = null,
                this.parent = null;
        }
    }
    dn.nodeType_Sprite3D = 0, dn.nodeType_Sprite2D = 1, dn.nodeType_Sprite2DAni = 3,
        dn.nodeType_Spine2D = 2;
    class mn {
        constructor() {
            this.pools = [];
        }
        GetPool(e) {
            return this.pools[e];
        }
        GetObject(e) {
            if (this.pools[e]) {
                if (this.pools[e].size() > 0) {
                    return this.pools[e].get();
                }
                return this.pools[e].CreatNode();
            }
            return i.Warn("拿取时 没有这个对象池" + e), null;
        }
        PutObjectToPool(e, t) {
            this.pools[e] ? this.pools[e].put(t) : i.Warn("移除时 没这个对象池" + e);
        }
        CreatSpine2DNodePool(e, t, i = 0, o = !1) {
            let n = new dn();
            n.parent = t, n.nodeType = dn.nodeType_Spine2D, n.usePositionHide = o, n.poolName = e,
                n.layer = i, this.pools[e] = n;
        }
        Creat2DSpriteNodePool(e, t, i, o, n = 0, s = !1) {
            let a = new dn();
            a.parent = t, a.nodeType = dn.nodeType_Sprite2D, a.usePositionHide = s, a.poolName = e,
                a.layer = n, a.layaAnchor = new Laya.Vector2(o.x, o.y), a.layaTexPath = i, this.pools[e] = a;
        }
        Creat2DSpriteAniNodePool(e, t, i, o, n = 0, s = !1) {
            let a = new dn();
            a.parent = t, a.nodeType = dn.nodeType_Sprite2DAni, a.usePositionHide = s, a.poolName = e,
                a.layer = n, a.layaAnchor = new Laya.Vector2(o.x, o.y), a.layaTexPath = i, this.pools[e] = a;
        }
        Creat3DNodePool(e, t, i, o = 0, n = !1) {
            if (null != this.pools[e]) return;
            let s = new dn();
            s.sprite3d = t, s.sprite3d.active = !1, s.parent = i, s.nodeType = dn.nodeType_Sprite3D,
                s.usePositionHide = n, s.poolName = e, s.layer = o, this.pools[e] = s;
        }
        ClearPoolByLayer(e) {
            for (const t in this.pools) if (this.pools.hasOwnProperty(t)) {
                const i = this.pools[t];
                i.layer == e && (i.Clear(), delete this.pools[t]);
            }
        }
        ClearAll() {
            for (const e in this.pools) if (this.pools.hasOwnProperty(e)) {
                this.pools[e].Clear(), delete this.pools[e];
            }
        }
    }
    class cn {
        constructor() {
            this.pool = new mn(), this.prefabRootDatas = [];
        }
        Init(e, t) {
            this.elementRoot = e, this.elementRoot2D = t;
        }
        LoadPrefabJsonData(e) {
            var t = e;
            for (let e = 0; e < t.list.length; e++) t.list[e].isPrefab && (this.prefabRootDatas[t.list[e].name] = t.list[e]);
        }
        GetPrefabData(e) {
            return this.prefabRootDatas[e];
        }
        GetPrefabComponentData(e, t) {
            let i = this.GetPrefabData(e);
            for (let e = 0; e < i.list.length; e++) if (i.list[e].name == t) return i.list[e].component;
        }
        CreatPre(e, t) {
            let i = [];
            for (let o = 0; o < t; o++) i.push(this.Creat3DRender(e));
            Laya.timer.once(500, this, function () {
                for (let o = 0; o < t; o++) this.Remove3DRender(i[o], e);
            });
        }
        GetPool(e) {
            return this.pool.pools[e];
        }
        Creat2DSprite(e) {
            return this.pool.GetObject(e);
        }
        Remove2DSprite(e) {
            e.getComponent(hn).UseDestory();
        }
        Creat3DRender(e) {
            return this.pool.GetObject(e);
        }
        Remove3DRender(e) {
            null != e && null != e.getComponent(hn) && e.getComponent(hn).UseDestory();
        }
        Clear() {
            this.pool.ClearAll();
        }
        CompileShader(e, t, i, o) {
            let n = new Laya.Camera(0, .1, 100), s = [];
            n.clearFlag = Laya.BaseCamera.CLEARFLAG_SOLIDCOLOR, n.fieldOfView = 45, this.elementRoot.addChild(n),
                n.transform.localPosition = new Laya.Vector3(0, 0, 0), n.transform.localRotationEuler = new Laya.Vector3(0, 0, 0);
            for (let t = 0; t < e.length; t++) {
                let i = this.Creat3DRender(e[t]);
                i.transform.localPosition = new Laya.Vector3(0, 0, -2), i.active = !0, s.push(i);
            }
            let a = this;
            Laya.timer.once(1e3 * t, this, function () {
                for (let e = 0; e < s.length; e++) s[e].active = !1, a.Remove3DRender(s[e]);
                n.destroy(), o.call(i);
            });
        }
    }
    class un {
        static Init() {
            console.log("修改Laya引擎库逻辑"), this.Init_LayaCore();
        }
        static Init_LayaCore() {
            un.InitProtectMouseMove();
        }
        static InitProtectMouseMove() {
            let e = Laya.TouchManager.I;
            Laya.TouchManager.I.onMouseMove = function (t, i) {
                var o, n;
                e.enable && ((o = e.getTouchFromArr(i, e.preOvers)) ? (o.tar[un.Attr_ProtectMouseMove] || (e.checkMouseOutAndOverOfMove(t, o.tar),
                    o.tar = t), n = e.getEles(o.tar, null, Laya.TouchManager._tEleArr)) : (n = e.getEles(t, null, Laya.TouchManager._tEleArr),
                        e.sendEvents(n, Laya.Event.MOUSE_OVER), e.preOvers.push(e.createTouchO(t, i))),
                    e.sendEvents(n, Laya.Event.MOUSE_MOVE), e._clearTempArrs());
            }, Laya.TouchManager.I.onMouseUp = function (t, i, o = !1) {
                if (e.enable) {
                    var n, s, a, r, l, h, d, m;
                    if (s = e.getEles(t, null, Laya.TouchManager._tEleArr), e.sendEvents(s, o ? Laya.Event.MOUSE_UP : Laya.Event.RIGHT_MOUSE_UP),
                        m = o ? e.preDowns : e.preRightDowns, n = e.getTouchFromArr(i, m)) {
                        var c, u = Laya.Browser.now();
                        if (c = u - e._lastClickTime < 300, e._lastClickTime = u, t == n.tar) d = s; else for (a = e.getEles(n.tar, null, Laya.TouchManager._oldArr),
                            (d = Laya.TouchManager._newArr).length = 0, l = a.length, r = 0; r < l; r++) h = a[r],
                                s.indexOf(h) >= 0 && d.push(h);
                        d.length > 0 && e.sendEvents(d, o ? Laya.Event.CLICK : Laya.Event.RIGHT_CLICK),
                            o && c && e.sendEvents(d, Laya.Event.DOUBLE_CLICK), e.removeTouchFromArr(i, m),
                            n.tar = null, Laya.Pool.recover("TouchData", n);
                    }
                    (n = e.getTouchFromArr(i, e.preOvers)) && ((d = e.getEles(n.tar, null, d)) && d.length > 0 && e.sendEvents(d, Laya.Event.MOUSE_OUT),
                        e.removeTouchFromArr(i, e.preOvers), n.tar = null, Laya.Pool.recover("TouchData", n)),
                        e._clearTempArrs();
                }
            };
        }
        static SetSpriteProtectMouseMove(e, t) {
            e[un.Attr_ProtectMouseMove] = t;
        }
        static InterceptException_SimpleSingleLidy(e) {
            let t = e._input._touches;
            t.add = function (e) {
                -1 === e._getIndexInList() ? (t._add(e), e._setIndexInList(t.length++)) : console.warn("[Intercept Exception] SimpleSingleLidy");
            };
        }
    }
    un.Attr_ProtectMouseMove = "protectMouseMove";
    class pn {
        constructor() {
            this.nowScenePath = "", this.scenePath = "", this.progress = 0, this.isEcsInit = !1,
                this.isSceneLoad = !1, this.isNecessaryResLoadOver = !1, this.isAwakeOver = !1,
                this.sceneProgress = .34, this.necessaryProgress = .34, this.otherProgress = .32,
                this.delayStartGame = 0, this.onStartGame = new $o(), this.isLoadFailed = !1, this.isDispose = !1;
        }
        StartGame() {
            this.isEcsInit || (this.gameElementCreator = new cn(), this.elementRoot = new Laya.Sprite3D(),
                this.elementRoot2D = new Laya.Sprite(), this.gameElementCreator.Init(this.elementRoot, this.elementRoot2D),
                this.Init(), this.isEcsInit = !0), this.progress = 0, this.isDispose = !1, this.LoadProgress(0),
                this.LoadNecessaryRes();
        }
        Init() {
            this.world = new tn(), this.systemMgr = new on(this.world);
        }
        ClearGame() {
            this.world.DestoryAllEntitys(), this.systemMgr.DestroyAllSystem();
        }
        DesoryGame() {
            this.world.DestoryAllEntitys(), this.systemMgr.DestroyAllSystem(), this.gameElementCreator.Clear(),
                this.elementRoot.destroy(), this.elementRoot2D.destroy(), this.scene3D && this.scene3D.destroy();
        }
        LoadNecessaryRes() {
            this.isLoadFailed = !1;
            let e = this;
            Laya.timer.frameOnce(2, this, function () {
                if (e.isNecessaryResLoadOver) e.LoadOtherRes(); else {
                    let t = e.NecessaryRes();
                    t.resList.length > 0 ? Cn.ResModule().StartLoad(t, e, e.OnNecessaryComplete, e.OnNecessaryRes, e.LoadFailed, "Game") : (e.isNecessaryResLoadOver = !0,
                        e.LoadOtherRes());
                }
            });
        }
        OnNecessaryRes(e) {
            this.LoadProgress(this.necessaryProgress * e);
        }
        OnNecessaryComplete() {
            this.isDispose || this.isLoadFailed || (this.isNecessaryResLoadOver = !0, this.InitNecessaryResPool(),
                this.LoadOtherRes());
        }
        LoadFailed() {
            i.Warn("加载失败");
        }
        LoadOtherRes() {
            if (this.isDispose) return;
            if (this.isLoadFailed) return;
            let e = this.OtherRes();
            e.resList.length > 0 ? Cn.ResModule().StartLoad(e, this, this.OnOtherResComplete, this.OnOtherRes, this.LoadFailed, "Game") : this.LoadScene();
        }
        OnOtherRes(e) {
            this.LoadProgress(this.necessaryProgress + this.otherProgress * e);
        }
        OnOtherResComplete() {
            this.isDispose || this.isLoadFailed || (this.InitOtherResPool(), this.LoadScene());
        }
        LoadScene() {
            this.scenePath = this.GetScenePath();
            let e = !1;
            if (this.isSceneLoad ? this.nowScenePath != this.scenePath && (this.isSceneLoad = !1,
                e = !0) : e = !0, "" == this.scenePath && i.Warn("场景不能为空字符串"), e) {
                null != this.scene3D && (this.elementRoot.removeSelf(), this.elementRoot2D.removeSelf(),
                    this.scene3D.destroy(), this.scene3D = null);
                let e = new ln();
                e.Add3D(this.scenePath), Cn.ResModule().StartLoad(e, this, this.OnLoadSceneComplete, this.OnLoadScene);
            } else this.isSceneLoad = !0, this.nowScenePath = this.scenePath, this.InitEcsSystem(),
                this.systemMgr.InitSystems(), this.onStartGame.Call(), this.Start();
        }
        OnLoadScene(e) {
            this.LoadProgress(this.necessaryProgress + this.otherProgress + this.sceneProgress * e);
        }
        OnLoadSceneComplete() {
            if (this.isDispose) return;
            this.isSceneLoad = !0, this.nowScenePath = this.scenePath;
            let e = Cn.ResModule().Get3DRes(this.nowScenePath);
            un.InterceptException_SimpleSingleLidy(e), this.root.addChild(e), e.addChild(this.elementRoot),
                this.root.addChild(this.elementRoot2D), this.scene3D = e, this.OnAllLoadOver();
        }
        OnAllLoadOver() {
            this.TriggerStartGame();
        }
        TriggerStartGame() {
            let e = this;
            this.delayStartGame > 0 ? (this.InitEcsSystem(), this.systemMgr.InitSystems(), Laya.timer.once(1e3 * this.delayStartGame, this, function () {
                e.isAwakeOver || (e.isAwakeOver = !0, e.Awake()), e.onStartGame.Call(), e.Start();
            })) : (this.isAwakeOver || (this.isAwakeOver = !0, this.Awake()), this.InitEcsSystem(),
                this.systemMgr.InitSystems(), this.onStartGame.Call(), this.Start());
        }
        Update() {
            this.systemMgr.UpdateSystems();
        }
        LateUpdate() {
            this.systemMgr.LateUpdateSystems();
        }
        FixedUpdate() {
            this.systemMgr.FixedUpdateSystems();
        }
        GetWorld() {
            return this.world;
        }
    }
    class gn extends pn {
        constructor() {
            super(...arguments), this.gameName = "Main";
        }
        LoadProgress(e) {
            To.ShowLoading(.5 + .5 * e);
        }
        GetScenePath() {
            return r.GetScene("fightScene1");
        }
        NecessaryRes() {
            let e = new ln();
            return e.AddJson(Pe.PrefabJson), e;
        }
        InitNecessaryResPool() { }
        OtherRes() {
            let e = new ln();
            return Rt.LoadAllPrefabRes(e), e;
        }
        InitOtherResPool() {
            this.isLoadFailed || Rt.CreatAll3DPrefabPool();
        }
        LoadFailed() {
            super.LoadFailed();
        }
        InitEcsSystem() { }
        Awake() { }
        OnAllLoadOver() { }
        Start() { }
        CoverMode() {
            i.Warn("封面");
        }
        BattleMode() {
            i.Warn("战斗");
        }
        Dispose() { }
        ClearRes() { }
    }
    class In extends l {
        constructor() {
            super(...arguments), this.ModuleName = "多人对战模块", this.sessionId = "", this.playerEntities = [];
        }
        Init() {
            In.Instance = this, this.Colyseus = window.Colyseus, super.Init(), this.InitOver();
        }
        JointRoom() {
            var e = new this.Colyseus.Client(a.useOnlyUpNetIP, a.useOnlyUpNetIPD, "", !1), t = this;
            e.joinOrCreate("my_room").then(e => {
                t.room = e, console.log(e.sessionId, "joined", e.name), t.sessionId = e.sessionId,
                    e.state.players.onAdd(function (e, o) {
                        i.Warn(e, o), t.playerEntities[o] = {
                            id: o,
                            state: e.state,
                            x: .01 * e.x,
                            y: .01 * e.y,
                            z: .01 * e.z,
                            angle: e.angle,
                            isAI: e.isAI,
                            AILevel: e.AILevel,
                            AILine: e.AILine,
                            AIPoint: e.AIPoint,
                            BelongUser: e.BelongUser
                        }, e.onChange(function () {
                            t.playerEntities[o].x = .01 * e.x, t.playerEntities[o].y = .01 * e.y, t.playerEntities[o].z = .01 * e.z,
                                t.playerEntities[o].angle = e.angle, t.playerEntities[o].state = e.state, t.playerEntities[o].isAI = e.isAI,
                                t.playerEntities[o].AILevel = e.AILevel, t.playerEntities[o].AILine = e.AILine,
                                t.playerEntities[o].AIPoint = e.AIPoint, t.playerEntities[o].BelongUser = e.BelongUser;
                        });
                    }), e.state.players.onRemove(function (e, i) {
                        delete t.playerEntities[i];
                    });
            }).catch(e => {
                console.log("JOIN ERROR", e);
            });
        }
        SendPos(e, t, i, o, n, s) {
            this.room.send("move", {
                id: e,
                x: Math.floor(100 * t),
                y: Math.floor(100 * i),
                z: Math.floor(100 * o),
                angle: Math.floor(n),
                state: s
            });
        }
    }
    class Cn {
        static ResModule() {
            return S.Instance;
        }
        static InputModule() {
            return jo.Instance;
        }
        static UIModule() {
            return Go.Instance;
        }
        static AudioModule() {
            return A.Instance;
        }
        static DataModule() {
            return Wo.Instance;
        }
        static SDKModule() {
            return _e.Instance;
        }
        static PlatformModule() {
            return Ni.Instance;
        }
        static NetModule() {
            return Jo.Instance;
        }
        static MultiplayerNetModule() {
            return In.Instance;
        }
        static ResetGame() {
            Ps.EcsGameMgr.DestoryGame(), Cn.UIModule().HideAllUI(), Ps.EcsGameMgr.StartGame(gn);
        }
    }
    class yn {
        constructor() {
            this.systemName = "";
        }
        LoadWorld(e) {
            this.world = e;
        }
        Init() { }
        Update() { }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) { }
        OnRemoveComponent(e, t) { }
        OnEntityActiveChanged(e) { }
    }
    class _n extends yn {
        constructor() {
            super(...arguments), this.systemName = "Render3DSystem", this.targetPos = new Laya.Vector3(0, 0, 0),
                this.sortList = [], this.vec = new Laya.Vector3(0, 0, 0);
        }
        Init() {
            console.warn(this.systemName);
        }
        Update() {
            let e = this.world.GetEntitys([Te.id, He.id]);
            this.sortList = [];
            let t = Ps.EcsGameMgr.nowFixedTime / o.FixedTime;
            Ps.EcsGameMgr.isUpHaveFixedUpdate && (t += 1), t = Math.min(2, t);
            for (let i = 0; i < e.length; i++) {
                let n = e[i], s = n.GetComponent(Te), a = n.GetComponent(He);
                if (a.sortRender && this.sortList.push(n), a.updateTransfrom) {
                    if (null != a.sp) {
                        if (this.targetPos.x = s.pos.x, this.targetPos.y = s.pos.y, this.targetPos.z = s.pos.z,
                            a.addYByPosZ && (this.targetPos.y += s.pos.z * Ci.mapscaleyByz), a.useLerp ? 3 == a.lerpPos.length && this.LerpPos(a, t) : this.IsChanged(a.sp.transform.localPosition, s.pos) && (a.sp.transform.localPositionX = this.targetPos.x,
                                a.sp.transform.localPositionY = this.targetPos.y, a.sp.transform.localPositionZ = this.targetPos.z),
                            Ps.EcsGameMgr.isUpHaveFixedUpdate) if (a.lerpPos.length < 3) a.lerpPos.push(new Laya.Vector3(this.targetPos.x, this.targetPos.y, this.targetPos.z)); else {
                                let e = a.lerpPos.shift();
                                e.x = this.targetPos.x, e.y = this.targetPos.y, e.z = this.targetPos.z, a.lerpPos.push(e);
                            }
                        a.updateRotation && (a.sp.transform.localRotationEulerX = s.rotation.x, a.useLerp ? a.sp.transform.localRotationEulerY = Yt.LerpAngle(a.sp.transform.localRotationEulerY, s.rotation.y, 20 * o.LimitTimeDelta) : a.sp.transform.localRotationEulerY = s.rotation.y,
                            a.sp.transform.localRotationEulerZ = s.rotation.z), a.updateScale && (s.scale.x == a.sp.transform.localScaleX && s.scale.y == a.sp.transform.localScaleY && s.scale.z == a.sp.transform.localScaleZ || (a.sp.transform.localScaleX = s.scale.x,
                                a.sp.transform.localScaleY = s.scale.y, a.sp.transform.localScaleZ = s.scale.z));
                    }
                    a.sp.active = a.render;
                }
            }
            this.sortList.sort(function (e, t) {
                return t.GetComponent(Te).pos.z - e.GetComponent(Te).pos.z;
            });
            for (let e = 0; e < this.sortList.length; e++) {
                let t = this.sortList[e].GetComponent(He);
                t.bodyMat && (t.bodyMat.renderQueue = 3e3 + e), t.bodyBackMat && (t.bodyBackMat.renderQueue = 3e3 + e);
            }
        }
        LerpPos(e, t) {
            t <= 1 ? Laya.Vector3.lerp(e.lerpPos[0], e.lerpPos[1], t, this.vec) : Laya.Vector3.lerp(e.lerpPos[1], e.lerpPos[2], t - 1, this.vec),
                e.sp.transform.localPositionX = this.vec.x, e.sp.transform.localPositionY = this.vec.y,
                e.sp.transform.localPositionZ = this.vec.z;
        }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            if (t.componentId == He.id) {
                let o = t, n = this.elementCreator.Creat3DRender(o.spName), s = !1;
                if (null == n ? "" != o.spPath && (s = !0) : o.isSpLoad = !0, o.sp = n, e.HasComponent(Te.id)) {
                    let t = e.GetComponent(Te);
                    if (o.sp.transform.localPositionX = t.pos.x, o.sp.transform.localPositionY = t.pos.y,
                        o.sp.transform.localPositionZ = t.pos.z, o.sp.transform.localRotationEulerX = t.rotation.x,
                        o.sp.transform.localRotationEulerY = t.rotation.y, o.sp.transform.localRotationEulerZ = t.rotation.z,
                        o.sp.transform.localScaleX = t.scale.x, o.sp.transform.localScaleY = t.scale.y,
                        o.sp.transform.localScaleZ = t.scale.z, o.addYByPosZ && (o.sp.transform.localPositionZ += t.pos.z * Ci.mapscaleyByz),
                        o.sp.active = !0, o.loadMat) {
                        let e = o.sp.getChildByName("Root");
                        o.bodyMat = e.getChildAt(0).meshRenderer.material, e.numChildren > 1 && (o.bodyBackMat = e.getChildAt(1).meshRenderer.material);
                    }
                }
                if (s) {
                    let t = new ln();
                    t.Add3D(o.spPath), Cn.ResModule().SynLoad(t, this, function () {
                        if (null != o && null != o.sp) {
                            Rt.Creat3DNodePoolByPath(o.spName, o.spPath);
                            let t = Ps.EcsGameMgr.nowGame.gameElementCreator.Creat3DRender(o.spName);
                            if (t) {
                                o.sp.parent.addChild(t), Ps.EcsGameMgr.nowGame.gameElementCreator.Remove3DRender(o.sp),
                                    o.sp = t;
                                let n = e.GetComponent(Te);
                                if (o.sp.transform.localPositionX = n.pos.x, o.sp.transform.localPositionY = n.pos.y,
                                    o.sp.transform.localPositionZ = n.pos.z, o.sp.transform.localRotationEulerX = n.rotation.x,
                                    o.sp.transform.localRotationEulerY = n.rotation.y, o.sp.transform.localRotationEulerZ = n.rotation.z,
                                    o.sp.transform.localScaleX = n.scale.x, o.sp.transform.localScaleY = n.scale.y,
                                    o.sp.transform.localScaleZ = n.scale.z, o.sp.active = o.render, o.isSpLoad = !0,
                                    o.loadMat) {
                                    let e = o.sp.getChildByName("Root");
                                    o.bodyMat = e.getChildAt(0).meshRenderer.material, e.numChildren > 1 && (o.bodyBackMat = e.getChildAt(1).meshRenderer.material);
                                }
                                i.Warn("3d资源动态加载完毕", o.spPath, o.spName);
                            }
                        }
                    });
                }
            }
        }
        OnRemoveComponent(e, t) {
            if (t.componentId == He.id) {
                let e = t;
                this.elementCreator.Remove3DRender(e.sp), e.sp = null;
            }
        }
        IsChanged(e, t) {
            return e.x != t.x || e.y != t.y || e.z != t.z;
        }
    }
    class fn {
        constructor(e) {
            this.id = "", this.mask = new Xo(qo.ComponentCount);
            for (let t = 0; t < e.length; t++) this.id += e[t] + "_", this.mask.set(e[t]);
        }
        GetEntitys(e) {
            return e.GetEntitysByMatcher(this);
        }
    }
    class Sn extends yn {
        constructor() {
            super(...arguments), this.systemName = "AnimatorSystem", this.grounp = new fn([$e.id, He.id]);
        }
        Init() { }
        Update() {
            let e = this.grounp.GetEntitys(this.world);
            for (let t = 0; t < e.length; t++) {
                let i = e[t], n = i.GetComponent($e);
                n.banKeepTime > 0 && (n.banKeepTime -= o.LimitTimeDelta);
                let s = i.GetComponent(He);
                if (s.render != n.oldRender) {
                    if (n.oldRender = s.render, !n.oldRender) continue;
                    n.animator.play(n.nowClipName);
                }
                if ("" != n.useClipName) {
                    if (n.nowClipName != n.useClipName) {
                        let e = n.animator.getControllerLayer(0).getCurrentPlayState().duration;
                        e = e > 0 ? n.useCross / e : n.useCross, n.animator.crossFade(n.useClipName, e),
                            n.nowClipName = n.useClipName, n.useClipName = "", n.isCanUseNext = !1;
                    }
                    n.useClipName = "", n.nowSpeed = n.useSpeed;
                }
                n.isCanUseNext || "" == n.nextUseClipName || n.animator.getControllerLayer(0).getCurrentPlayState().normalizedTime < 1 && (n.isCanUseNext = !0),
                    "" != n.nextUseClipName && "" == n.useClipName && n.isCanUseNext && n.animator.getControllerLayer(0).getCurrentPlayState().normalizedTime >= n.nextPlayTime && (n.animator.crossFade(n.nextUseClipName, n.nextCross),
                        n.nowClipName = n.nextUseClipName, n.nextUseClipName = "", n.nowSpeed = n.nextSpeed),
                    n.animator.speed = n.nowSpeed * n.animatorSpeedScale * o.TimeScale;
            }
        }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            t.componentId == $e.id && (null == e.GetComponent(He).sp.getChildByName("Root") ? e.GetComponent($e).animator = e.GetComponent(He).sp.getComponent(Laya.Animator) : e.GetComponent($e).animator = e.GetComponent(He).sp.getChildByName("Root").getComponent(Laya.Animator));
        }
        OnRemoveComponent(e, t) { }
    }
    class wn extends yn {
        constructor() {
            super(...arguments), this.systemName = "SoundSystem", this.soundList = [], this.time = 0;
        }
        Init() { }
        Update() {
            this.time += o.TimeDeltaNoScale, this.time > 1e4 && (this.time = 0);
        }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            if (t.componentId == Gt.id) {
                let i = t, o = .1;
                if ("" != i.showSound) {
                    if (this.soundList[i.showSound] && Math.abs(this.time - this.soundList[i.showSound]) < o) return;
                    i.usePos ? e.GetComponent(Te).isInCameraArea && (i.optimize ? Cn.AudioModule().OptimizePlayOnce(r.GetSound(i.showSound)) : Cn.AudioModule().PlayOnce(r.GetSound(i.showSound)),
                        this.soundList[i.showSound] = this.time) : (i.optimize ? Cn.AudioModule().OptimizePlayOnce(r.GetSound(i.showSound)) : Cn.AudioModule().PlayOnce(r.GetSound(i.showSound)),
                            this.soundList[i.showSound] = this.time);
                }
            }
        }
        OnRemoveComponent(e, t) { }
    }
    class Ln extends Laya.Script {
        constructor() {
            super(...arguments), this.duration = .2, this.dtCost = .1, this.shakeDur = .01,
                this.shakeStrengthX = .1, this.shakeStrengthY = .1, this.shakeStrengthZ = 0, this.nodeInitialPos = new Laya.Vector3(0, 0, 0),
                this.isTweenShakisTweenShake = !1, this.noEffectByOther = !1, this.shakeTime = 0,
                this.scale = 1;
        }
        Shake() {
            this.isTweenShakisTweenShake || (this.nodeInitialPos = this.owner.transform.localPosition.clone()),
                this.isTweenShakisTweenShake = !0, this.shakeTime = 0, this.dtCost = 0;
        }
        BigShake(e = .1, t = .5) {
            this.duration = t, this.dtCost = .1, this.shakeDur = .01, this.shakeStrengthX = e,
                this.shakeStrengthY = e, this.shakeStrengthZ = e, this.Shake();
        }
        onUpdate() {
            if (this.isTweenShakisTweenShake) {
                if (this.shakeTime += o.TimeDelta * this.scale, this.dtCost += o.TimeDelta * this.scale,
                    this.shakeTime > this.shakeDur) {
                    var e = 1 - this.dtCost / this.duration, t = this.getRandomStrength(-this.shakeStrengthX, this.shakeStrengthX) * e, i = this.getRandomStrength(-this.shakeStrengthY, this.shakeStrengthY) * e, n = this.getRandomStrength(-this.shakeStrengthZ, this.shakeStrengthZ) * e;
                    this.owner.transform.localPosition = new Laya.Vector3(this.nodeInitialPos.x + t, this.nodeInitialPos.y + i, this.nodeInitialPos.z + n),
                        this.shakeTime = 0;
                }
                this.dtCost >= this.duration && (this.isTweenShakisTweenShake = !1, this.noEffectByOther = !1,
                    this.owner.transform.localPosition = new Laya.Vector3(this.nodeInitialPos.x, this.nodeInitialPos.y, this.nodeInitialPos.z));
            }
        }
        getRandomStrength(e, t) {
            return e + (t - e) * Math.random();
        }
    }
    class vn {
        static hexTocolor(e) {
            var t = e.toLowerCase();
            if (t && this.reg.test(t)) {
                if (4 === t.length) {
                    for (var i = "#", o = 1; o < 4; o += 1) i += t.slice(o, o + 1).concat(t.slice(o, o + 1));
                    t = i;
                }
                var n = [];
                for (o = 1; o < 7; o += 2) n.push(parseInt("0x" + t.slice(o, o + 2)));
                return new Laya.Vector4(Number(n[0]) / 255, Number(n[1]) / 255, Number(n[2]) / 255, 1);
            }
            return new Laya.Vector4(1, 1, 1, 1);
        }
        static hexToVec3(e) {
            let t = this.hexTocolor(e);
            return new Laya.Vector3(t.x, t.y, t.z);
        }
    }
    vn.reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
    class An extends yn {
        constructor() {
            super(...arguments), this.systemName = "CameraSystem", this.vec = new Laya.Vector3(0, 0, 0),
                this.grounp = new fn([xe.id]), this.dis = -8, this.xAngle = 25, this.height = 1.1,
                this.nowState = "";
        }
        Init() { }
        Update() {
            let e = this.world.GetEntitysByMatcher(this.grounp);
            for (let t = 0; t < e.length; t++) {
                let i = e[t], n = i.GetComponent(xe), s = i.GetComponent(Te);
                if (n.useShake && (n.useShake = !1, n.shakeValue = .2, n.camera.getComponent(Ln).BigShake(n.shakeValue, n.shakeTime)),
                    n.state == xe.state_InGame) {
                    let e = this.world.GetEntityByID(n.followTargetId);
                    if (e) {
                        this.nowState = xe.state_InGame;
                        let t = e.GetComponent(Te);
                        this.vec.x = t.pos.x + n.offset.x, this.vec.y = t.pos.y + n.offset.y, this.vec.z = t.pos.z + n.offset.z,
                            Laya.Vector3.lerp(s.pos, this.vec, .16, s.pos);
                        e.GetComponent(Oe);
                        n.angleX < -30 && (n.angleX = -30), n.angleX > 90 && (n.angleX = 90), s.rotation.y = Yt.LerpAngle(s.rotation.y, n.angleY + n.angleOffset.y, 20 * o.TimeDelta),
                            s.rotation.x = Yt.LerpAngle(s.rotation.x, n.angleX + n.angleOffset.x, 20 * o.TimeDelta),
                            e.HasComponent(ke.id) && (e.GetComponent(ke).viewYangle = n.angleY, e.GetComponent(ke).viewXangle = n.angleX);
                    }
                }
                if (n.state == xe.state_DianTi) {
                    this.nowState != xe.state_DianTi && (this.nowState = xe.state_DianTi, s.rotation.y = s.rotation.y % 360,
                        s.rotation.x = s.rotation.x % 360), s.rotation.y = Yt.LerpAngle(s.rotation.y, 270, 3 * o.TimeDelta),
                        s.rotation.x = Yt.LerpAngle(s.rotation.x, 5, 3 * o.TimeDelta), n.angleY = s.rotation.y,
                        n.angleX = s.rotation.x;
                    let e = this.world.GetEntityByID(n.followTargetId);
                    Laya.Vector3.lerp(s.pos, this.vec, .16, s.pos);
                    e.GetComponent(Te);
                    e.HasComponent(ke.id) && (e.GetComponent(ke).viewYangle = n.angleY, e.GetComponent(ke).viewXangle = n.angleX);
                }
                if (n.state == xe.state_Failed) {
                    let e = this.world.GetEntityByID(n.followTargetId);
                    if (e) {
                        let t = e.GetComponent(Te);
                        this.vec.x = t.pos.x + n.offset.x, this.vec.y = t.pos.y + n.offset.y, this.vec.z = t.pos.z + n.offset.z;
                        e.GetComponent(Oe);
                        n.angleX = 85, s.rotation.x = Yt.LerpAngle(s.rotation.x, n.angleX, 10 * o.TimeDelta);
                    }
                }
                if (n.state == xe.state_Win) {
                    let e = this.world.GetEntityByID(n.followTargetId);
                    if (e) {
                        let t = e.GetComponent(Te);
                        this.vec.x = t.pos.x, this.vec.y = t.pos.y + 1.5, this.vec.z = t.pos.z, Laya.Vector3.lerp(s.pos, this.vec, .016, s.pos),
                            s.rotation.x = Yt.LerpAngle(s.rotation.x, 3, 1 * o.TimeDelta), e.GetComponent(Oe).rigid.linearVelocity.y < -60 ? n.angleX = 85 : n.angleX = 18,
                            s.rotation.y = -90, e.HasComponent(ke.id) && (e.GetComponent(ke).viewYangle = n.angleY);
                    }
                }
                if (n.state == xe.state_Revive) {
                    let e = this.world.GetEntityByID(n.followTargetId);
                    if (e) {
                        if (e.HasComponent(ke.id)) {
                            let t = e.GetComponent(ke);
                            this.vec.x = t.skinPos.x, this.vec.y = t.skinPos.y + 1.5, this.vec.z = t.skinPos.z - 1,
                                Laya.Vector3.lerp(s.pos, this.vec, .048, s.pos), n.angleX < -30 && (n.angleX = -30),
                                n.angleX > 90 && (n.angleX = 90), s.rotation.y = Yt.LerpAngle(s.rotation.y, n.angleY + n.angleOffset.y, 20 * o.TimeDelta),
                                s.rotation.x = Yt.LerpAngle(s.rotation.x, n.angleX + n.angleOffset.x, 20 * o.TimeDelta),
                                e.HasComponent(ke.id) && (e.GetComponent(ke).viewYangle = n.angleY, e.GetComponent(ke).viewXangle = n.angleX);
                        }
                    }
                }
                if (n.state == xe.state_ReviveRight) {
                    let e = this.world.GetEntityByID(n.followTargetId);
                    if (e) {
                        let t = e.GetComponent(Te);
                        this.vec.x = t.pos.x, this.vec.y = t.pos.y + 1.5, this.vec.z = t.pos.z - 1, Laya.Vector3.lerp(s.pos, this.vec, .016, s.pos),
                            s.rotation.x = Yt.LerpAngle(s.rotation.x, 3, 1 * o.TimeDelta), s.rotation.y = 0;
                    }
                }
            }
        }
        SetLayer(e, t) {
            e.layer = t;
            for (let i = 0; i < e.numChildren; i++) this.SetLayer(e.getChildAt(i), t);
        }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            if (t.componentId == xe.id) {
                let o = t, n = e.GetComponent(He);
                if (o.cameraRoot = n.sp.getChildByName("Camera").transform, o.camera = n.sp.getChildByName("Camera").getChildByName("Camera"),
                    o.camera.farPlane = Ni.farPlane, Ps.EcsGameMgr.nowGame.scene3D.getChildByName("BgColor")) {
                    let e = Ps.EcsGameMgr.nowGame.scene3D.getChildByName("BgColor").getChildAt(0).name;
                    o.camera.clearColor = vn.hexTocolor(e);
                }
                if (o.camera.clearFlag = Laya.CameraClearFlags.Sky, null == o.camera.getComponent(Ln) && o.camera.addComponent(Ln),
                    "" != o.bgPath) {
                    i.Warn(o.bgPath);
                    let e = new ln();
                    e.AddTEXTURE2D(o.bgPath), Cn.ResModule().StartLoad(e, this, function () {
                        let e = n.sp.getChildByName("Camera").getChildByName("Quad");
                        e.meshRenderer.material.albedoTexture = Cn.ResModule().GetTex2d(o.bgPath), i.Warn(s.IsIPhoneXScreen),
                            s.IsIPhoneXScreen && (e.transform.localScaleX = 31.9);
                    });
                }
            }
            t.componentId == vt.id && (Ps.NowGameWorld.GetSingleCompoent(xe).useShake = !0);
        }
        OnRemoveComponent(e, t) { }
    }
    class Un extends Laya.Script {
        constructor() {
            super(...arguments), this.ecsId = -1;
        }
    }
    class Pn extends yn {
        constructor() {
            super(...arguments), this.systemName = "SkinSystem";
        }
        Init() { }
        Update() { }
        FixedUpdate() {
            for (var e = this.world.GetEntitys([St.id]), t = 0; t < e.length; t++) {
                var i = e[t], o = i.GetComponent(St);
                if ("" != o.changeFace) {
                    let e = "CDN/HeroSkin/1/" + o.changeFace + ".png";
                    o.changeFace = "";
                    var n = new ln();
                    n.AddTEXTURE2D(e), Cn.ResModule().SynLoad(n, this, function () {
                        if (i.GetComponent(He).sp) {
                            let t = Cn.ResModule().GetTex2d(e);
                            if (null != t) if (o.isSkin) i.GetComponent(He).sp.getChildByName("Root").getChildByName("Mesh").getChildByName("Face").skinnedMeshRenderer.material.albedoTexture = t; else i.GetComponent(He).sp.getChildByName("Root").getChildByName("Face").meshRenderer.material.albedoTexture = t;
                        }
                    });
                }
            }
        }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            if (t.componentId == St.id) {
                let i = t, o = new ln(), n = "";
                Cn.DataModule().GetLocal().Hero.Get(i.skinID).IsCDN && (n = i.skinID);
                let s = e.GetComponent(He), a = e.GetComponent(Te);
                "" != n && (o.Add3D(r.Get3DSkin(i.skinID)), s.sp.active = !1);
                let l = e.GetComponent(Oe), h = new Laya.Vector3();
                h.x = l.transform.localRotationEulerX, h.y = l.transform.localRotationEulerY, h.z = l.transform.localRotationEulerZ;
                let d = "3DRes/HeroSkin/" + i.skinLv + "/" + i.skinID + ".jpg";
                if ("Hero11" != i.skinID && "Hero12" != i.skinID && "Hero13" != i.skinID || (d = "3DRes/HeroSkin/" + i.skinLv + "/Hero3.jpg"),
                    !Ni.IsIos && i.skinLvEffIsOn && i.skinLv <= 4) {
                    let t = new st();
                    t.lv = i.skinLv, e.AddComponentAdv(st, t);
                }
                o.AddTEXTURE2D(d), Cn.ResModule().SynLoad(o, this, function () {
                    if (e.GetComponent(He).sp) {
                        if ("" != n) {
                            Ps.EcsGameMgr.nowGame.gameElementCreator.Remove3DRender(s.sp), Rt.Creat3DNodePoolByPath(n, r.Get3DSkin(n)),
                                s.spName = n, s.sp = null;
                            let t = Ps.EcsGameMgr.nowGame.gameElementCreator.Creat3DRender(s.spName);
                            s.sp = t, l.rigid = s.sp.getComponent(Laya.Rigidbody3D), l.transform = s.sp.transform,
                                l.rigid.collisionGroup = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1,
                                Laya.Quaternion.createFromYawPitchRoll(-1.5 * Yt.DegToPi, 0, 0, l.rigid.colliderShape.localRotation),
                                s.sp.transform.localPositionX = a.pos.x, s.sp.transform.localPositionY = a.pos.y,
                                s.sp.transform.localPositionZ = a.pos.z, s.sp.transform.localScaleX = a.scale.x,
                                s.sp.transform.localScaleY = a.scale.y, s.sp.transform.localScaleZ = a.scale.z,
                                s.sp.active = a.isInCameraArea, s.sp.transform.localRotationEulerY = h.y, Laya.Quaternion.createFromYawPitchRoll(-1.5 * Yt.DegToPi, 0, 0, l.rigid.colliderShape.localRotation),
                                e.GetComponent($e).animator = e.GetComponent(He).sp.getChildByName("Root").getComponent(Laya.Animator),
                                e.GetComponent($e).oldRender = !1, null == s.sp.getComponent(Un) && s.sp.addComponent(Un),
                                s.sp.getComponent(Un).ecsId = e.id, Cn.UIModule().GetNowTopUIName() != ji.UIName && Cn.UIModule().GetNowTopUIName() != mi.UIName || (l.rigid.gravity = new Laya.Vector3(0, 0, 0),
                                    l.rigid.enabled = !1);
                        }
                        let t = Cn.ResModule().GetTex2d(d);
                        if (null != t)
                            if (i.isSkin)
                                if ("Hero7" == i.skinID) e.GetComponent(He).sp.getChildByName("Root").getChildByName("Deadpool1").skinnedMeshRenderer.material.albedoTexture = t,
                                    e.GetComponent(He).sp.getChildByName("Root").getChildByName("Deadpool2").skinnedMeshRenderer.material.albedoTexture = t,
                                    e.GetComponent(He).sp.getChildByName("Root").getChildByName("Deadpool3").skinnedMeshRenderer.material.albedoTexture = t,
                                    e.GetComponent(He).sp.getChildByName("Root").getChildByName("Deadpool4").skinnedMeshRenderer.material.albedoTexture = t,
                                    e.GetComponent(He).sp.getChildByName("Root").getChildByName("Deadpool5").skinnedMeshRenderer.material.albedoTexture = t; else if ("Hero8" == i.skinID) {
                                        e.GetComponent(He).sp.getChildByName("Root").getChildByName("Body.001").skinnedMeshRenderer.material.albedoTexture = t,
                                            e.GetComponent(He).sp.getChildByName("Root").getChildByName("Upper Body").skinnedMeshRenderer.material.albedoTexture = t,
                                            e.GetComponent(He).sp.getChildByName("Root").getChildByName("Lower Body").skinnedMeshRenderer.material.albedoTexture = t;
                                    }
                                else if ("Hero10" == i.skinID) {
                                    e.GetComponent(He).sp.getChildByName("Root").getChildByName("Body1").skinnedMeshRenderer.material.albedoTexture = t,
                                        e.GetComponent(He).sp.getChildByName("Root").getChildByName("Body2").skinnedMeshRenderer.material.albedoTexture = t;
                                }
                                else if ("Hero11" == i.skinID || "Hero12" == i.skinID || "Hero13" == i.skinID); else {
                                    e.GetComponent(He).sp.getChildByName("Root").getChildByName("Body").skinnedMeshRenderer.material.albedoTexture = t;
                                }
                            else e.GetComponent(He).sp.getChildByName("Root").getChildByName("Body").meshRenderer.material.albedoTexture = t;
                    }
                });
            }
        }
        OnRemoveComponent(e, t) { }
    }
    class Gn extends yn {
        constructor() {
            super(...arguments), this.systemName = "LayaPhysicSystem", this.vecCache = new Laya.Vector3(0, 0, 0),
                this.grounp = new fn([Oe.id]), this.scale = 0;
        }
        Init() {
            (Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.gravity = new Laya.Vector3(0, -30, 0),
                Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.fixedTimeStep = 1 / 30, Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.maxSubSteps = 2,
                s.IS_Android) && (null == (e = window.systemFrameRate) ? console.log("fixedTimeStep按照默认设置") : (console.log("ts systemFrameRate:" + e),
                    Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.fixedTimeStep = 1 / e, Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.maxSubSteps = e > 91 && e < 121 ? 2 : 1));
            if (s.IS_OPPO_PLATFORM) {
                var e = window.systemFrameRate;
                console.log("oppoFRT", e), null == e || (console.log("ts systemFrameRate:" + e),
                    Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.fixedTimeStep = 1 / e, Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.maxSubSteps = e > 91 && e < 121 ? 2 : 1);
            }
        }
        Update() {
            let e = this.world.GetEntitysByMatcher(this.grounp, !0);
            for (let i = 0; i < e.length; i++) {
                var t = e[i];
                t.GetComponent(Te).SetPos(t.GetComponent(Oe).transform.localPosition), t.GetComponent(Te).SetRotation(t.GetComponent(Oe).transform.rotationEuler);
            }
        }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            if (t.componentId == Oe.id) {
                let t = e.GetComponent(He), i = e.GetComponent(Oe);
                i.rigid = t.sp.getComponent(Laya.Rigidbody3D), i.transform = t.sp.transform, i.rigid.collisionGroup = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1;
            }
            if (t.componentId == Dt.id) {
                let t = e.GetComponent(He);
                null == t.sp.getComponent(Un) && t.sp.addComponent(Un), t.sp.getComponent(Un).ecsId = e.id;
            }
        }
        OnRemoveComponent(e, t) { }
    }
    class Tn extends yn {
        constructor() {
            super(...arguments), this.systemName = "EffSkinLevelSystem", this.grounp = new fn([st.id]);
        }
        Init() { }
        Update() {
            for (var e = this.grounp.GetEntitys(this.world), t = 0; t < e.length; t++) {
                var i = e[t];
                let n = i.GetComponent(st), s = (i.GetComponent(He).sp, i.GetComponent(Te));
                var o = this.world.GetEntityByID(n.id).GetComponent(Te);
                o.pos.x = s.pos.x, o.pos.y = s.pos.y, o.pos.z = s.pos.z, o.rotation.x = s.rotation.x,
                    o.rotation.y = s.rotation.y, o.rotation.z = s.rotation.z, o.scale.x = s.scale.x,
                    o.scale.y = s.scale.y, o.scale.z = s.scale.z;
            }
        }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            if (t.componentId == st.id) {
                var i = t;
                let n = "EffSave" + i.lv;
                var o = Rt.CreatPrefabEntityUsePos(n, e.GetComponent(Te).pos);
                i.id = o.id;
            }
        }
        OnRemoveComponent(e, t) {
            if (t.componentId == st.id) {
                var i = t, o = this.world.GetEntityByID(i.id);
                null != o && o.Destory();
            }
        }
    }
    class xn extends pn {
        constructor() {
            super(...arguments), this.gameName = "Cover";
        }
        LoadProgress(e) {
            To.ShowLoading(.5 + .5 * e);
        }
        GetScenePath() {
            return r.GetScene("CoverScene");
        }
        NecessaryRes() {
            let e = new ln();
            return Rt.LoadAllPrefabRes(e), e.AddJson(Pe.PrefabJson), e;
        }
        InitNecessaryResPool() {
            this.isLoadFailed || (this.gameElementCreator.LoadPrefabJsonData(Cn.ResModule().GetJson(Pe.PrefabJson)),
                Rt.CreatAll3DPrefabPool(), i.Warn("必要资源"));
        }
        OtherRes() {
            let e = new ln();
            return Rt.LoadAllPrefabRes(e), e;
        }
        InitOtherResPool() {
            this.isLoadFailed || (Rt.CreatAll3DPrefabPool(), i.Warn("其他资源"));
        }
        LoadFailed() {
            super.LoadFailed();
        }
        InitEcsSystem() {
            this.systemMgr.AddSystem(new Sn()), this.systemMgr.AddSystem(new An()), this.systemMgr.AddSystem(new Pn());
            let e = new _n();
            e.elementCreator = this.gameElementCreator, this.systemMgr.AddSystem(e), this.systemMgr.AddSystem(new wn()),
                this.systemMgr.AddSystem(new Gn()), this.systemMgr.AddSystem(new Tn());
        }
        Awake() { }
        OnAllLoadOver() {
            this.TriggerStartGame();
        }
        Start() {
            i.Warn("开始游戏"), To.HideLoading();
            let e = this.scene3D.getChildByName("Directional Light");
            e.shadowMode = Laya.ShadowMode.SoftLow, e.shadowDistance = 40, e.shadowNormalBias = 2,
                e.shadowResolution = 1024, e.shadowCascadesMode = Laya.ShadowCascadesMode.NoCascades,
                Cn.UIModule().ShowUI(so.UIName), Cn.AudioModule().PlayMusic(r.GetBGM("Cover")),
                this.world.CreatEntity().AddComponent(je);
        }
        Dispose() {
            Cn.UIModule().HideUI(so.UIName), Laya.Resource.destroyUnusedResources();
        }
        ClearRes() { }
    }
    class Dn extends yn {
        constructor() {
            super(...arguments), this.systemName = "FollowSystem", this.vecCache = new Laya.Vector3(0, 0, 0),
                this.grounp = new fn([Be.id]);
        }
        Init() { }
        Update() { }
        FixedUpdate() {
            let e = this.world.GetEntitysByMatcher(this.grounp);
            for (let t = 0; t < e.length; t++) {
                let i = e[t], n = i.GetComponent(Be), s = this.world.GetEntityByID(n.followTargetId);
                if (null != s) {
                    let e = i.GetComponent(Te), t = s.GetComponent(Te);
                    e.pos.x = t.pos.x + n.offset.x, e.pos.y = t.pos.y + n.offset.y, e.pos.z = t.pos.z + n.offset.z,
                        n.moveTotargetOffset && (n.offset.x = Yt.MoveTowards(n.offset.x, n.targetOffset.x, n.OffsetMoveSpeed * o.FixedTimeDelta),
                            n.offset.y = Yt.MoveTowards(n.offset.y, n.targetOffset.y, n.OffsetMoveSpeed * o.FixedTimeDelta),
                            n.offset.z = Yt.MoveTowards(n.offset.z, n.targetOffset.z, n.OffsetMoveSpeed * o.FixedTimeDelta)),
                        n.followScale && (e.scale.x = t.scale.x, e.scale.y = t.scale.y, e.scale.z = t.scale.z),
                        n.followrotation && (e.rotation.x = t.rotation.x, e.rotation.y = t.rotation.y, e.rotation.z = t.rotation.z);
                } else i.Destory();
            }
        }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) { }
        OnRemoveComponent(e, t) { }
    }
    class bn extends yn {
        constructor() {
            super(...arguments), this.systemName = "AutoDestorySystem", this.grounp = new fn([Ee.id]);
        }
        Init() { }
        Update() { }
        FixedUpdate() {
            let e = this.world.GetEntitysByMatcher(this.grounp);
            for (let t = 0; t < e.length; t++) {
                let i = e[t], n = i.GetComponent(Ee);
                n.keepTime -= o.FixedTimeDelta, n.keepTime <= 0 && i.Destory();
            }
        }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) { }
        OnRemoveComponent(e, t) { }
    }
    class Rn extends yn {
        constructor() {
            super(...arguments), this.systemName = "GrounpPrefabSystem";
        }
        Init() { }
        Update() { }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            if (t.componentId == Ve.id) {
                let t = e.GetComponent(He).sp;
                this.CreatPrefab(t), e.RemoveComponent(He);
            }
        }
        CreatPrefab(e) {
            for (let t = 0; t < e.numChildren; t++) {
                let i = e.getChildAt(t);
                if (0 == i.layer) {
                    let e = i.name;
                    Rt.CreatPrefabEntity(e, function (e) {
                        if (e.componentId == Te.id) {
                            let t = e;
                            t.pos.x = i.transform.position.x, t.pos.y = i.transform.position.y, t.pos.z = i.transform.position.z,
                                t.rotation.x = i.transform.rotationEuler.x, t.rotation.y = i.transform.rotationEuler.y,
                                t.rotation.z = i.transform.rotationEuler.z, t.scale.x = i.transform.getWorldLossyScale().x,
                                t.scale.y = i.transform.getWorldLossyScale().y, t.scale.z = i.transform.getWorldLossyScale().z;
                        }
                        e.componentId == Ve.id && (e.parent = i.transform);
                    });
                } else if (1 == i.layer) {
                    let e = i.name, t = JSON.parse(e);
                    Rt.CreatPrefabEntity(t.name, function (e) {
                        if (e.componentId == Te.id) {
                            let t = e;
                            t.pos.x = i.transform.position.x, t.pos.y = i.transform.position.y, t.pos.z = i.transform.position.z,
                                t.rotation.x = i.transform.rotationEuler.x, t.rotation.y = i.transform.rotationEuler.y,
                                t.rotation.z = i.transform.rotationEuler.z, t.scale.x = i.transform.getWorldLossyScale().x,
                                t.scale.y = i.transform.getWorldLossyScale().y, t.scale.z = i.transform.getWorldLossyScale().z;
                        }
                        e.componentId == Ve.id && (e.parent = i.transform);
                    }, t.list);
                } else this.CreatPrefab(i);
            }
        }
        OnRemoveComponent(e, t) { }
    }
    class Nn { }
    class Mn {
        constructor() {
            this.isRunning = !1;
        }
        GetEntity() {
            return this.handle.entity;
        }
    }
    !function (e) {
        e[e.ActionNode = 0] = "ActionNode", e[e.ControlNode = 1] = "ControlNode", e[e.ConditionNode = 2] = "ConditionNode";
    }(sn || (sn = {})), function (e) {
        e[e.Failed = 0] = "Failed", e[e.Succeeded = 1] = "Succeeded", e[e.Running = 2] = "Running";
    }(an || (an = {}));
    class kn extends Nn {
        constructor() {
            super(...arguments), this.states = [], this.parallelStates = [], this.speedScale = 1;
        }
        Init(e) {
            this.entity = e, this.anyState = this.GetStateById(this.anyStateID), this.anyState.isCanChanged = !0,
                this.nowState = this.GetStateById(this.enterStateID), this.nowState.action.Enter();
            for (let e = 0; e < this.states.length; e++) this.states[e].action.isParallel && (this.states[e].action.Enter(),
                this.parallelStates.push(this.states[e]));
        }
        GetStateById(e) {
            for (let t = 0; t < this.states.length; t++) if (this.states[t].id == e) return this.states[t];
            return i.Warn("找不到状态机id" + e), null;
        }
        GetStateByName(e) {
            for (let t = 0; t < this.states.length; t++) if (this.states[t].action.name == e) return this.states[t];
            return i.Warn("找不到状态机名称" + e), null;
        }
        DetectConditionsIsAllOK(e, t) {
            for (let i = 0; i < e.length; i++) if (!e[i].negation == (e[i].Visit(t) != an.Succeeded)) return !1;
            return !0;
        }
        DetectNextStateId(e, t) {
            if (e.isCanChanged) for (let i = 0; i < e.lines.length; i++) if (this.DetectConditionsIsAllOK(e.lines[i].conditions, t)) return e.lines[i].targetId;
            return -1;
        }
        ChangeStateByName(e) {
            let t = this.GetStateByName(e);
            null != t && this.ChangeNewState(t);
        }
        ChangeNewState(e) {
            null != e && (this.nowState.action.Exit(), this.nowState = e, this.nowState.action.Enter(),
                this.nowState.isCanChanged = !1);
        }
        Update(e) {
            this.nowState.isCanChanged = this.nowState.action.Visit(e * this.speedScale) == an.Succeeded;
            for (let t = 0; t < this.parallelStates.length; t++) this.parallelStates[t].action.Visit(e * this.speedScale);
            this.DetectAndChange(e * this.speedScale);
        }
        DetectAndChange(e) {
            let t = this.DetectNextStateId(this.nowState, e), i = this.DetectNextStateId(this.anyState, e);
            if (-1 != i && (t = i), -1 != t) {
                let e = this.GetStateById(t);
                this.ChangeNewState(e);
            }
        }
    }
    class On {
        constructor() {
            this.targetId = 0, this.conditions = [];
        }
    }
    class En {
        constructor() {
            this.id = 0, this.lines = [], this.isCanChanged = !1;
        }
    }
    class Bn extends Mn {
        constructor() {
            super(...arguments), this.type = sn.ConditionNode, this.strValue = "", this.numValue = 0,
                this.negation = !1;
        }
    }
    class Vn extends Bn {
        Visit(e) {
            return Ci.isNeedReivie ? an.Succeeded : an.Failed;
        }
    }
    Vn.NodeName = "RuleIsNeedRevive";
    class Hn extends Bn {
        Visit(e) {
            return an.Failed;
        }
    }
    Hn.NodeName = "RuleIsRoomLoadOver";
    class Fn extends Bn {
        Visit(e) {
            return Ci.isWin ? an.Succeeded : an.Failed;
        }
    }
    Fn.NodeName = "RuleIsWin";
    class Wn extends Mn {
        constructor() {
            super(...arguments), this.type = sn.ControlNode;
        }
    }
    class zn extends Wn {
        Visit(e) {
            return an.Succeeded;
        }
    }
    zn.NodeName = "BtSelector";
    class jn extends Mn {
        constructor() {
            super(...arguments), this.type = sn.ActionNode, this.isParallel = !1, this.strValue = "",
                this.numValue = 0;
        }
    }
    class Kn extends jn {
        Enter() { }
        Visit(e) {
            return an.Succeeded;
        }
        Exit() { }
    }
    Kn.NodeName = "Any";
    class Jn extends jn {
        constructor() {
            super(...arguments), this.step = 0, this.effctTime = 0, this.time = 0, this.playEffect = !1;
        }
        Enter() {
            Cn.AudioModule().StopMusic(), Ci.isWin ? (Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_Win,
                this.playEffect = !0, Cn.AudioModule().PlayOnce(r.GetSound("Win"))) : Cn.AudioModule().PlayOnce(r.GetSound("Failed")),
                Ci.over = !0;
        }
        Visit(e) {
            if (Ci.isWin) {
                if (0 == this.step) {
                    if (this.time += e, this.effctTime += e, this.effctTime > .5 && (this.effctTime = 0,
                        this.playEffect)) {
                        var t = new Laya.Vector3(0, 0, 0);
                        t.x = Ps.NowGameWorld.GetSingleCompoentEntity(xe).GetComponent(Te).pos.x - 2 + 4 * Math.random(),
                            t.y = Ps.NowGameWorld.GetSingleCompoentEntity(xe).GetComponent(Te).pos.y + 1, t.z = Ps.NowGameWorld.GetSingleCompoentEntity(xe).GetComponent(Te).pos.z - 2 + 4 * Math.random(),
                            Rt.CreatPrefabEntityUsePos(Ae.WinConEffect, t);
                    }
                    this.time > 3 && (this.step = 1, ve.gameEvent.Trigger("GameOver"), Cn.UIModule().ShowUI(Jt.UIName));
                }
            } else 0 == this.step && (this.step = 1, ve.gameEvent.Trigger("GameOver"), Cn.UIModule().ShowUI(Jt.UIName));
            return an.Succeeded;
        }
        Exit() { }
    }
    Jn.NodeName = "OnlyUpRuleEnd";
    class Yn extends Laya.Script3D {
        constructor() {
            super(...arguments), this.offset = new Laya.Vector3(0, 0, 0), this.dir = new Laya.Vector3(0, 0, 0),
                this.dis = 0, this.speed = 5, this.startPosition = new Laya.Vector3(0, 0, 0), this.targetPosition = new Laya.Vector3(0, 0, 0),
                this.IsOn = !1, this.Type = 0, this.IsOnTime = 0, this.vec = new Laya.Vector3(0, 0, 0),
                this.isPlay = !1, this.isMovingForward = !0, this.currentTime = 0, this.IsBoom = !1,
                this.IsBoomTime = 0, this.CoffX = [], this.CoffY = [], this.CoffZ = [], this.rotionTime = 0,
                this.BoomBool = !1, this.isPos = !1;
        }
        onAwake() {
            this.ownTransform = this.owner.transform, this.rigid = this.owner.getComponent(Laya.Rigidbody3D),
                this.rigid.gravity = new Laya.Vector3(0, 0, 0), this.rigid.friction = 1, this.rigid.isKinematic = !1,
                this.rigid.restitution = 0, this.rigid.mass = 999999;
        }
        LoadData(e, t, i, o = 0) {
            this.Type = o, this.IsOn = !1, 1 == o && (this.IsOn = !0), 2 == o && (this.rigid.isKinematic = !0,
                this.IsBoom = !0), this.dir.x = e.x, this.dir.y = -e.y, this.dir.z = -e.z, this.dis = t,
                this.speed = i, this.startPosition = this.ownTransform.position.clone(), this.targetPosition = new Laya.Vector3(0, 0, 0),
                Laya.Vector3.scale(this.dir, t, this.targetPosition), Laya.Vector3.add(this.startPosition, this.targetPosition, this.targetPosition),
                Laya.Vector3.scale(this.dir, this.speed, this.offset), this.isPlay = !0;
        }
        SetBoomType(e) {
            this.rigid.gravity = new Laya.Vector3(0, 0, 0), this.rigid.isKinematic = !1, e ? (this.isPos = !0,
                this.IsBoomTime = 1) : (this.IsBoomTime = -1, this.BoomBool = !0);
        }
        PlayRotion() {
            if (this.BoomBool) {
                let e = this;
                this.BoomBool = !1, Laya.timer.once(500, this, function () {
                    e && e.rigid && (e.rigid.enabled = !1), Ci.nowDianTiNode.getChildByName("SFloor1").active = !1;
                    let t = Ci.nowDianTiNode.getChildByName("Floor1").getComponent(Laya.Animator), i = Ci.nowDianTiNode.getChildByName("Floor2").getComponent(Laya.Animator);
                    t.play("on"), i.play("on");
                });
            }
            if (this.rotionTime += o.TimeDelta, this.rotionTime >= 10 && Ci.nowDianTi) {
                Ci.nowDianTiNode.getChildByName("btn1").active = !0, Ci.nowDianTiNode.getChildByName("btn2").active = !0,
                    Ci.nowDianTiNode.getChildByName("btn2").getComponent(Laya.Animator).play("RotUp"),
                    Ci.nowDianTiNode.getChildByName("SFloor1").active = !0;
                let e = Ci.nowDianTiNode.getChildByName("Floor1").getComponent(Laya.Animator), t = Ci.nowDianTiNode.getChildByName("Floor2").getComponent(Laya.Animator);
                e.play("off"), t.play("off");
                let i = Ci.nowDianTiNode.getChildByName("Door1").getComponent(Laya.Animator), o = Ci.nowDianTiNode.getChildByName("Door2").getComponent(Laya.Animator);
                i.play("on"), o.play("on"), Ci.nowDianTi = null, Ci.nowDianTiNode = null, this.rotionTime = 0,
                    this.rigid.enabled = !0, this.rigid.gravity = new Laya.Vector3(0, 0, 0), this.IsBoomTime = 0;
            }
        }
        onUpdate() {
            if (this.isPlay && !(this.IsOn && this.IsOnTime <= 0)) if (this.IsBoom && this.IsBoomTime <= 0) -1 == this.IsBoomTime && this.PlayRotion(); else if (this.isMovingForward) {
                let e = new Laya.Vector3(0, 0, 0);
                if (e.x = this.dir.x * this.speed, e.y = this.dir.y * this.speed, e.z = this.dir.z * this.speed,
                    this.rigid.linearVelocity = e, Laya.Vector3.distance(this.ownTransform.position, this.startPosition) >= this.dis && (this.isMovingForward = !this.isMovingForward,
                        this.offset.x = -this.offset.x, this.offset.y = -this.offset.y, this.offset.z = -this.offset.z,
                        1 == this.IsBoomTime)) {
                    this.IsBoomTime = 0, this.rigid.linearVelocity = new Laya.Vector3(0, 0, 0);
                    let e = Ci.nowDianTiNode.getChildByName("Door1").getComponent(Laya.Animator), t = Ci.nowDianTiNode.getChildByName("Door2").getComponent(Laya.Animator);
                    e.play("on"), t.play("on");
                }
            } else {
                let e = new Laya.Vector3(0, 0, 0);
                e.x = -this.dir.x * this.speed, e.y = -this.dir.y * this.speed, e.z = -this.dir.z * this.speed,
                    this.rigid.linearVelocity = e, Laya.Vector3.distance(this.ownTransform.position, this.targetPosition) >= this.dis && (this.isMovingForward = !this.isMovingForward,
                        this.IsOnTime--, this.IsOnTime <= 0 && (this.rigid.linearVelocity = new Laya.Vector3(0, 0, 0)),
                        this.offset.x = -this.offset.x, this.offset.y = -this.offset.y, this.offset.z = -this.offset.z);
            }
        }
    }
    class Xn extends Laya.Script3D {
        constructor() {
            super(...arguments), this.speed = 5;
        }
        onAwake() { }
        LoadData(e) {
            this.speed = e;
        }
        onCollisionStay(e) {
            var t = e.other.owner.getComponent(Un);
            if (null != t) {
                var i = Ps.NowGameWorld.GetEntityByID(t.ecsId);
                if (i.HasComponent(ke.id)) {
                    var o = i.GetComponent(ke), n = i.GetComponent(Oe);
                    if (n.transform.position.y < this.owner.transform.position.y - .5) return;
                    if (o.state == ke.State_IdleAndMove || o.state == ke.State_Air) {
                        var s = i.GetComponent($e);
                        n.rigid.linearVelocity = new Laya.Vector3(n.rigid.linearVelocity.x, (this.speed + Ci.TanHuangForKeepAir) * o.TimeSaling, n.rigid.linearVelocity.z),
                            o.state = ke.State_IdleAndMove, o.state = ke.State_Air, s.SetAnimation(o.TimeSaling, o.jumpClip, 0, 1),
                            o.jumpTime = .5, o.addSpeed.x = 0, o.addSpeed.z = 0, o.addSpeed.y = 0, o.atkY = o.atkY_spring,
                            o.IsAIPlayer || Cn.AudioModule().PlayOnce(r.GetSound("Spring")), o.Istanhuang = !0,
                            i.HasComponent(be.id) && (i.GetComponent(be).ySpeed = .6 * this.speed, o.jumpTime = .5,
                                o.state = ke.State_Air);
                    }
                }
            }
        }
        onUpdate() { }
    }
    class qn extends Laya.Script3D {
        constructor() {
            super(...arguments), this.IsPlaying = !1, this.PlayerTone = "", this.PlayerName = "";
        }
        onAwake() { }
        LoadData(e) {
            this.PlayerName = e;
        }
        onUpdate() {
            Ci.IsOnSoundBlock || (this.IsPlaying = !1);
        }
        PlaySound() {
            Ci.IsOnSoundBlock && !this.IsPlaying && "" != this.PlayerName && (Laya.SoundManager.musicMuted = !0,
                Cn.AudioModule().Stop(r.GetSound("Braced")), Cn.AudioModule().PlayOnce(r.GetSound(this.PlayerName)),
                this.IsPlaying = !0);
        }
    }
    class Zn extends Laya.Script3D {
        constructor() {
            super(...arguments), this.offset = new Laya.Vector3(0, 0, 0), this.Index = 0, this.IsOn = !1,
                this.isOne = !0;
        }
        onAwake() {
            this.ownTransform = this.owner.transform;
        }
        LoadData(e) {
            this.Index = e;
        }
        onUpdate() {
            Ci.SaveCd > 0 ? this.SetIsOn(!1) : this.SetIsOn(!0);
        }
        SetIsOn(e) {
            this.IsOn != e && (this.IsOn = e, e ? this.play() : this.stop());
        }
        UseSave() {
            Cn.UIModule().ShowUI(yo.UIName), Cn.UIModule().GetUI(yo.UIName).SetIndex(this.Index),
                Ci.NowSaveIndex = this.Index, Ci.SaveCd = Cn.DataModule().GetLocal().gameRule.Get("InGame_SaveCD").F1;
        }
        play() {
            if (Ci.NowSaveIndex == this.Index || this.isOne) {
                this.isOne = !1, this.owner.getChildByName("cNode").getChildByName("Useing").active = !1,
                    this.owner.getChildByName("cNode").getChildByName("CanUse").active = !0;
            } else {
                this.owner.getChildByName("cNode").active = !0;
            }
        }
        stop() {
            if (Ci.NowSaveIndex == this.Index) {
                this.owner.getChildByName("cNode").getChildByName("Useing").active = !0, this.owner.getChildByName("cNode").getChildByName("CanUse").active = !1;
            } else {
                this.owner.getChildByName("cNode").active = !1;
            }
        }
    }
    class Qn extends yn {
        constructor() {
            super(...arguments), this.systemName = "AIMoveSystem", this.grounp = new fn([Ze.id]),
                this.def2 = new Laya.Vector3(1e3, 1e3, 1e3);
        }
        Init() { }
        Update() {
            let e = this.grounp.GetEntitys(this.world);
            for (let l = 0; l < e.length; l++) {
                let h = e[l], d = (h.GetComponent(Te), h.GetComponent(Ze)), m = h.GetComponent(Oe), c = h.GetComponent(ke);
                h.GetComponent(He);
                if (m.rigid.friction = 1, !d.UseMoveAI || null == Ci.AIMoveWay[0]) {
                    if (null != c) {
                        c.dir.x = 0, c.dir.y = 0, c.dir.z = 0;
                        continue;
                    }
                    d.dir.x = 0, d.dir.y = 0, d.dir.z = 0, m.rigid.linearVelocity = new Laya.Vector3(0, 0, 0);
                    continue;
                }
                d.Start && (this.GetWay(d), d.NowAIMovePointNum = 0, m.transform.position = d.AIMoveWayPointList[0],
                    d.NowAIMovePointNum += 1, d.Start = !1), d.UseMovePointName = d.AIMoveWayNameList[d.NowAIMovePointNum],
                    d.MoveAINextPointPos = d.AIMoveWayPointList[d.NowAIMovePointNum];
                let u = m.transform.position;
                if (null != u) {
                    let e = d.UseMovePointName, l = d.MoveAINextPointPos;
                    if (e) if (e.includes("E") || e.includes("B"), d.pointrange = 3, e.includes("S") && (d.pointrange = .5),
                        Laya.Vector3.distance(u, l) < d.pointrange) e.includes("EGG") ? d.NowAIMovePointNum = 0 : d.NowAIMovePointNum += 1; else if (null != c) {
                            const e = new Laya.Vector3();
                            Laya.Vector3.subtract(l, u, e), Laya.Vector3.normalize(e, e);
                            const t = 100;
                            let i;
                            const o = new Laya.Vector3(c.dir.x, c.dir.y, c.dir.z), n = e.clone();
                            function updateTransition() {
                                const e = Laya.timer.currTimer - i;
                                if (e >= t) c.dir.x = n.x, c.dir.y = n.y, c.dir.z = n.z; else {
                                    const i = e / t;
                                    Laya.Vector3.lerp(o, n, i, c.dir), Laya.timer.frameOnce(1, null, updateTransition);
                                }
                            }
                            i = Laya.timer.currTimer, updateTransition();
                        } else {
                        let e = new Laya.Vector3();
                        const h = new Laya.Vector3();
                        Laya.Vector3.subtract(l, u, h), Laya.Vector3.normalize(h, h);
                        const c = 100;
                        let p;
                        const g = new Laya.Vector3(d.dir.x, d.dir.y, d.dir.z), I = h.clone();
                        function updateTransition() {
                            const e = Laya.timer.currTimer - p;
                            if (e >= c) d.dir.x = I.x, d.dir.y = I.y, d.dir.z = I.z; else {
                                const t = e / c;
                                Laya.Vector3.lerp(g, I, t, d.dir), Laya.timer.frameOnce(1, null, updateTransition);
                            }
                        }
                        p = Laya.timer.currTimer, updateTransition(), m.rigid.friction = 0, Laya.Vector3.scale(d.dir, d.moveSpeed, e),
                            m.rigid.linearVelocity = new Laya.Vector3(e.x, e.y, e.z);
                        let C = new Laya.Vector2();
                        C.x = -d.dir.x, C.y = d.dir.z;
                        var t = Yt.VecToAngle(C) * Yt.DegToPi, i = new Laya.Quaternion();
                        Laya.Quaternion.createFromYawPitchRoll(t, 0, 0, i);
                        var o = d.dir.y, n = Math.sqrt(d.dir.x * d.dir.x + d.dir.z * d.dir.z), s = Math.atan2(o, n);
                        (t > 1.57 || t < -1.57) && (s = -s);
                        var a = new Laya.Quaternion();
                        Laya.Quaternion.createFromYawPitchRoll(0, s, 0, a);
                        var r = new Laya.Quaternion();
                        Laya.Quaternion.multiply(i, a, r), r.z = 0, m.rigid.colliderShape.localRotation = r;
                    }
                }
            }
        }
        GetWay(e) {
            if (null != Ci.AIMoveWay) {
                const t = [], i = [];
                for (let o = 0; o < Ci.AIMoveWay.length; o++) if (Ci.AIMoveWay[o].name === e.UseMoveWayName) {
                    const e = Ci.AIMoveWay[o].lines;
                    for (let o = 0; o < e.length; o++) t.push(e[o].name), i.push(e[o].points);
                    break;
                }
                e.AIMoveWayNameList = t, e.AIMoveWayPointList = i;
            }
        }
        GetNearAIPoint(e, t) {
            const i = t => Laya.Vector3.distance(e, t);
            let o, n, s, a = this.def2, r = i(a);
            for (let e = 0; e < Ci.AIMoveWay.length; e++) {
                const t = Ci.AIMoveWay[e].lines;
                for (let l = 0; l < t.length; l++) {
                    const h = t[l].lines[0].points[0].position, d = i(h);
                    d < r && (a = h, r = d, o = e, n = l, s = 0);
                }
            }
            t.AINowPoint[0] = o, t.AINowPoint[1] = n, t.AINowPoint[2] = s;
        }
        GetThisSceneAll() {
            const e = Laya.stage, t = [];
            for (let i = 0; i < e.numChildren; i++) {
                const o = e.getChildAt(i), n = this.GetAllChildren(o);
                for (let e = 0; e < n.length; e++) {
                    const i = n[e];
                    if (i.name.includes("AIMoveWay")) {
                        const e = new $n();
                        e.name = i.name;
                        for (let t = 0; t < i.numChildren; t++) {
                            const o = i.getChildAt(t);
                            if (o.name.includes("Point")) {
                                const t = new es();
                                t.name = o.name, t.points = o.transform.localPosition, e.lines.push(t);
                            }
                        }
                        t.push(e);
                    }
                }
            }
            return console.log(t), t;
        }
        GetAllChildren(e) {
            let t = [];
            for (let i = 0; i < e.numChildren; i++) {
                let o = e.getChildAt(i);
                if (t.push(o), o.numChildren > 0) {
                    let e = this.GetAllChildren(o);
                    t = t.concat(e);
                }
            }
            return t;
        }
        SortWayPoint(e) {
            for (let t = 0; t < e.length; t++) for (let i = 0; i < e.length; i++) {
                e[i].name.replace(/[^0-9]/g, "") == t && (void 0).push(e[i]);
            }
        }
        OnAddComponent(e, t) {
            if (t.componentId == Ze.id) { }
        }
        OnRemoveComponent(e, t) {
            if (t.componentId == Ze.id) {
                e.GetComponent(ke);
            }
        }
    }
    class $n {
        constructor() {
            this.name = "", this.lines = [];
        }
    }
    class es {
        constructor() {
            this.name = "";
        }
    }
    class ts extends jn {
        Enter() {
            var e = Rt.CreatPrefabEntity(Ae.CameraRoot);
            if (Cn.AudioModule().PlayMusic(r.GetBGM("Bgm1")), s.IS_WECHAT_PLATFORM && "" != Ni.saveId ? (Ni.saveId = "",
                Ci.gameTime = Ai.Instance.gameTime, Ni.isSaveLoad = !1, Ii.ShoLoadInfo(!0)) : Ci.gameTime = 0,
                !a.useOnlyUpNet) {
                let s = Cn.DataModule().GetUser().GetData().skinUId, r = Cn.DataModule().GetUser().GetItemList_TypeAndUuidItem(C.Hero, s);
                "" != Ci.TrySkin && (r = yi.TrySkinData(Ci.TrySkin), Ci.TrySkin = "");
                var t = Rt.CreatPrefabEntity(yi.HeroPrefabName(r.id));
                let d = t.GetComponent(ke);
                d.heroUId = t.id, (n = new St()).skinID = r.id, n.skinLv = yi.GetSkinLv(r.level),
                    Ci.nowSkin = n.skinID, Ci.nowSkinLv = n.skinLv, Cn.UIModule().GetUI(ri.UIName).Setm_btn_skinOn(),
                    yi.HeroIsLoopClip(r.id) && (d.idleIsLoop = !1), Ii.SetHp(d.HpNow, d.HpMax), t.AddComponentAdv(St, n),
                    Ci.IsLoading ? t.GetComponent(Oe).transform.position = Ci.HeroLoadPos : t.GetComponent(Oe).transform.position = new Laya.Vector3(-5, 0, 0),
                    t.AddComponent(Re), e.GetComponent(xe).followTargetId = t.id, d.useInput = !0;
                var i = t.GetComponent(Oe);
                i.transform.localRotationEulerX = 0, i.transform.localRotationEulerY = 90, i.transform.localRotationEulerZ = 0,
                    Laya.Quaternion.createFromYawPitchRoll(-1.5, 0, 0, i.rigid.colliderShape.localRotation);
                let m = a.AIPlayerNum;
                if (Ni.isLoad1v1 && (m = 1), a.addOnePlayer) for (let e = 0; e < m; e++) {
                    let t = Cn.DataModule().GetLocal().Hero.GetAIHero();
                    Ni.isLoad1v1 && (t = Ai.Instance.hero);
                    var o = Rt.CreatPrefabEntity(yi.HeroPrefabName(t)), n = new St();
                    let i = o.GetComponent(ke);
                    n.skinID = t, n.skinLv = Cn.DataModule().GetLocal().Hero.GetAISkinLv(), Ni.isLoad1v1 && (n.skinLv = Number(Ai.Instance.heroLv)),
                        yi.HeroIsLoopClip(r.id) && (i.idleIsLoop = !1), Ii.SetHp(i.HpNow, i.HpMax), i.useInput = !1,
                        o.AddComponentAdv(St, n), Ci.IsLoading ? o.GetComponent(Oe).transform.position = new Laya.Vector3(Ci.AiLoadPosList[e].x, Ci.AiLoadPosList[e].y, Ci.AiLoadPosList[e].z) : o.GetComponent(Oe).transform.position = new Laya.Vector3(xo.GetF1_F2RandomValue(0, -5), 0, xo.GetF1_F2RandomValue(-4, 4));
                    var l = new qe();
                    Ni.isLoad1v1 ? (l.IsCopyWay = !0, l.CopyWay = Ai.Instance.AiData1v1, o.AddComponentAdv(qe, l)) : (o.AddComponentAdv(qe, l),
                        l.LoadNum = e);
                    var h = o.GetComponent(Oe);
                    h.transform.localRotationEulerX = 0, h.transform.localRotationEulerY = 90, h.transform.localRotationEulerZ = 0,
                        Laya.Quaternion.createFromYawPitchRoll(-1.5, 0, 0, h.rigid.colliderShape.localRotation);
                }
            }
            e.GetComponent(xe).angleY = 90, Ci.cameraInput = !0, ve.gameEvent.Trigger("Start");
            let d = Cn.ResModule().Get3DRes(r.GetSceneCdn("onlyUpScene4"));
            Ni.IsIosLow && yi.SetisOnActive();
            for (var m = 0; m < d.numChildren; m++) {
                var c = d.getChildAt(m);
                if (-1 != c.name.indexOf("SavePoint")) {
                    var u = this.GetAllChildren(c);
                    for (let e = 0; e < u.length; e++) {
                        let t = u[e];
                        if (-1 != t.name.indexOf("SavePlatform")) if (a.Platform != s.WECHAT || Ni.IsIosLow) t.active = !1; else {
                            t.addComponent(Zn), Ci.saveIndex++, t.getComponent(Zn).LoadData(Ci.saveIndex);
                        }
                    }
                } else if (-1 != c.name.indexOf("LV") || -1 != c.name.indexOf("Jump")) {
                    u = this.GetAllChildren(c);
                    for (let e = 0; e < u.length; e++) {
                        let t = u[e];
                        if (-1 != t.name.indexOf("MovePlatform")) {
                            t.addComponent(Yn);
                            let e = t.name.split("_");
                            var p = new Laya.Vector3(-Number(e[1]), -Number(e[2]), -Number(e[3])), g = Number(e[4]), I = Number(e[5]), y = Number(e[5]);
                            y = 0;
                            e.length >= 6 && (y = Number(e[6])), t.getComponent(Yn).LoadData(p, g, I, y);
                        }
                        if (t.name.includes("MovePointStar") && Ci.AIMovePointStar.push(t), t.name.includes("MovePointEnd") && Ci.AIMovePointEnd.push(t),
                            Ni.IsIosLow && -1 != t.name.indexOf("#scenery&") && (t.active = !1), -1 != t.name.indexOf("SpringPlatform")) {
                            t.addComponent(Xn);
                            var _ = t.name.split("_");
                            I = Number(_[1]);
                            t.getComponent(Xn).LoadData(I);
                        }
                        if (-1 != t.name.indexOf("Note")) {
                            t.addComponent(qn);
                            let e = (_ = t.name.replace(/\s+\(\d+\)$/, "").split("_"))[_.length - 1], i = _[_.length - 2] + "_" + e;
                            t.getComponent(qn).LoadData(i);
                        }
                        if (-1 != t.name.indexOf("AIMoveWay")) {
                            const e = new $n();
                            e.name = t.name;
                            for (let i = 0; i < t.numChildren; i++) {
                                const o = t.getChildAt(i);
                                if (o.name.includes("Point")) {
                                    const t = new es();
                                    t.name = o.name, t.points = o.transform.position, e.lines.push(t);
                                }
                            }
                            Ci.AIMoveWay.push(e);
                        }
                    }
                    c.name.indexOf("LV1"), -1 != c.name.indexOf("LV2") && this.CreateMoveAi(c);
                } else if (-1 != c.name.indexOf("MovePlatform")) {
                    c.addComponent(Yn);
                    let e = c.name.split("_"), t = new Laya.Vector3(-Number(e[1]), -Number(e[2]), -Number(e[3])), i = Number(e[4]), o = Number(e[5]);
                    y = 0;
                    e.length >= 6 && (y = Number(e[6])), c.getComponent(Yn).LoadData(t, i, o, y);
                }
                Ni.IsIos && -1 != c.name.indexOf("LV2") && (yi.SetisOnActive(), c.active = !1);
            }
        }
        CreateMoveAi(e) {
            let t = Rt.CreatPrefabEntity(Ae.MoveAI);
            t.RemoveComponent(ke);
            let i = new Ze();
            i.UseMoveWayName = "AIMoveWay3", t.AddComponentAdv(Ze, i);
            t.GetComponent(Ze);
            t.GetComponent(Oe).transform.position = new Laya.Vector3(0, 999, 0);
            let o = t.GetComponent(Oe);
            o.transform.localRotationEulerX = 0, o.transform.localRotationEulerY = 90, o.transform.localRotationEulerZ = 0,
                Laya.Quaternion.createFromYawPitchRoll(-1.5, 0, 0, o.rigid.colliderShape.localRotation);
            let n = Rt.CreatPrefabEntity(Ae.MoveAI3);
            n.RemoveComponent(ke);
            let s = new Ze();
            s.UseMoveWayName = "AIMoveWay5", s.moveSpeed = 2, n.AddComponentAdv(Ze, s);
            n.GetComponent(Ze);
            n.GetComponent(Oe).transform.position = new Laya.Vector3(0, 999, 0);
            let a = n.GetComponent(Oe);
            a.transform.localRotationEulerX = 0, a.transform.localRotationEulerY = 90, a.transform.localRotationEulerZ = 0,
                Laya.Quaternion.createFromYawPitchRoll(-1.5, 0, 0, a.rigid.colliderShape.localRotation);
        }
        GetAllChildren(e) {
            let t = [];
            for (let i = 0; i < e.numChildren; i++) {
                let o = e.getChildAt(i);
                if (t.push(o), o.numChildren > 0) {
                    let e = this.GetAllChildren(o);
                    t = t.concat(e);
                }
            }
            return t;
        }
        Visit(e) {
            return Ci.isEnd ? an.Succeeded : an.Failed;
        }
        Exit() { }
    }
    ts.NodeName = "OnlyUpRuleInit";
    class is extends jn {
        constructor() {
            super(...arguments), this.step = 0, this.effctTime = 0, this.time = 0, this.playEffect = !1;
        }
        Enter() {
            var e;
            (Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_Win, Cn.AudioModule().StopMusic(),
                i.Warn(Ci.gameTime, Ci.targetTime), Ci.gameTime > Ci.targetTime) ? (Cn.AudioModule().PlayOnce(r.GetSound("LackTime")),
                    (e = Ps.NowGameWorld.GetSingleCompoentEntity(Re)).GetComponent(St).changeFace = "Face14",
                    e.GetComponent($e).SetAnimation(1, "Angry", .3, 1), this.playEffect = !1) : (this.playEffect = !0,
                        Cn.AudioModule().PlayOnce(r.GetSound("Win")), (e = Ps.NowGameWorld.GetSingleCompoentEntity(Re)).GetComponent(St).changeFace = "Face06",
                        e.GetComponent($e).SetAnimation(1, "Victory", .3, 1));
        }
        Visit(e) {
            if (0 == this.step) {
                if (this.time += e, this.effctTime += e, this.effctTime > .5 && (this.effctTime = 0,
                    this.playEffect)) {
                    var t = new Laya.Vector3(0, 0, 0);
                    t.x = Ps.NowGameWorld.GetSingleCompoentEntity(xe).GetComponent(Te).pos.x - 2 + 4 * Math.random(),
                        t.y = Ps.NowGameWorld.GetSingleCompoentEntity(xe).GetComponent(Te).pos.y + 1, t.z = Ps.NowGameWorld.GetSingleCompoentEntity(xe).GetComponent(Te).pos.z - 2 + 4 * Math.random(),
                        Rt.CreatPrefabEntityUsePos(Ae.WinConEffect, t);
                }
                this.time > 3 && (this.step = 1, ve.gameEvent.Trigger("GameOver"), Cn.UIModule().ShowUI(Jt.UIName));
            }
            return an.Succeeded;
        }
        Exit() { }
    }
    is.NodeName = "RuleEnd";
    class os extends jn {
        constructor() {
            super(...arguments), this.step = 0, this.effctTime = 0, this.time = 0;
        }
        Enter() {
            Ps.NowGameWorld.GetSingleCompoent(xe).state != xe.state_Failed ? (Cn.AudioModule().PlayOnce(r.GetSound("FallDown")),
                Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_Failed) : this.time = 2,
                i.Warn("游戏失败");
        }
        Visit(e) {
            return 0 == this.step && (this.time += e, this.time > 2 && (this.step = 1, Cn.UIModule().ShowUI(Jt.UIName),
                Cn.AudioModule().StopMusic(), ve.gameEvent.Trigger("GameOver"), Cn.AudioModule().PlayOnce(r.GetSound("Failed")))),
                an.Succeeded;
        }
        Exit() { }
    }
    os.NodeName = "RuleFailed";
    class ns extends jn {
        constructor() {
            super(...arguments), this.step = 0, this.time = 0, this.count = -1, this.grounp = new fn([ke.id]);
        }
        Enter() { }
        Visit(e) {
            return an.Succeeded;
        }
        Exit() { }
    }
    ns.NodeName = "RuleInit";
    class ss extends jn {
        Enter() {
            Cn.AudioModule().PlayOnce(r.GetSound("FallDown")), Ps.NowGameWorld.GetSingleCompoent(xe).state = xe.state_Failed,
                Cn.UIModule().ShowUI(ro.UIName), i.Warn("进入复活");
        }
        Visit(e) {
            return Ci.isNeedReivie ? an.Failed : an.Succeeded;
        }
        Exit() { }
    }
    ss.NodeName = "RuleReivie";
    class as extends jn {
        constructor() {
            super(...arguments), this.time = 0, this.isOver = !1, this.init = !1;
        }
        Enter() {
            this.init ? this.time = Laya.timer.currTimer : (this.time = Laya.timer.currTimer,
                this.init = !0), this.isOver = !1, ve.onTriggerEnter.Register(this, this.OnTriggerEnter);
        }
        Visit(e) {
            if (this.isOver) return an.Succeeded;
            var t = Laya.timer.currTimer - this.time;
            this.time = Laya.timer.currTimer, Ci.pauseKeepTime > 0 ? Ci.pauseKeepTime -= e : Ci.gameTime += t,
                Ci.IsTimeSlow && (Ci.KeepTimeSlow > 0 ? (Ci.KeepTimeSlow -= e, Ci.gameTime -= t / Ci.TimeSlowValue) : Ci.IsTimeSlow = !1),
                Ci.IsHaveTimeSkill && (1e3 * Ci.DeductTimeValue <= Ci.gameTime ? Ci.gameTime -= 1e3 * Ci.DeductTimeValue : Ci.gameTime = 0,
                    Ci.IsHaveTimeSkill = !1);
            let i = Ps.NowGameWorld.GetSingleCompoentEntity(Re);
            return i && i.GetComponent(ke).state == ke.State_Dead && (this.isOver = !0, Ci.isWin = !1,
                Ci.reivieTime > 0 && (Ci.reivieTime--, Ci.isNeedReivie = !0)), an.Failed;
        }
        Exit() { }
        OnTriggerEnter(e, t) {
            var i = Ps.NowGameWorld.GetEntityByID(e), o = Ps.NowGameWorld.GetEntityByID(t);
            i.HasComponent(ke.id) && null != o && o.HasComponent(rt.id) && (i.GetComponent(ke).state = ke.State_Finish,
                i.GetComponent(ke).targetPos.x = o.GetComponent(Te).pos.x, i.GetComponent(ke).targetPos.y = o.GetComponent(Te).pos.y,
                i.GetComponent(ke).targetPos.z = o.GetComponent(Te).pos.z, this.isOver = !0, Ci.isWin = !0);
        }
    }
    as.NodeName = "RuleRunning";
    class rs {
        static GetNodeByName(e) {
            let t;
            switch (e) {
                case Vn.NodeName:
                    t = new Vn();
                    break;

                case Hn.NodeName:
                    t = new Hn();
                    break;

                case Fn.NodeName:
                    t = new Fn();
                    break;

                case zn.NodeName:
                    t = new zn();
                    break;

                case Kn.NodeName:
                    t = new Kn();
                    break;

                case Jn.NodeName:
                    t = new Jn();
                    break;

                case ts.NodeName:
                    t = new ts();
                    break;

                case is.NodeName:
                    t = new is();
                    break;

                case os.NodeName:
                    t = new os();
                    break;

                case ns.NodeName:
                    t = new ns();
                    break;

                case ss.NodeName:
                    t = new ss();
                    break;

                case as.NodeName:
                    t = new as();
            }
            return null == t ? "Any" != e && i.Warn("无法创建对应节点" + e) : t.name = e, t;
        }
    }
    class ls {
        static GetFSM(e) {
            switch (e) {
                case "OnlyUpRule":
                    return this.CreatFSM_OnlyUpRule();

                case "OnlyUpRuleEnd":
                    return this.CreatFSM_OnlyUpRuleEnd();

                case "Rule":
                    return this.CreatFSM_Rule();
            }
            return null;
        }
        static CreatFSM_OnlyUpRule() {
            let e = new kn();
            e.anyStateID = 1, e.enterStateID = 2;
            let t = new En();
            t.id = 1, t.action = rs.GetNodeByName("Any"), t.action.handle = e, e.states.push(t);
            let i = new En();
            i.id = 2, i.action = rs.GetNodeByName("OnlyUpRuleInit"), i.action.handle = e;
            let o = new On();
            o.targetId = 3, i.lines.push(o), e.states.push(i);
            let n = new En();
            return n.id = 3, n.action = rs.GetNodeByName("OnlyUpRuleEnd"), n.action.handle = e,
                e.states.push(n), e;
        }
        static CreatFSM_OnlyUpRuleEnd() {
            let e = new kn();
            e.anyStateID = 1, e.enterStateID = 2;
            let t = new En();
            t.id = 1, t.action = rs.GetNodeByName("Any"), t.action.handle = e, e.states.push(t);
            let i = new En();
            i.id = 2, i.action = rs.GetNodeByName("OnlyUpRuleInit"), i.action.handle = e;
            let o = new On();
            o.targetId = 3, i.lines.push(o), e.states.push(i);
            let n = new En();
            return n.id = 3, n.action = rs.GetNodeByName("RuleEnd"), n.action.handle = e, e.states.push(n),
                e;
        }
        static CreatFSM_Rule() {
            let e = new kn();
            e.anyStateID = 1, e.enterStateID = 2;
            let t = new En();
            t.id = 1, t.action = rs.GetNodeByName("Any"), t.action.handle = e, e.states.push(t);
            let i = new En();
            i.id = 2, i.action = rs.GetNodeByName("RuleInit"), i.action.handle = e;
            let o = new On();
            o.targetId = 3, i.lines.push(o), e.states.push(i);
            let n = new En();
            n.id = 3, n.action = rs.GetNodeByName("RuleRunning"), n.action.handle = e;
            let s = new On();
            s.targetId = 6;
            let a = rs.GetNodeByName("RuleIsNeedRevive");
            a.handle = e, a.numValue = 0, a.strValue = "", a.negation = !1, s.conditions.push(a),
                n.lines.push(s);
            let r = new On();
            r.targetId = 5;
            let l = rs.GetNodeByName("RuleIsWin");
            l.handle = e, l.numValue = 0, l.strValue = "", l.negation = !0, r.conditions.push(l),
                n.lines.push(r);
            let h = new On();
            h.targetId = 4;
            let d = rs.GetNodeByName("RuleIsWin");
            d.handle = e, d.numValue = 0, d.strValue = "", d.negation = !1, h.conditions.push(d),
                n.lines.push(h), e.states.push(n);
            let m = new En();
            m.id = 4, m.action = rs.GetNodeByName("RuleEnd"), m.action.handle = e, e.states.push(m);
            let c = new En();
            c.id = 5, c.action = rs.GetNodeByName("RuleFailed"), c.action.handle = e, e.states.push(c);
            let u = new En();
            u.id = 6, u.action = rs.GetNodeByName("RuleReivie"), u.action.handle = e;
            let p = new On();
            return p.targetId = 3, u.lines.push(p), e.states.push(u), e;
        }
    }
    class hs extends yn {
        constructor() {
            super(...arguments), this.systemName = "RuleSystemSystem", this.grounp = new fn([dt.id]),
                this.isNeedClosePauseUI = !1;
        }
        Init() {
            Cn.UIModule().ShowUI(ri.UIName), ve.OnAppHideAndShow.Register(this, this.OnAppHideAndShow);
        }
        OnAppHideAndShow(e) {
            let t = this;
            if (e) setTimeout(function () {
                t.isNeedClosePauseUI && Cn.UIModule().HideUI(ii.UIName);
            }, 500); else {
                if (Cn.UIModule().GetUI(ni.UIName).isShow) return void (this.isNeedClosePauseUI = !1);
                if (Cn.UIModule().GetUI(po.UIName).isShow) return void (this.isNeedClosePauseUI = !1);
                if (Cn.UIModule().GetUI(ui.UIName).isShow) return void (this.isNeedClosePauseUI = !1);
                if (Cn.UIModule().GetUI(yo.UIName).isShow) return void (this.isNeedClosePauseUI = !1);
                Cn.UIModule().GetUI(ii.UIName).isShow ? this.isNeedClosePauseUI = !1 : this.isNeedClosePauseUI = !0,
                    Cn.UIModule().ShowUI(ii.UIName);
            }
        }
        Update() { }
        FixedUpdate() {
            let e = this.grounp.GetEntitys(this.world);
            for (let t = 0; t < e.length; t++) {
                e[t].GetComponent(dt).fsmhandle.Update(o.FixedTimeDelta);
            }
        }
        LateUpdate() { }
        Destroy() {
            Cn.UIModule().HideUI(ri.UIName), ve.OnAppHideAndShow.Remove(this, this.OnAppHideAndShow);
        }
        OnAddComponent(e, t) {
            if (t.componentId == dt.id) {
                let i = t, o = ls.GetFSM(i.fsmName);
                i.fsmhandle = o, i.fsmhandle.Init(e);
            }
        }
        OnRemoveComponent(e, t) { }
    }
    class ds extends yn {
        constructor() {
            super(...arguments), this.systemName = "BTSystem", this.grounp = new fn([it.id]);
        }
        Init() { }
        Update() { }
        FixedUpdate() {
            let e = this.grounp.GetEntitys(this.world);
            for (let t = 0; t < e.length; t++) {
                let i = e[t].GetComponent(it);
                i.ban || i.fsmhandle.Update(o.FixedTimeDelta);
            }
        }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            if (t.componentId == it.id) {
                let i = t, o = ls.GetFSM(i.fsmName);
                i.fsmhandle = o, i.fsmhandle.Init(e);
            }
        }
        OnRemoveComponent(e, t) { }
    }
    class ms extends Laya.Script3D {
        onTriggerEnter(e) {
            -1 == e.owner.name.indexOf("DeadZone") ? null != e.owner.getComponent(Un) && ve.onTriggerEnter.Trigger(this.owner.getComponent(Un).ecsId, e.owner.getComponent(Un).ecsId) : ve.onTriggerEnter.Trigger(this.owner.getComponent(Un).ecsId, -2);
        }
    }
    class cs extends yn {
        constructor() {
            super(...arguments), this.systemName = "TriggerSystem";
        }
        Init() {
            ve.onTriggerEnter.Register(this, this.OnTrigger);
        }
        OnTrigger(e, t) {
            var i = this.world.GetEntityByID(e), o = this.world.GetEntityByID(t);
            this.Createprop(o, i);
        }
        Createprop(e, t) {
            var i = e.GetComponent(Oe).transform.position, o = t.GetComponent(Oe).transform.position, n = t.GetComponent(ke);
            let s = new Laya.Vector3();
            Laya.Vector3.subtract(i, o, s), n.GivePower = s, n.UsePower = !0;
        }
        static RestoreFollowpropPos(e) {
            return null;
        }
        static RemovepropList(e, t) {
            return null;
        }
        Destroy() {
            ve.onTriggerEnter.Remove(this, this.OnTrigger);
        }
        static RandomFollowPropPos() {
            return null;
        }
    }
    cs.TheNewPropList = [];
    class us extends Laya.Script3D {
        constructor() {
            super(...arguments), this.skinId = "", this.skinLv = 1, this.uid = 1;
        }
        onAwake() { }
        LoadData(e, t, i) {
            this.skinId = e, this.skinLv = t, this.uid = i;
        }
        onUpdate() { }
    }
    class ps extends yn {
        constructor() {
            super(...arguments), this.systemName = "UnitSystem", this.vec = new Laya.Vector3(0, 0, 0),
                this.from = new Laya.Vector3(0, 0, 0), this.vec2 = new Laya.Vector2(0, 0), this.grounp = new fn([ke.id]),
                this.useTime = 0, this.useTime2 = 0, this.IsAirSpintTXplayer = !1, this.IsChangeAirSpint = !1,
                this.IstanghuangAir = !1, this.maxDownSpeedY = -20, this.nowIphoneLevel = 1, this.nowBgm = 1;
        }
        Init() {
            Ii.UpdateTimeBth("Normal");
        }
        Update() {
            Ci.isRecord && (Ci.RecordTime -= o.TimeDelta);
            let e = this.world.GetEntitysByMatcher(this.grounp, !0);
            e.length;
            for (let w = 0; w < e.length; w++) {
                var t = e[w], n = t.GetComponent(ke), s = t.GetComponent(Oe), a = t.GetComponent($e);
                t.GetComponent(Te);
                if (!n.banLogic) {
                    if (Ii.UpdateJumpBth(n.HeroHaveJumpKeyNumber, n.HeroAllJumpKeyNumber, "NoProp", n.propList, n.IsKeepAirPlay, n.IsAIPlayer),
                        n.useInput && (Cn.InputModule().IsKeyDown(n.TimeUpKey) && (Ii.UpdateTimeBth("Up"),
                            n.TimeSaling = 1.5, Cn.InputModule().TriggerKeyUp(Laya.Keyboard.L)), Cn.InputModule().IsKeyDown(n.TimeNormal) && (Ii.UpdateTimeBth("Normal"),
                                n.TimeSaling = 1, Cn.InputModule().TriggerKeyUp(Laya.Keyboard.I)), Cn.InputModule().IsKeyDown(n.TimeDownKey) && (Ii.UpdateTimeBth("Slow"),
                                    n.TimeSaling = .5, Cn.InputModule().TriggerKeyUp(Laya.Keyboard.K))), n.IsAIPlayer ? Ni.isLoad1v1 && (Ci.gameHight1V1 = s.transform.position.y + 2) : Ci.gameHight = s.transform.position.y + 2,
                        s.rigid.linearDamping = 0, n.jumpTrigger > 0 && (n.jumpTime -= o.LimitTimeDelta),
                        n.jumpFailAllowTime > 0 && (n.jumpFailAllowTime -= o.LimitTimeDelta), n.UsePower) return void this.GivePower(n, s);
                    if (n.state == ke.State_Dead && a.nowClipName != n.DieClip) {
                        if (s.rigid.linearVelocity = new Laya.Vector3(0, 0, 0), s.rigid.friction = 50, a.SetAnimation(n.TimeSaling, n.DieClip),
                            Ci.IsRecordIng && !n.IsAIPlayer && Ci.isRecord) {
                            Ci.RecordTime = 0;
                            let e = new Laya.Vector3(0, 0, 0);
                            e.x = s.transform.localPosition.x, e.y = s.transform.localPosition.y, e.z = s.transform.localPosition.z;
                            let t = new fi(e, 6, "");
                            Ci.AIRecordPointList.push(t), i.Warn("添加点6");
                        }
                        Cn.AudioModule().PlayOnce(r.GetSound("LackTime"));
                    }
                    if (n.state == ke.State_pos && (a.nowClipName != n.idleClip && a.SetAnimation(n.TimeSaling, n.idleClip),
                        s.rigid.linearVelocity = new Laya.Vector3(0, 0, 0), s.rigid.friction = 5), n.state == ke.State_IdleAndMove) {
                        this.SetAtk(n, t);
                        let e = -30;
                        if (s.rigid.gravity = new Laya.Vector3(0, e * n.TimeSaling * n.TimeSaling, 0), n.IsPlayerJump = !1,
                            n.HeroHaveJumpKeyNumber = n.HeroAllJumpKeyNumber, n.moveSpeed = n.DefmoveSpeed + n.moveSpeedUpValue,
                            n.moveSpeed *= n.TimeSaling, n.IsUseAirSprint = !1, n.IsAirSprintEnd = !1, n.UseCannon && (n.UseCannon = !1,
                                Ci.IsRecordIng && !n.IsAIPlayer && (Ci.isRecord = !0)), Ci.IsRecordIng && !n.IsAIPlayer && Ci.isRecord && Ci.RecordTime <= 0) if (Ci.RecordTime = .5,
                                    Ci.AIRecordPointList.length > 0 && Laya.Vector3.distance(Ci.AIRecordPointList[Ci.AIRecordPointList.length - 1].pos, s.transform.localPosition) < .3) {
                                let e = new Laya.Vector3(0, 0, 0);
                                e.x = s.transform.localPosition.x, e.y = s.transform.localPosition.y, e.z = s.transform.localPosition.z;
                                let t = new fi(e, 2, "");
                                Ci.AIRecordPointList.push(t);
                            } else {
                                let e = new Laya.Vector3(0, 0, 0);
                                e.x = s.transform.localPosition.x, e.y = s.transform.localPosition.y, e.z = s.transform.localPosition.z;
                                let t = new fi(e, 0, "");
                                Ci.AIRecordPointList.push(t);
                            }
                        if (Ii.UpdateJumpBth(n.HeroHaveJumpKeyNumber, n.HeroAllJumpKeyNumber, "justJump", n.propList, n.IsKeepAirPlay, n.IsAIPlayer),
                            n.useInput && (0 == n.playIndex && (n.dir.x = Cn.InputModule().GetAxisValue(Ot.HorizontalAxis),
                                n.dir.y = 0, n.dir.z = Cn.InputModule().GetAxisValue(Ot.VerticalAxis)), 1 == n.playIndex && (n.dir.x = Cn.InputModule().GetAxisValue(Ot.HorizontalAxis2),
                                    n.dir.y = 0, n.dir.z = Cn.InputModule().GetAxisValue(Ot.VerticalAxis2)), 0 != n.dir.x || 0 != n.dir.z)) {
                            this.vec2.x = n.dir.x, this.vec2.y = n.dir.z;
                            var l = Yt.VecToAngle(this.vec2) + n.viewYangle;
                            this.vec2 = Yt.AngleToDir(l), n.dir.x = this.vec2.x, n.dir.z = this.vec2.y, Laya.Vector3.normalize(n.dir, n.dir);
                        }
                        this.vec.x = s.transform.localPosition.x, this.vec.y = s.transform.localPosition.y - 2,
                            this.vec.z = s.transform.localPosition.z, this.from.x = s.transform.localPosition.x,
                            this.from.y = s.transform.localPosition.y + 1, this.from.z = s.transform.localPosition.z;
                        var h = new Laya.HitResult();
                        if (Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.raycastFromTo(this.from, this.vec, h, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER),
                            h.succeeded) {
                            //标记
                            if ("End" != h.collider.owner.name || Ci.isEnd || (n.IsAIPlayer || (Ci.isWin = !0,
                                Ci.isEnd = !0), n.state = ke.State_Finish), !n.IsAIPlayer) {
                                var d = h.collider.owner.getComponent(Zn);
                                // null != d && d.IsOn && d.UseSave();
                            }
                            if (Ci.IsRecordIng && !n.IsAIPlayer && (h.collider.owner.name.includes("MovePlatform") ? (Ci.isRecord = !1,
                                Ci.AIRecordPointList.length > 3 && !n.IsOnMovePlatform && (Ci.AIRecordPointList.splice(Ci.AIRecordPointList.length - 1),
                                    Ci.AIRecordPointList[Ci.AIRecordPointList.length - 1].type = 3), n.IsOnMovePlatform = !0) : (n.IsOnMovePlatform && (Ci.isRecord = !0),
                                        n.IsOnMovePlatform = !1)), !n.IsAIPlayer) {
                                var m = h.collider.owner.getComponent(qn);
                                if (null != m) {
                                    Ci.IsOnSoundBlock = !0, m.PlaySound(), Cn.UIModule().GetUI(qt.UIName).soundTime = 2;
                                } else Ci.IsOnSoundBlock = !1;
                            }
                            var c = h.collider.owner.getComponent(Yn);
                            if (null != c) {
                                if (2 == c.Type && null == Ci.nowDianTi) {
                                    Ci.nowDianTi = c, Ci.nowDianTiNode = h.collider.owner, Cn.UIModule().ShowUI(ti.UIName);
                                    let e = Ci.nowDianTiNode.getChildByName("Door1").getComponent(Laya.Animator), t = Ci.nowDianTiNode.getChildByName("Door2").getComponent(Laya.Animator);
                                    e.play("off"), t.play("off"), Ci.nowDianTiNode.getChildByName("btn1").getComponent(Laya.Animator).play("on");
                                }
                                c.IsOnTime = 1, n.addSpeed.x = c.offset.x, n.addSpeed.z = c.offset.z, c.offset.y < 0 ? n.addSpeed.y = c.offset.y : n.addSpeed.y = 0;
                            } else n.addSpeed.x = 0, n.addSpeed.z = 0, n.addSpeed.y = 0;
                        } else n.state = ke.State_Air, n.addSpeed.x = 0, n.addSpeed.z = 0, n.addSpeed.y = 0,
                            n.jumpFailAllowTime = .15;
                        var u = s.rigid.linearVelocity.y;
                        if (n.ctrlYSpeed && (u = n.ySpeed), 0 != n.dir.x || 0 != n.dir.z) {
                            s.rigid.friction = 0, Laya.Vector3.scale(n.dir, n.moveSpeed, this.vec), s.rigid.linearVelocity = new Laya.Vector3(this.vec.x + n.addSpeed.x, u + n.addSpeed.y, this.vec.z + n.addSpeed.z),
                                this.vec2.x = -n.dir.x, this.vec2.y = n.dir.z;
                            var p = Yt.VecToAngle(this.vec2) * Yt.DegToPi;
                            Laya.Quaternion.createFromYawPitchRoll(p, 0, 0, s.rigid.colliderShape.localRotation),
                                a.nowClipName != n.runClip && (n.isSkinPos = !1, "Braced" == a.nowClipName ? a.SetAnimation(n.TimeSaling, n.runClip, .3, 1 * n.clipSpeed_Run) : a.SetAnimation(n.TimeSaling, n.runClip, .1, 1 * n.clipSpeed_Run));
                        } else s.rigid.friction = 5, s.rigid.linearVelocity = new Laya.Vector3(0 + n.addSpeed.x, u + n.addSpeed.y, 0 + n.addSpeed.z),
                            a.nowClipName != n.idleClip ? ("Braced" == a.nowClipName && a.SetAnimation(n.TimeSaling, n.idleClip, .5),
                                a.nowClipName == n.idleClip2 || a.nowClipName == n.idleClip3 || a.SetAnimation(n.TimeSaling, n.idleClip, .3),
                                n.idleTime = 0) : (a.nowClipName == n.idleClip && (n.idleTime += o.TimeDelta), n.idleTime >= 8 && (0 == n.idleIndex ? (n.idleIndex++,
                                    a.SetAnimation(n.TimeSaling, n.idleClip2, .2, 1, n.idleClip)) : 1 == n.idleIndex && (n.idleIndex = 0,
                                        n.idleIsLoop ? a.SetAnimation(n.TimeSaling, n.idleClip3, .5, 1) : a.SetAnimation(n.TimeSaling, n.idleClip3, .5, 1, n.idleClip, .2, 1))));
                        if (Cn.InputModule().IsKeyDown(n.jumpKey) && !n.IsAIPlayer && (n.jumpTrigger = .02,
                            n.IsPlayerJump = !0), !n.ctrlYSpeed && n.jumpTrigger > 0) {
                            if (
                                n.jumpTrigger = 0, n.IsAIPlayer ?
                                    s.rigid.linearVelocity = new Laya.Vector3(s.rigid.linearVelocity.x, Ci.jumpSpeed * n.TimeSaling + 1.8, s.rigid.linearVelocity.z)
                                    : s.rigid.linearVelocity = new Laya.Vector3(s.rigid.linearVelocity.x, Ci.jumpSpeed * n.TimeSaling, s.rigid.linearVelocity.z),
                                Ci.IsRecordIng && !n.IsAIPlayer && Ci.isRecord) {
                                Ci.RecordTime = 0;
                                let e = new Laya.Vector3(0, 0, 0);
                                e.x = s.transform.localPosition.x, e.y = s.transform.localPosition.y, e.z = s.transform.localPosition.z;
                                let t = new fi(e, 1, "");
                                Ci.AIRecordPointList.push(t);
                            }
                            n.HeroHaveJumpKeyNumber--, Ii.UpdateJumpBth(n.HeroHaveJumpKeyNumber, n.HeroAllJumpKeyNumber, "justJump", n.propList, n.IsKeepAirPlay, n.IsAIPlayer),
                                n.state = ke.State_Air, n.IsAIPlayer || (Ci.IsOnSoundBlock = !1), a.SetAnimation(n.TimeSaling, n.jumpClip, 0, .7),
                                n.useInput ? Rt.CreatPrefabEntityUsePos(Ae.JumpEffect, t.GetComponent(Te).pos) : Rt.CreatPrefabEntityUsePos(Ae.JumpEffect2, t.GetComponent(Te).pos),
                                n.jumpTime = .5, n.addSpeed.x = 0, n.addSpeed.z = 0, n.addSpeed.y = 0;
                        }
                        n.UpYes && (n.UpYes = !1, s.transform.localRotationEulerY = n.upupRoationY), this.skinVoid(s, n, a, t);
                    }
                    if (n.state == ke.State_Air) {
                        if (Ci.IsRecordIng && n.UseJetpack && !n.IsAIPlayer && Ci.isRecord && Ci.RecordTime <= 0) {
                            Ci.RecordTime = .2;
                            let e = new Laya.Vector3(0, 0, 0);
                            e.x = s.transform.localPosition.x, e.y = s.transform.localPosition.y, e.z = s.transform.localPosition.z;
                            let t = new fi(e, 4, "");
                            Ci.AIRecordPointList.push(t);
                        }
                        if (!n.isSkinPos) {
                            n.isSkinPos = !0;
                            let e = new Laya.Vector3(s.transform.position.x, s.transform.position.y, s.transform.position.z);
                            s.transform.getForward(e), e.x *= .1, e.z *= .1, e.x += s.transform.localPosition.x,
                                e.y += s.transform.localPosition.y, e.z += s.transform.localPosition.z, n.skinPos = e;
                        }
                        if (this.vec.x = s.rigid.linearVelocity.x, this.vec.z = s.rigid.linearVelocity.z,
                            this.vec.y = 0, n.Istanhuang && !this.IstanghuangAir && (-1 != n.propList.indexOf("JumpTwice") ? n.HeroHaveJumpKeyNumber -= 2 : n.HeroHaveJumpKeyNumber--,
                                Ii.UpdateJumpBth(n.HeroHaveJumpKeyNumber, n.HeroAllJumpKeyNumber, "justJump", n.propList, n.IsKeepAirPlay, n.IsAIPlayer),
                                this.IstanghuangAir = !0, setTimeout(() => {
                                    n.Istanhuang = !1, this.IstanghuangAir = !1;
                                }, 300)), n.useInput && (0 == n.playIndex && (n.dir.x = Cn.InputModule().GetAxisValue(Ot.HorizontalAxis),
                                    n.dir.y = 0, n.dir.z = Cn.InputModule().GetAxisValue(Ot.VerticalAxis)), 1 == n.playIndex && (n.dir.x = Cn.InputModule().GetAxisValue(Ot.HorizontalAxis2),
                                        n.dir.y = 0, n.dir.z = Cn.InputModule().GetAxisValue(Ot.VerticalAxis2)), 0 != n.dir.x || 0 != n.dir.z)) {
                            this.vec2.x = n.dir.x, this.vec2.y = n.dir.z;
                            l = Yt.VecToAngle(this.vec2) + n.viewYangle;
                            this.vec2 = Yt.AngleToDir(l), n.dir.x = this.vec2.x, n.dir.z = this.vec2.y, Laya.Vector3.normalize(n.dir, n.dir);
                        }
                        if ((u = s.rigid.linearVelocity.y) < 0) {
                            let e = -30;
                            s.rigid.gravity = new Laya.Vector3(0, e * n.TimeSaling * n.TimeSaling, 0);
                        }
                        if (n.ctrlYSpeed && (u = n.ySpeed), u < this.maxDownSpeedY && (u = this.maxDownSpeedY),
                            s.rigid.applyForce(this.vec), 0 != n.dir.x || 0 != n.dir.z) {
                            Laya.Vector3.scale(n.dir, n.moveSpeed, this.vec), s.rigid.linearVelocity = new Laya.Vector3(this.vec.x, u, this.vec.z),
                                this.vec2.x = -n.dir.x, this.vec2.y = n.dir.z;
                            p = Yt.VecToAngle(this.vec2) * Yt.DegToPi;
                            s.rigid.friction = 0, Laya.Quaternion.createFromYawPitchRoll(p, 0, 0, s.rigid.colliderShape.localRotation);
                        } else s.rigid.friction = 5, s.rigid.linearVelocity = new Laya.Vector3(0, u, 0);
                        h = new Laya.HitResult();
                        this.vec.x = s.transform.localPosition.x, this.vec.y = s.transform.localPosition.y - .5,
                            this.vec.z = s.transform.localPosition.z, this.from.x = s.transform.localPosition.x,
                            this.from.y = s.transform.localPosition.y + 1, this.from.z = s.transform.localPosition.z,
                            n.fallTime += o.TimeDelta, n.jumpTrigger -= o.TimeDelta, n.jumpTime > 0 && (n.jumpTime -= o.TimeDelta);
                        let e = !1, i = n.fallY - s.transform.localPosition.y;
                        u < 0 ? (0 == n.fallY && (n.fallY = s.transform.localPosition.y), i >= n.fallYMax && (e = !0),
                            i >= n.atkY && u <= this.maxDownSpeedY && (n.isAtk = !0)) : (n.isAtk = !1, u > 5 && (n.fallYMax = .1),
                                n.fallY = 0), n.jumpTime <= 0 && (n.useInput && Cn.InputModule().IsKeyDown(n.jumpKey) && !n.IsAIPlayer && (n.jumpTrigger = .02),
                                    a.nowClipName != n.fallClip && n.fallTime >= .1 && e && (n.ctrlYSpeed ? a.SetAnimation(n.TimeSaling, n.fallClip, 0, 3) : a.SetAnimation(n.TimeSaling, n.fallClip, .3, 3)),
                                    Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.raycastFromTo(this.from, this.vec, h, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER),
                                    h.succeeded && (n.state = ke.State_IdleAndMove, n.fallYMax = 2, n.fallTime = 0,
                                        Rt.CreatPrefabEntityUsePos(Ae.LandEffect, t.GetComponent(Te).pos))), this.upupVoid(s, n, a, t);
                    }
                    var g = this.world.GetEntityByID(n.nowLevelId);
                    if (null != g) {
                        var I = g.GetComponent(It);
                        0 == Ci.isShowInGameDeadItemUI && t.GetComponent(Te).pos.y < I.deadYPos + 7 && (Ci.IsHaveHeart ? Ci.Useheart = !0 : (Ci.itemJetPackCount > 0 || Ci.itemCannonCount > 0) && (Ci.isShowInGameDeadItemUI,
                            Cn.UIModule().ShowUI(po.UIName), Ci.isShowInGameDeadItemUI = !0)), t.GetComponent(Te).pos.y <= I.deadYPos + 1 && (Ci.IsHaveHeart ? Ci.Useheart = !0 : n.IsAIPlayer ? (n.state = ke.State_Reheart,
                                Ci.NeedcleanPoint = !0) : (n.state = ke.State_Dead, Ci.CleatAllItem(t)));
                    }
                    if (n.state == ke.State_Finish && (Ci.KeepTimeSlow = 0, Ci.CleatAllItem(t), s.rigid.clearForces(),
                        s.rigid.linearVelocity = new Laya.Vector3(0, 0, 0), s.rigid.gravity = new Laya.Vector3(0, 0, 0),
                        a.SetAnimation(n.TimeSaling, n.idleClip2, .5, 1, n.idleClip), Laya.Quaternion.createFromYawPitchRoll(270 * Yt.DegToPi, 0, 0, s.rigid.colliderShape.localRotation)),
                        n.state == ke.State_Ice && (s.rigid.clearForces(), s.rigid.linearVelocity = new Laya.Vector3(0, 0, 0),
                            s.rigid.gravity = new Laya.Vector3(0, 0, 0)), n.state == ke.State_UsePower && (n.jumpTime > 0 && (n.jumpTime -= o.TimeDelta),
                                n.jumpTime <= 0)) {
                        h = new Laya.HitResult();
                        this.vec.x = s.transform.localPosition.x, this.vec.y = s.transform.localPosition.y - .5,
                            this.vec.z = s.transform.localPosition.z, this.from.x = s.transform.localPosition.x,
                            this.from.y = s.transform.localPosition.y + 1, this.from.z = s.transform.localPosition.z,
                            Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.raycastFromTo(this.from, this.vec, h, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER),
                            h.succeeded && (n.state = ke.State_IdleAndMove, n.fallTime = 0, Rt.CreatPrefabEntityUsePos(Ae.LandEffect, t.GetComponent(Te).pos));
                    }
                    if (n.state == ke.State_Free) {
                        if (Ci.IsRecordIng && !n.IsAIPlayer && !n.UseCannon) {
                            n.UseCannon = !0, Ci.RecordTime = 0, Ci.isRecord = !1;
                            let e = new Laya.Vector3(0, 0, 0);
                            e.x = s.transform.localPosition.x, e.y = s.transform.localPosition.y, e.z = s.transform.localPosition.z;
                            let t = 5, i = n.CannonPower.x.toFixed(1) + "|" + n.CannonPower.y.toFixed(1) + "|" + n.CannonPower.z.toFixed(1), o = new fi(e, t, i);
                            Ci.AIRecordPointList.push(o);
                        }
                        if (n.jumpTime > 0 && (n.jumpTime -= o.TimeDelta), n.jumpTime <= 0) {
                            h = new Laya.HitResult();
                            this.vec.x = s.transform.localPosition.x, this.vec.y = s.transform.localPosition.y - .5,
                                this.vec.z = s.transform.localPosition.z, this.from.x = s.transform.localPosition.x,
                                this.from.y = s.transform.localPosition.y + 1, this.from.z = s.transform.localPosition.z,
                                Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.raycastFromTo(this.from, this.vec, h, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER),
                                h.succeeded && (n.isAtk = !1, n.state = ke.State_IdleAndMove, n.fallTime = 0, Rt.CreatPrefabEntityUsePos(Ae.LandEffect, t.GetComponent(Te).pos));
                        }
                    }
                    if (n.state == ke.State_AirSprint) {
                        if (this.vec.x = s.rigid.linearVelocity.x, this.vec.z = s.rigid.linearVelocity.z,
                            this.vec.y = 0, n.useInput) if (0 == n.playIndex && (n.dir.x = Cn.InputModule().GetAxisValue(Ot.HorizontalAxis),
                                n.dir.y = 0, n.dir.z = Cn.InputModule().GetAxisValue(Ot.VerticalAxis)), 1 == n.playIndex && (n.dir.x = Cn.InputModule().GetAxisValue(Ot.HorizontalAxis2),
                                    n.dir.y = 0, n.dir.z = Cn.InputModule().GetAxisValue(Ot.VerticalAxis2)), 0 != n.dir.x || 0 != n.dir.z) {
                                this.vec2.x = n.dir.x, this.vec2.y = n.dir.z;
                                l = Yt.VecToAngle(this.vec2) + n.viewYangle;
                                this.vec2 = Yt.AngleToDir(l), n.dir.x = this.vec2.x, n.dir.z = this.vec2.y, Laya.Vector3.normalize(n.dir, n.dir);
                            } else this.vec2.x = n.dir.x, this.vec2.y = n.dir.z;
                        u = s.rigid.linearVelocity.y;
                        if (n.ctrlYSpeed && (u = n.ySpeed), u < -50 && (u = -50), s.rigid.applyForce(this.vec),
                            0 != n.dir.x || 0 != n.dir.z) {
                            Laya.Vector3.scale(n.dir, n.moveSpeed * n.AirSprintGoValue, this.vec), s.rigid.linearVelocity = new Laya.Vector3(this.vec.x, u, this.vec.z),
                                this.vec2.x = -n.dir.x, this.vec2.y = n.dir.z;
                            p = Yt.VecToAngle(this.vec2) * Yt.DegToPi;
                            if (s.rigid.friction = 0, Laya.Quaternion.createFromYawPitchRoll(p, 0, 0, s.rigid.colliderShape.localRotation),
                                !this.IsAirSpintTXplayer) {
                                let e = t.GetComponent(Te).pos, i = t.GetComponent(Te).rotation;
                                var C = e.clone(), y = i.clone();
                                C.x += 0, C.z += 1.5, C.y += 0, y.y = 0, Rt.CreatPrefabEntityUsePos(Ae.LandEffect, C, y),
                                    this.IsAirSpintTXplayer = !0;
                            }
                        } else {
                            let e = t.GetComponent(Te).rotation;
                            var _ = Yt.AngleToDir(e.y);
                            n.dir.x = _.x, n.dir.z = _.y, Laya.Vector3.scale(n.dir, n.moveSpeed * n.AirSprintGoValue, this.vec),
                                s.rigid.linearVelocity = new Laya.Vector3(this.vec.x, u, this.vec.z), this.vec2.x = -n.dir.x,
                                this.vec2.y = n.dir.z;
                            p = Yt.VecToAngle(this.vec2) * Yt.DegToPi;
                            if (s.rigid.friction = 0, Laya.Quaternion.createFromYawPitchRoll(p, 0, 0, s.rigid.colliderShape.localRotation),
                                !this.IsAirSpintTXplayer) {
                                let e = t.GetComponent(Te).pos, i = t.GetComponent(Te).rotation;
                                C = e.clone(), y = i.clone();
                                C.x += 0, C.z += 1.5, C.y += 0, y.y = 0, Rt.CreatPrefabEntityUsePos(Ae.LandEffect, C, y),
                                    this.IsAirSpintTXplayer = !0;
                            }
                        }
                        h = new Laya.HitResult();
                        this.vec.x = s.transform.localPosition.x, this.vec.y = s.transform.localPosition.y - .5,
                            this.vec.z = s.transform.localPosition.z, this.from.x = s.transform.localPosition.x,
                            this.from.y = s.transform.localPosition.y + 1, this.from.z = s.transform.localPosition.z,
                            n.jumpTrigger -= o.TimeDelta, n.jumpTime > 0 && (n.jumpTime -= o.TimeDelta), n.jumpTime <= 0 && (n.useInput && Cn.InputModule().IsKeyDown(n.jumpKey) && !n.IsAIPlayer && (n.jumpTrigger = .02),
                                Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.raycastFromTo(this.from, this.vec, h, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER),
                                h.succeeded && (n.state = ke.State_IdleAndMove, this.IsChangeAirSpint = !1, this.IsAirSpintTXplayer = !1,
                                    Rt.CreatPrefabEntityUsePos(Ae.LandEffect, t.GetComponent(Te).pos), n.fallTime = 0)),
                            n.state != ke.State_AirSprint || this.IsChangeAirSpint || (this.IsChangeAirSpint = !0,
                                setTimeout(() => {
                                    n.IsAirSprintEnd = !0, this.IsChangeAirSpint = !1;
                                }, 700));
                    }
                    if (n.state == ke.State_Reheart && (0 == n.ReHeartStep && (s.transform.position = new Laya.Vector3(n.nowCheckPointPosition.x, n.nowCheckPointPosition.y, n.nowCheckPointPosition.z + 1),
                        Laya.Quaternion.createFromYawPitchRoll(0, 0, 0, s.rigid.colliderShape.localRotation),
                        this.vec.x = s.transform.localPosition.x, this.vec.y = s.transform.localPosition.y,
                        this.vec.z = s.transform.localPosition.z, this.from.x = s.transform.localPosition.x,
                        this.from.y = s.transform.localPosition.y, this.from.z = s.transform.localPosition.z,
                        n.ReHeartStep = 1, n.ReHeartTime = .1), 1 == n.ReHeartStep ? (n.ReHeartTime -= o.LimitTimeDelta,
                            n.ReHeartTime <= 0 ? (n.ReHeartStep = 2, n.ReHeartTime = .1) : s.rigid.linearVelocity = new Laya.Vector3(0, 8, 0)) : 2 == n.ReHeartStep ? (s.rigid.linearVelocity = new Laya.Vector3(0, 1, 0),
                                n.ReHeartTime -= o.LimitTimeDelta, n.ReHeartTime <= 0 && (n.ReHeartStep = 3)) : 3 == n.ReHeartStep && (n.state = ke.State_Air,
                                    Ci.Useheart = !1, n.ReHeartStep = 0)), n.state == ke.State_UpUp && (n.upupTime += o.TimeDelta,
                                        n.upupTime > .1)) {
                        let e = 2.8 * n.TimeSaling, i = 0, a = 0, r = 0;
                        null != n.movePosNow && (i = n.movePosNow.x - n.movePosSave.x, a = n.movePosNow.y - n.movePosSave.y,
                            r = n.movePosNow.z - n.movePosSave.z), n.moveaddY += e * o.TimeDelta;
                        let l = new Laya.Vector3(n.movePosMy.x + i, n.movePosMy.y + n.moveaddY + a, n.movePosMy.z + r);
                        s.transform.localRotationEulerY = t.GetComponent(Te).rotation.y, s.transform.position = l;
                        let h = !1;
                        s.transform.position.y >= n.intersectionPoint.y + a ? h = !0 : n.upupTime > 3 && (h = !0),
                            h && (n.upEndTime = 0, null != n.movePosNow && (n.movePosSave.y = n.movePosNow.y),
                                n.movePosMy.y = s.transform.position.y, n.state = ke.State_UpEnd, n.addX = n.intersectionPoint.x - s.transform.position.x,
                                n.addZ = n.intersectionPoint.z - s.transform.position.z);
                    }
                    if (n.state == ke.State_Skin && (n.skinTime += o.TimeDelta, n.skinTime >= 1 && (s.transform.position = new Laya.Vector3(t.GetComponent(Te).pos.x, t.GetComponent(Te).pos.y, t.GetComponent(Te).pos.z),
                        s.transform.localRotationEulerY = n.viewYangle, Laya.Quaternion.createFromYawPitchRoll(-n.viewYangle * Yt.DegToPi, 0, 0, s.rigid.colliderShape.localRotation),
                        n.state = ke.State_IdleAndMove, n.skinTime = 0)), n.state == ke.State_UpEnd) {
                        let e = .3 / n.TimeSaling, t = n.addX / e, i = n.addZ / e;
                        t *= o.TimeDelta, i *= o.TimeDelta;
                        let a = 0, r = 0, l = 0;
                        null != n.movePosNow && (a = n.movePosNow.x - n.movePosSave.x, r = n.movePosNow.y - n.movePosSave.y,
                            l = n.movePosNow.z - n.movePosSave.z, t = n.addX / .2, i = n.addZ / .2);
                        var f = Yt.MoveTowards(s.transform.position.x, n.intersectionPoint.x + a, Math.abs(t)), S = Yt.MoveTowards(s.transform.position.z, n.intersectionPoint.z + l, Math.abs(i));
                        let h = new Laya.Vector3(f, n.movePosMy.y + r, S);
                        s.transform.position = h, n.upEndTime += o.TimeDelta;
                        let d = !1;
                        s.transform.position.x == n.intersectionPoint.x + a && s.transform.position.z == n.intersectionPoint.z + l && (d = !0),
                            (n.upEndTime > .3 * n.TimeSaling || d) && (s.rigid.isKinematic && (s.rigid.isKinematic = !1,
                                s.rigid.enabled = !0), s.transform.localRotationEulerY = n.viewYangle, Laya.Quaternion.createFromYawPitchRoll(-n.viewYangle * Yt.DegToPi, 0, 0, s.rigid.colliderShape.localRotation),
                                n.state = ke.State_IdleAndMove);
                    }
                    n.state != ke.State_UpUp && n.state != ke.State_UpEnd && s.rigid.isKinematic && (s.rigid.isKinematic = !1,
                        s.rigid.enabled = !0), n.IsAIPlayer || this.SetLevel(n, s), cs.unitPos = s.transform.localPosition;
                }
            }
        }
        SetAtk(e, t) {
            if (e.atkY == e.atkY_spring && (e.atkY = e.atkY_move), e.isAtk) {
                if (e.isAtk = !1, e.IsAIPlayer && !Ni.isLoad1v1 && Ci.SkinDebrisGameMax < 20) {
                    var i = Rt.CreatPrefabEntityUsePos(Ae.item_SkinDebris, new Laya.Vector3(e.skinPos.x, e.skinPos.y + 2.4, e.skinPos.z));
                    let o = t.GetComponent(St);
                    i.GetComponent(He).sp.addComponent(us);
                    let n = i.GetComponent(He).sp.getComponent(us), s = o.skinID, a = r.GetSkinIcon(s), l = Cn.DataModule().GetLocal().Hero.Get(o.skinID), h = r.GetItemIcon("RareBg" + l.Rare), d = new ln();
                    d.AddTEXTURE2D(a), d.AddTEXTURE2D(h), Ci.SkinDebrisGameMax++, Cn.ResModule().SynLoad(d, this, function () {
                        let e = Cn.ResModule().GetTex2d(a), t = Cn.ResModule().GetTex2d(h);
                        if (null != e) try {
                            i.GetComponent(He).sp.getChildByName("Cube").meshRenderer.material.albedoTexture = e;
                        } catch (e) { }
                        if (null != t) try {
                            i.GetComponent(He).sp.getChildByName("BGC").meshRenderer.material.albedoTexture = t;
                        } catch (e) { }
                    }), n.LoadData(s, o.skinLv, i.id);
                }
                e.IsAIPlayer || (e.HpNow--, e.HpNow >= 1 && (e.state = ke.State_Dead, Cn.UIModule().ShowUI(Io.UIName)),
                    Ps.NowGameWorld.GetSingleCompoent(xe).BigShake(.5, .2), Cn.AudioModule().PlayOnce(r.GetSound("striking")),
                    Ii.SetHp(e.HpNow, e.HpMax)), e.HpNow < 1 && (e.state = ke.State_Dead, Cn.UIModule().ShowUI(ro.UIName));
            }
        }
        skinVoid(e, t, i, o) {
            if (t.IsAIPlayer) return;
            if (t.HpNow <= 0) return;
            let n = new Laya.Vector3();
            n.x += e.transform.localPosition.x, n.y += e.transform.localPosition.y + 1.5, n.z += e.transform.localPosition.z;
            var s = new Laya.Ray(n, new Laya.Vector3(0, -1, 0)), a = new Laya.HitResult();
            if (Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.rayCast(s, a, 2, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER),
                a.succeeded && "item_SkinDebris" == a.collider.owner.name) {
                console.log("检测碎片"), Cn.AudioModule().PlayOnce(r.GetSound("UseItem")), t.state = ke.State_Skin;
                let i = a.collider.owner.getComponent(us), o = i.skinId, n = i.skinLv;
                var l = Ps.NowGameWorld.GetEntityByID(i.uid);
                null != l && (l.Destory(), Ci.SkinDebrisGameMax--), Ci.GetRewardList.push(C.SkinDebris + "_" + o + "_1"),
                    Ci.CreatHero(o, n, t, e.transform.localRotationEulerY, e.transform.position);
            }
        }
        GivePower(e, t) {
            let i = new Laya.Vector3(0, 0, 0);
            Laya.Vector3.scale(e.GivePower, 8, i), e.state = ke.State_UsePower, t.rigid.linearVelocity = new Laya.Vector3(-i.x, 10, -i.z),
                e.UsePower = !1;
        }
        upupVoid(e, t, i, o) {
            if (!a.useOnlyUp) return;
            let n = new Laya.Vector3(), s = new Laya.Vector3(0, 0, 0);
            s.x = e.transform.localPosition.x, s.y = e.transform.localPosition.y + 1.8, s.z = e.transform.localPosition.z,
                e.transform.getForward(n), n.x *= -1.3, n.z *= -1.3, n.x += e.transform.localPosition.x,
                n.y += e.transform.localPosition.y + 1.8, n.z += e.transform.localPosition.z;
            var r = new Laya.Ray(n, new Laya.Vector3(0, -1, 0)), l = new Laya.HitResult();
            Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.rayCast(r, l, .2, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER);
            let h = !1;
            if (l.succeeded) {
                t.intersectionPoint = l.point;
                let n = l.collider.owner;
                if (null != n && -1 == n.name.indexOf("Hero")) {
                    let n = 3.3, s = new Laya.Vector3(), a = new Laya.Vector3(0, 0, 0);
                    a.x = e.transform.localPosition.x, a.y = e.transform.localPosition.y + n, a.z = e.transform.localPosition.z,
                        e.transform.getForward(s), s.x *= -1.2, s.z *= -1.2, s.x += e.transform.localPosition.x,
                        s.y += e.transform.localPosition.y + n, s.z += e.transform.localPosition.z;
                    let r = new Laya.HitResult();
                    if (Ps.EcsGameMgr.nowGame.scene3D.physicsSimulation.raycastFromTo(a, s, r, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER, Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER),
                        r.succeeded || (h = !0), h) {
                        t.upupRoationY = e.transform.localRotationEulerY;
                        let n = l.normal;
                        var d = new Laya.Vector3();
                        Laya.Vector3.subtract(s, a, d), Laya.Vector3.normalize(d, d);
                        var m = new Laya.Vector3();
                        Laya.Vector3.scale(n, -2 * Laya.Vector3.dot(d, n), m), Laya.Vector3.add(d, m, m);
                        var c = Laya.Vector3.dot(d, m) / (Laya.Vector3.scalarLength(d) * Laya.Vector3.scalarLength(m)), u = (180 - 180 * Math.acos(c) / Math.PI) / 2, p = d, g = n, I = new Laya.Vector3();
                        Laya.Vector3.normalize(p, I);
                        var C = new Laya.Vector3();
                        Laya.Vector3.normalize(g, C);
                        var y = new Laya.Vector3();
                        Laya.Vector3.cross(I, C, y), y.y > 0 || y.y < 0 && (u = -u);
                        var _ = new Laya.Quaternion(), f = u * Math.PI / 180, S = new Laya.Vector3(0, 1, 0);
                        Laya.Quaternion.createFromAxisAngle(S, f, _), Math.abs(u), e.rigid.isKinematic = !0;
                        let r = (t.intersectionPoint.x - e.transform.position.x) / 2.5, h = (t.intersectionPoint.z - e.transform.position.z) / 2.5, L = new Laya.Vector3(e.transform.position.x + r, e.transform.position.y, e.transform.position.z + h);
                        e.transform.localRotationEulerY = o.GetComponent(Te).rotation.y, e.transform.position = L;
                        let v = !1;
                        var w = l.collider.owner.getComponent(Yn);
                        if (w) {
                            w.IsOnTime = 1;
                            let e = new Laya.Vector3(0, 0, 0);
                            e.x = w.ownTransform.position.x, e.y = w.ownTransform.position.y, e.z = w.ownTransform.position.z,
                                t.movePosSave = e, t.movePosNow = w.ownTransform.position, v = !0;
                        } else t.movePosNow = null;
                        v && (e.rigid.enabled = !1);
                        let A = new Laya.Vector3(0, 0, 0);
                        A.x = e.transform.position.x, A.y = e.transform.position.y, A.z = e.transform.position.z,
                            t.movePosMy = A, t.moveaddY = 0, t.state = ke.State_UpUp, t.upupTime = 0, i.SetAnimation(1, "Braced", .1, .8);
                    }
                }
            }
        }
        SetLevel(e, t) {
            let i = 1, o = !0, n = !0, s = !0, a = !1, l = !1, h = 1, d = t.transform.position.y;
            if (d < 300 ? (a = !0, h = 1) : (l = !0, h = 2), d <= 280 && (s = !1, i = 1), d >= 280 && (o = !1,
                i = 2), d >= 360 && (n = !1, i = 3), this.nowBgm != h && (this.nowBgm = h, a && (Cn.AudioModule().StopMusic(),
                    Cn.AudioModule().PlayMusic(r.GetBGM("Bgm1"))), l && (Cn.AudioModule().StopMusic(),
                        Cn.AudioModule().PlayMusic(r.GetBGM("Bgm2")))), this.nowIphoneLevel == i) return;
            if (this.nowIphoneLevel = i, !Ni.IsIos) return;
            yi.SetisOnActive();
            let m = Cn.ResModule().Get3DRes(r.GetSceneCdn("onlyUpScene4"));
            for (var c = 0; c < m.numChildren; c++) {
                var u = m.getChildAt(c);
                -1 != u.name.indexOf("LV0") ? u.active = o : -1 != u.name.indexOf("LV1") ? u.active = n : -1 != u.name.indexOf("LV2") && (u.active = s);
            }
        }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            if (t.componentId == ke.id) {
                e.GetComponent(Oe).rigid.collisionGroup = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1;
                var i = e.GetComponent(He);
                null == i.sp.getComponent(ms) && i.sp.addComponent(ms);
            }
        }
        OnRemoveComponent(e, t) { }
    }
    class gs extends yn {
        constructor() {
            super(...arguments), this.systemName = "SmothFollowSystem", this.vecCache = new Laya.Vector3(0, 0, 0),
                this.grounp = new fn([Pt.id]);
        }
        Init() { }
        Update() {
            for (var e = this.world.GetEntitysByMatcher(this.grounp), t = 0; t < e.length; t++) {
                var i = e[t], o = i.GetComponent(Pt), n = this.world.GetEntityByID(o.targetId).GetComponent(Te), s = i.GetComponent(Te);
                Laya.Vector3.lerp(s.pos, n.pos, .64, s.pos), s.rotation.y = n.rotation.y;
            }
        }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) { }
        OnRemoveComponent(e, t) { }
    }
    class Is extends yn {
        constructor() {
            super(...arguments), this.systemName = "JetpackSystem", this.grounp = new fn([be.id]);
        }
        Init() { }
        Update() {
            for (var e = this.grounp.GetEntitys(this.world), t = 0; t < e.length; t++) {
                var i = e[t], n = i.GetComponent(ke), s = i.GetComponent(be), a = this.world.GetEntityByID(s.effectId);
                a.GetComponent(Te), i.GetComponent(Te), a.GetComponent($e);
                Cn.InputModule().IsKeyDown(n.jumpKey) && (n.jumpTime <= 0 && n.state == ke.State_Free && (n.state = ke.State_Air),
                    s.isfloat = !1, s.fly = !0, n.state == ke.State_IdleAndMove && (s.ySpeed = 10, n.jumpTime = .5,
                        i.GetComponent(Oe).rigid.linearVelocity = new Laya.Vector3(0, 12, 0), n.state = ke.State_Air,
                        i.GetComponent($e).SetAnimation(1, "CloaFly", .2, 1), s.keepTime -= 1), Cn.AudioModule().PlayOnce(r.GetSound("Cola2"))),
                    s.floatKeepTime > 0 && (s.floatKeepTime -= o.LimitTimeDelta), s.floatKeepTime <= 0 && (0 == n.dir.x && 0 == n.dir.z || (s.isfloat = !1)),
                    Cn.InputModule().IsKeyUp(n.jumpKey) && (s.fly = !1), s.fly ? (s.keepTime -= o.LimitTimeDelta,
                        a.GetComponent(He).sp.getChildByName("Ct1").active = !1, a.GetComponent(He).sp.getChildByName("Pt1").active = !0) : (a.GetComponent(He).sp.getChildByName("Ct1").active = !0,
                            a.GetComponent(He).sp.getChildByName("Pt1").active = !1), n.state == ke.State_Air && (s.fly ? s.ySpeed >= 0 ? (s.ySpeed += 5 * o.LimitTimeDelta,
                                s.ySpeed > 10 && (s.ySpeed = 10)) : s.ySpeed += 20 * o.LimitTimeDelta : s.ySpeed -= 10 * o.LimitTimeDelta),
                    s.isfloat && (s.ySpeed = 1), n.state == ke.State_IdleAndMove && (s.ySpeed = 0, n.moveSpeed = n.DefmoveSpeed),
                    n.ySpeed = s.ySpeed, s.keepTime < 1 && (s.flashTime -= o.LimitTimeDelta, s.flashTime <= 0 && (s.flashTime = .1,
                        a.GetComponent(He).render = !a.GetComponent(He).render)), s.keepTime <= 0 && i.RemoveComponent(be),
                    n.state == ke.State_Dead && i.RemoveComponent(be);
            }
        }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            if (t.componentId == be.id) {
                var i = t, o = e.GetComponent(ke);
                let d = e.GetComponent(Oe);
                var n = Rt.CreatPrefabEntityUsePos(Ae.Cola2, e.GetComponent(Te).pos, e.GetComponent(Te).rotation);
                e.GetComponent(He).sp.addChild(n.GetComponent(He).sp), n.GetComponent(Te).SetPos2(0, 1, 0),
                    n.GetComponent(Te).SetRotation2(0, 0, 0), i.effectId = n.id, e.GetComponent(Oe).rigid.linearVelocity = new Laya.Vector3(0, 0, 0),
                    o.UseJetpack = !0, o.isAtk = !1, o.runClip = "Run", o.idleClip = "Idle", o.fallClip = "CloaFly",
                    o.jumpClip = "CloaFly", o.IsPlayerJump = !1, o.dir.x = 0, o.dir.z = 0, i.floatKeepTime = 1,
                    o.jumpTrigger = 0, o.ctrlYSpeed = !0, o.state == ke.State_Air && e.GetComponent($e).SetAnimation(1, "CloaFly", .1, 1);
                var s = this.world.GetEntityByID(o.nowLevelId);
                if (null != s) {
                    var a = s.GetComponent(It);
                    e.GetComponent(Te).pos.y < a.deadYPos && (o.state = ke.State_Air, e.GetComponent(Oe).transform.localPositionY = a.deadYPos + 3);
                }
                if (o.state == ke.State_Air && (i.isfloat = !0), o.UseCannon = !1, Ci.IsRecordIng && !o.IsAIPlayer && (Ci.isRecord = !0),
                    Ci.IsRecordIng && !o.IsAIPlayer && Ci.isRecord) {
                    Ci.RecordTime = .05;
                    let e = new Laya.Vector3(0, 0, 0);
                    e.x = d.transform.localPosition.x, e.y = d.transform.localPosition.y, e.z = d.transform.localPosition.z;
                    let t = new fi(e, 9, "AddJek");
                    Ci.AIRecordPointList.push(t);
                }
                let m = this.world.GetEntitys([De.id]);
                for (var r = 0; r < m.length; r++) {
                    var l = m[r], h = l.GetComponent(De);
                    null != h && h.targetId == e.id && 1 == h.step && (l.Destory(), o.state == ke.State_Free && (o.state = ke.State_Air));
                }
            }
        }
        OnRemoveComponent(e, t) {
            if (t.componentId == be.id) {
                var i = t, o = e.GetComponent(ke), n = this.world.GetEntityByID(i.effectId);
                if (null != n && n.Destory(), o.fallClip = "Fall", o.UseJetpack = !1, Ii.UpdateJumpBth(o.HeroHaveJumpKeyNumber, o.HeroAllJumpKeyNumber, "State4", o.propList, o.IsKeepAirPlay),
                    o.runClip = "Run", o.idleClip = "Idle", o.fallClip = "Fall", o.jumpClip = "Jump",
                    o.jumpTrigger = 0, o.ctrlYSpeed = !1, o.IsPlayerJump = !1, o.moveSpeed = o.DefmoveSpeed,
                    Ci.IsHaveOtherSkill = !1, Ci.IsRecordIng && !o.IsAIPlayer && Ci.isRecord) {
                    Ci.RecordTime = .2;
                    let e = new Laya.Vector3(0, 999, 0), t = new fi(e, 9, "RemJek");
                    Ci.AIRecordPointList.push(t);
                }
            }
        }
    }
    class Cs extends yn {
        constructor() {
            super(...arguments), this.systemName = "CannonSystem", this.grounp = new fn([De.id]),
                this.vec2 = new Laya.Vector2(0, 0);
        }
        Init() { }
        Update() {
            for (var e = this.grounp.GetEntitys(this.world), t = 0; t < e.length; t++) {
                var i = e[t], n = i.GetComponent(De), s = this.world.GetEntityByID(n.targetId);
                if (!s) return;
                s.GetComponent(Te);
                var a = s.GetComponent(Oe), l = i.GetComponent(Te), h = s.GetComponent(ke);
                if (0 == n.step && (l.rotation.y = h.viewYangle, i.GetComponent(He).sp.transform.localRotationEulerY = h.viewYangle,
                    n.cannonNode.transform.localRotationEulerX = h.viewXangle + 45, a.transform.localPositionX = n.firePoint.transform.position.x,
                    a.transform.localPositionY = n.firePoint.transform.position.y, a.transform.localPositionZ = n.firePoint.transform.position.z,
                    a.transform.localRotationEulerX = n.firePoint.transform.rotationEuler.x + 90, a.transform.localRotationEulerY = n.firePoint.transform.rotationEuler.y,
                    a.transform.localRotationEulerZ = n.firePoint.transform.rotationEuler.z, n.angleX = a.transform.localRotationEulerX,
                    Laya.Quaternion.createFromYawPitchRoll(-n.firePoint.transform.rotationEuler.y * Yt.DegToPi, 0, 0, a.rigid.colliderShape.localRotation),
                    this.FreshPoinr(i), Cn.InputModule().IsKeyDown(h.jumpKey))) {
                    a.rigid.isKinematic = !1, a.transform.localRotationEulerX = 0, a.transform.localRotationEulerY = h.viewYangle,
                        a.transform.localRotationEulerZ = 0, Laya.Quaternion.createFromYawPitchRoll(-h.viewYangle * Yt.DegToPi, 0, 0, a.rigid.colliderShape.localRotation),
                        s.GetComponent(ke).state = ke.State_Free;
                    var d = new Laya.Vector3(0, 0, 0);
                    n.firePoint.transform.getForward(d), Laya.Vector3.scale(d, 200, d), d.x = -d.x,
                        d.y = -d.y, d.z = -d.z, a.rigid.linearVelocity = d, h.UseCannon = !1, Ci.IsRecordIng && !h.IsAIPlayer && (Ci.isRecord = !0),
                        h.CannonPower = d, h.jumpTime = .5, n.time = 2 * d.y / 30 + 2, s.GetComponent($e).SetAnimation(1, "Fall"),
                        n.step = 1, Cn.AudioModule().PlayOnce(r.GetSound("Cannon"));
                    for (t = 0; t < n.pointList.length; t++) n.pointList[t].Destory();
                    Ps.NowGameWorld.GetSingleCompoent(xe).angleOffset.y = 0, h.isAtk = !1;
                }
                1 == n.step && (n.time -= o.TimeDelta, n.time <= 0 && (s.GetComponent(ke).state = ke.State_Air,
                    i.Destory()), s.GetComponent(ke).state == ke.State_Dead && i.Destory());
            }
        }
        FreshPoinr(e) {
            var t = e.GetComponent(De), i = e.GetComponent(Te);
            if (0 == t.pointList.length) for (var o = 0; o < 15; o++) {
                var n = Rt.CreatPrefabEntityUsePos(Ae.Cube, i.pos);
                e.GetComponent(He).sp.addChild(n.GetComponent(He).sp), t.pointList.push(n);
            }
            var s = new Laya.Vector3(0, 0, 0);
            t.firePoint.transform.getForward(s), Laya.Vector3.scale(s, 200, s), s.x = -s.x,
                s.y = -s.y, s.z = -s.z;
            var a = (2 * s.y / 30 + 1) / t.pointList.length;
            for (o = 0; o < t.pointList.length; o++) {
                var r = o * a, l = t.firePoint.transform.position.x + s.x * r, h = t.firePoint.transform.position.z + s.z * r, d = t.firePoint.transform.position.y + s.y * r + -15 * r * r;
                r += a;
                var m = t.firePoint.transform.position.x + s.x * r, c = t.firePoint.transform.position.z + s.z * r, u = t.firePoint.transform.position.y + s.y * r + -15 * r * r, p = new Laya.Vector3(m - l, u - d, c - h), g = Laya.Vector3.scalarLength(p);
                Laya.Vector3.normalize(p, p), this.vec2.x = p.x, this.vec2.y = p.z;
                var I = Laya.Vector2.scalarLength(this.vec2);
                t.pointList[o].GetComponent(He).sp.transform.localRotationEulerX = -Math.atan2(p.y, I) * Yt.PiToDeg,
                    t.pointList[o].GetComponent(He).sp.transform.localScaleZ = g, t.pointList[o].GetComponent(He).sp.transform.position = new Laya.Vector3(l, d, h);
            }
        }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            if (t.componentId == De.id) {
                var i = t, o = this.world.GetEntityByID(i.targetId), n = o.GetComponent(ke), s = this.world.GetEntityByID(n.nowLevelId);
                if (n.isAtk = !1, n.isSkinPos = !0, null != s) {
                    var a = s.GetComponent(It);
                    o.GetComponent(Te).pos.y < a.deadYPos && (n.state = ke.State_Air, o.GetComponent(Oe).transform.localPositionY = a.deadYPos + 3);
                }
                i.cannonNode = e.GetComponent(He).sp.getChildByName("Cannon").getChildByName("Root"),
                    i.firePoint = i.cannonNode.getChildByName("Cannon").getChildByName("FirePoint"),
                    o.GetComponent(Oe).rigid.isKinematic = !0, o.GetComponent(ke).state = ke.State_Ice,
                    o.GetComponent($e).SetAnimation(1, "Cannon"), Ps.NowGameWorld.GetSingleCompoent(xe).angleOffset.y = 20;
            }
        }
        OnRemoveComponent(e, t) {
            if (t.componentId == De.id) {
                var i = t, o = this.world.GetEntityByID(i.targetId);
                if (!o) return;
                if (0 == i.step) {
                    var n = o.GetComponent(Oe), s = o.GetComponent(ke);
                    Ii.UpdateJumpBth(s.HeroHaveJumpKeyNumber, s.HeroAllJumpKeyNumber, "State4", s.propList, s.IsKeepAirPlay),
                        n.rigid.isKinematic = !1, n.transform.localRotationEulerX = 0, n.transform.localRotationEulerY = s.viewYangle,
                        n.transform.localRotationEulerZ = 0, Laya.Quaternion.createFromYawPitchRoll(-s.viewYangle * Yt.DegToPi, 0, 0, n.rigid.colliderShape.localRotation),
                        o.GetComponent(ke).state = ke.State_IdleAndMove;
                }
                for (var a = 0; a < i.pointList.length; a++) i.pointList[a].Destory();
                Ci.IsHaveOtherSkill = !1, Ps.NowGameWorld.GetSingleCompoent(xe).angleOffset.y = 0;
            }
        }
    }
    class ys extends yn {
        constructor() {
            super(...arguments), this.systemName = "FlyingRoadSystem", this.grounp = new fn([lt.id]);
        }
        Init() { }
        Update() { }
        FixedUpdate() {
            for (var e = this.grounp.GetEntitys(this.world), t = 0; t < e.length; t++) {
                var i = e[t], o = i.GetComponent(ke);
                i.GetComponent(lt);
                o.state == ke.State_Air && i.RemoveComponent(lt);
            }
        }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            if (t.componentId == lt.id) {
                e.GetComponent(Te);
                let n = t;
                var i = e.GetComponent(ke), o = Rt.CreatPrefabEntityUsePos(Ae.JumpEffect, e.GetComponent(Te).pos, e.GetComponent(Te).rotation);
                i.dir.x = 0, i.dir.z = 0, n.effectId = o.id;
                let s = Ps.NowGameWorld.GetSingleCompoent(xe);
                s.angleX = 30, s.angleY = 0, e.GetComponent(He).sp.addChild(o.GetComponent(He).sp),
                    o.GetComponent(Te).SetPos2(0, 0, 0), o.GetComponent(Te).SetRotation2(0, 0, 0), i.flyroadStage = 0;
            }
        }
        OnRemoveComponent(e, t) {
            if (t.componentId == lt.id) {
                var i = t;
                e.GetComponent(ke);
                let n = Ps.NowGameWorld.GetSingleCompoent(xe);
                n.angleX = 18, n.angleY = 0;
                var o = this.world.GetEntityByID(i.effectId);
                console.log("移除特效", o), null != o && o.Destory();
            }
        }
    }
    class _s extends yn {
        constructor() {
            super(...arguments), this.systemName = "MultiplayerSystem", this.grounp = new fn([_t.id]),
                this.playerList = [], this.time = 0, this.vec = new Laya.Vector3(0, 0, 0);
        }
        Init() {
            Cn.MultiplayerNetModule().JointRoom();
        }
        Update() {
            var e = Cn.MultiplayerNetModule().playerEntities;
            for (const o in e) if (Object.prototype.hasOwnProperty.call(e, o)) {
                const a = e[o];
                if (null == this.playerList[o]) {
                    this.playerList[o] = !0;
                    var t = Rt.CreatPrefabEntity(Ae.Hero3);
                    t.GetComponent(Oe).transform.position = new Laya.Vector3(0, 0, 0);
                    var i = t.GetComponent(Oe);
                    i.transform.localRotationEulerX = 0, i.transform.localRotationEulerY = 0, i.transform.localRotationEulerZ = 0,
                        Laya.Quaternion.createFromYawPitchRoll(0, 0, 0, i.rigid.colliderShape.localRotation);
                    var n = new St();
                    if (t.AddComponentAdv(St, n), t.AddComponent(_t), t.GetComponent(_t).id = o, Cn.MultiplayerNetModule().sessionId == o) t.AddComponent(Re),
                        t.GetComponent(ke).useInput = !0, this.world.GetSingleCompoent(xe).followTargetId = t.id,
                        t.GetComponent(_t).isLocal = !0, t.GetComponent(_t).belongID = o; else if (a.isAI) {
                            var s = new qe();
                            t.AddComponentAdv(qe, s), t.GetComponent(ke).useInput = !1;
                        } else t.GetComponent(_t).belongID = o, t.GetComponent(ke).banLogic = !0, t.GetComponent(Oe).rigid.isKinematic = !0;
                }
            }
            this.time += o.TimeDelta;
            for (var a = this.grounp.GetEntitys(this.world), r = 0; r < a.length; r++) {
                var l = a[r], h = l.GetComponent(_t), d = l.GetComponent(Te);
                l.GetComponent(ke);
                let e = Cn.MultiplayerNetModule().playerEntities[h.id];
                if (null != e && e.isAI && h.belongID != e.BelongUser && (h.belongID = e.BelongUser,
                    h.belongID == Cn.MultiplayerNetModule().sessionId ? (l.GetComponent(qe).UseAI = !0,
                        l.GetComponent(ke).banLogic = !1, l.GetComponent(Oe).rigid.isKinematic = !1, l.GetComponent(qe).AINowPoint[0] = 0,
                        l.GetComponent(qe).AINowPoint[1] = 0, l.GetComponent(qe).AINowPoint[2] = 0, h.isLocal = !0) : (l.GetComponent(qe).UseAI = !1,
                            l.GetComponent(ke).banLogic = !0, l.GetComponent(Oe).rigid.isKinematic = !0, h.isLocal = !1),
                    l.GetComponent(Oe).transform.position = new Laya.Vector3(d.pos.x, d.pos.y, d.pos.z),
                    l.GetComponent(Oe).transform.localRotationEulerY = d.rotation.y, Laya.Quaternion.createFromYawPitchRoll(-d.rotation.y * Yt.DegToPi, 0, 0, l.GetComponent(Oe).rigid.colliderShape.localRotation)),
                    h.isLocal) {
                    if (this.time > .15 && Laya.Vector3.distance(h.oldPos, d.pos) > .01) {
                        var m = 0;
                        "Run" == (p = l.GetComponent($e).nowClipName) && (m = 1), "Fall" == p && (m = 2),
                            "Jump" == p && (m = 3), "UpUp2" == p && (m = 4), Cn.MultiplayerNetModule().SendPos(h.id, d.pos.x, d.pos.y, d.pos.z, d.rotation.y, m),
                            h.oldPos.x = d.pos.x, h.oldPos.y = d.pos.y, h.oldPos.z = d.pos.z;
                    }
                } else if (null == e) l.Destory(); else {
                    this.vec.x = e.x, this.vec.y = e.y, this.vec.z = e.z;
                    var c = 8;
                    h.needReach && (this.vec.x = h.needpos.x, this.vec.y = h.needpos.y, this.vec.z = h.needpos.z,
                        c = 10), Laya.Vector3.lerp(d.pos, this.vec, o.TimeDelta * c, this.vec), h.needReach && Laya.Vector3.distance(this.vec, h.needpos) < .2 && (this.vec.x = h.needpos.x,
                            this.vec.y = h.needpos.y, this.vec.z = h.needpos.z, h.needReach = !1), l.GetComponent(Oe).transform.localPositionX = this.vec.x,
                        l.GetComponent(Oe).transform.localPositionY = this.vec.y, l.GetComponent(Oe).transform.localPositionZ = this.vec.z;
                    var u = Yt.LerpAngle(d.rotation.y, e.angle, 5 * o.TimeDelta);
                    l.GetComponent(Oe).transform.localRotationEulerY = u;
                    m = e.state;
                    if (h.oldState != m && (3 == m && Rt.CreatPrefabEntityUsePos(Ae.JumpEffect2, l.GetComponent(Te).pos),
                        2 == h.oldState && (0 != m && 1 != m || (h.needReach = !0, h.needpos.x = e.x, h.needpos.y = e.y,
                            h.needpos.z = e.z))), !h.needReach) {
                        var p = "Idle";
                        0 == m && ("Fall" == l.GetComponent($e).nowClipName && Rt.CreatPrefabEntityUsePos(Ae.LandEffect, l.GetComponent(Te).pos),
                            "UpUp2" == l.GetComponent($e).nowClipName ? l.GetComponent($e).SetAnimation(1, p, .5) : l.GetComponent($e).SetAnimation(1, p, .1)),
                            1 == m && (p = "Run", "Fall" == l.GetComponent($e).nowClipName && Rt.CreatPrefabEntityUsePos(Ae.LandEffect, l.GetComponent(Te).pos),
                                "UpUp2" == l.GetComponent($e).nowClipName ? l.GetComponent($e).SetAnimation(1, p, .5, 1.5) : l.GetComponent($e).SetAnimation(1, p, .1, 1.5)),
                            2 == m && (p = "Fall", l.GetComponent($e).SetAnimation(1, p, .3)), 3 == m && (p = "Jump",
                                l.GetComponent($e).SetAnimation(1, p, 0)), 4 == m && (p = "UpUp2", l.GetComponent($e).SetAnimation(1, p, 0));
                    }
                    h.oldState = m;
                }
            }
            this.time > .15 && (this.time = 0);
        }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) { }
        OnRemoveComponent(e, t) { }
    }
    class fs extends yn {
        constructor() {
            super(...arguments), this.systemName = "AISystem", this.grounp = new fn([qe.id]),
                this.aiWayList = [], this.aiWayListlength = 0, this.def = new Laya.Vector3(0, 0, 0),
                this.def2 = new Laya.Vector3(1e3, 1e3, 1e3), this.ShowTime = 1;
        }
        Init() {
            this.GetAiWayDataLength();
        }
        Update() {
            this.SceneAIScript();
        }
        SceneAIScript() {
            let e = this.grounp.GetEntitys(this.world);
            for (let t = 0; t < e.length; t++) {
                let i = e[t], n = i.GetComponent(ke), s = i.GetComponent(Te), a = i.GetComponent(qe), r = i.GetComponent(Oe);
                i.GetComponent($e);
                if (a.UseAI && Ci.isGo) {
                    if (Ci.IsLoading && !a.FinishLoad) {
                        a.AiReadPointTime = Ci.RecordTime, a.Start = !1, a.AIWaitTimeForStargame = -1, a.AiReadPointNumber = Ci.AiReadPointNum[a.LoadNum];
                        let e = Ci.AiSaveRandomWay[a.LoadNum];
                        a.Waydata = yi.getPlayerWayForAI(10, e), a.FinishLoad = !0;
                    }
                    if (a.Start && (a.IsCopyWay && "" != a.CopyWay ? a.Waydata = yi.CopyaiWay(a.CopyWay) : a.Waydata = this.GetOtherPlayerWay(a),
                        a.AiReadPointNumber = 0, a.Start = !1), 2 == a.AIWaitTimeForStargame && (a.AIWaitTimeForStargame *= Math.random()),
                        a.AIWaitTimeForStargame > 0) a.AIWaitTimeForStargame -= o.TimeDelta; else if (a.AiReadPointNumber >= a.Waydata.length - 1) a.AiReadPointNumber,
                            a.Waydata.length, a.UseAI = !1; else {
                        if (a.TimeForTen -= o.TimeDelta, a.TimeForTen < 0 && s.pos.y > Ci.gameMAXHight + 300) {
                            let e = xo.GetF1_F2RandomValue(50, 100);
                            for (let t = 0; t < a.Waydata.length; t++) if (Math.abs(Ci.gameMAXHight - a.Waydata[t].pos.y) < e && 0 == a.Waydata[t].type) {
                                a.AiReadPointNumber = t, this.MoveTruePoint(r, a, s, a.Waydata[a.AiReadPointNumber].pos),
                                    a.TimeForTen = 10;
                                break;
                            }
                        }
                        if (a.IsCanRevive && Laya.Vector3.distance(s.pos, this.def) < 10 && (a.IsCanRevive = !1,
                            a.AiReadPointNumber = 0, a.Start = !1, a.AiReadPointTime = Ci.RecordTime), a.AiReadPointTime >= 0 && (a.AiReadPointTime -= o.TimeDelta),
                            a.AiReadPointNumber >= a.Waydata.length && (a.UseAI = !1), null != s.pos) {
                            let e = a.Waydata[a.AiReadPointNumber];
                            if (e) {
                                if (9 == e.type) {
                                    "" != e.OtherInfo && (e.OtherInfo.includes("AddJek") && (n.state = ke.State_Air,
                                        this.AddProp(i, a, a.JeckName)), e.OtherInfo.includes("RemJek") && this.RemoveProp(a.jeckID)),
                                        a.AiReadPointNumber += 1;
                                    continue;
                                }
                                if (6 == e.type) {
                                    if (null != a.Waydata[a.AiReadPointNumber + 3]) {
                                        if (n.state = ke.State_Dead, a.waitDieTime > 0) {
                                            a.waitDieTime -= o.TimeDelta;
                                            continue;
                                        }
                                        a.AiReadPointNumber += 3, this.MoveTruePoint(r, a, s, a.Waydata[a.AiReadPointNumber].pos),
                                            a.waitDieTime = 5, n.state = ke.State_IdleAndMove;
                                    } else n.state = ke.State_Dead, a.UseAI = !1;
                                    continue;
                                }
                                if (a.AIFindWayTime -= o.TimeDelta, a.AIFindWayTime < 0) {
                                    let t = 1.5;
                                    Math.abs(e.pos.y - s.pos.y) > 20 && (t = 10), Laya.Vector3.distance(s.pos, a.LastPos) < t && (0 != n.dir.x || 0 != n.dir.z) && null != a.Waydata[a.AiReadPointNumber].pos ? this.MoveTruePoint(r, a, s, e.pos) : (a.LastPos.x = s.pos.x,
                                        a.LastPos.y = s.pos.y, a.LastPos.z = s.pos.z);
                                    let i = new Laya.Vector3(0, 0, 0), o = new Laya.Vector3(0, 0, 0);
                                    i.x = s.pos.x, i.z = s.pos.z, o.x = a.LastPos.x, o.z = a.LastPos.z, Laya.Vector3.distance(i, o) < 5 && Math.abs(e.pos.y - s.pos.y) > 30 && 3 != e.type ? this.MoveTruePoint(r, a, s, e.pos) : (a.LastPos.x = s.pos.x,
                                        a.LastPos.y = s.pos.y, a.LastPos.z = s.pos.z), a.AIFindWayTime = 10;
                                }
                                if (0 == e.type || 1 == e.type || 2 == e.type) {
                                    let t = e.pos, i = new Laya.Vector3(0, 0, 0), l = new Laya.Vector3(0, 0, 0);
                                    if (i.x = s.pos.x, i.z = s.pos.z, l.x = e.pos.x, l.z = e.pos.z, Laya.Vector3.distance(i, l) < .2 && Math.abs(e.pos.y - s.pos.y) > 2 && Math.abs(e.pos.y - s.pos.y) < 5 && this.MoveTruePoint(r, a, s, e.pos),
                                        a.AIStopTime -= o.TimeDelta, a.AIStopTime < 0) {
                                        let e = 1.5;
                                        Math.abs(t.y - s.pos.y) > 20 && (e = 10), Laya.Vector3.distance(s.pos, a.LastPos) < e && (0 != n.dir.x || 0 != n.dir.z) && null != a.Waydata[a.AiReadPointNumber].pos ? this.MoveTruePoint(r, a, s, t) : (a.LastPos.x = s.pos.x,
                                            a.LastPos.y = s.pos.y, a.LastPos.z = s.pos.z), r.transform.localPosition.y > 50 && (a.IsCanRevive = !0),
                                            a.AIStopTime = 5;
                                    }
                                    if (s.pos.y < 20 ? a.pointrange = 2 : a.pointrange = .5, 1 == e.type && (a.pointrange = 1),
                                        Laya.Vector3.distance(s.pos, t) < 5 && (0 != n.dir.x || 0 != n.dir.z) && s.pos.y < 100 && (a.AIGoNextPointUsseTime -= o.TimeDelta),
                                        a.AIGoNextPointUsseTime < 0) {
                                        a.AiReadPointNumber += 1, a.AIGoNextPointUsseTime = 3;
                                        continue;
                                    }
                                    if (1 == e.type && (a.pointrange = 1), Laya.Vector3.distance(s.pos, t) < a.pointrange && (1 == e.type && (n.jumpTrigger = .02,
                                        n.IsPlayerJump = !0), 2 != e.type || a.IsWaiting || (a.IsWaiting = !0, a.AiReadPointTime = .3,
                                            a.AIStopTime = 5), a.IsWaiting && (n.dir.x = 0, n.dir.y = 0, n.dir.z = 0), a.AiReadPointTime <= 0)) {
                                        a.AiReadPointNumber += 1, a.IsWaiting = !1;
                                        continue;
                                    }
                                    if (!(Laya.Vector3.distance(s.pos, t) < a.pointrange)) {
                                        let e = new Laya.Vector3(0, 0, 0);
                                        e.x = t.x, e.y = s.pos.y, e.z = t.z;
                                        const i = new Laya.Vector3();
                                        Laya.Vector3.subtract(e, s.pos, i), Laya.Vector3.normalize(i, i);
                                        const o = 100;
                                        let a;
                                        const r = new Laya.Vector3(n.dir.x, n.dir.y, n.dir.z), l = i.clone();
                                        function updateTransition() {
                                            const e = Laya.timer.currTimer - a;
                                            if (e >= o) n.dir.x = l.x, n.dir.y = l.y, n.dir.z = l.z; else {
                                                const t = e / o;
                                                Laya.Vector3.lerp(r, l, t, n.dir), Laya.timer.frameOnce(1, null, updateTransition);
                                            }
                                        }
                                        a = Laya.timer.currTimer, updateTransition();
                                    }
                                }
                                if (3 == e.type) {
                                    let t = e.pos;
                                    null == a.NearMovePointStar && (this.GetNearAIMovePoint(s.pos, a), a.AIStopTime = 50);
                                    let i = a.NearMovePointStar.transform.position, l = a.NearMovePointEnd.transform.position;
                                    if (a.AIStopTime -= o.TimeDelta, a.AIStopTime < 0 && (Laya.Vector3.distance(s.pos, a.LastPos) < 5 && null != a.Waydata[a.AiReadPointNumber].pos ? this.MoveTruePoint(r, a, s, t) : (a.LastPos.x = s.pos.x,
                                        a.LastPos.y = s.pos.y, a.LastPos.z = s.pos.z), a.AIStopTime = 5), Laya.Vector3.distance(s.pos, t) < a.pointrange && 0 == a.AIIsJumpforNearMovePointStar && (Laya.Vector3.distance(s.pos, i) < 7 ? (n.jumpTrigger = .02,
                                            n.IsPlayerJump = !0, a.AIIsJumpforNearMovePointStar = 1, a.AIStopTime = 20) : (n.dir.x = 0,
                                                n.dir.y = 0, n.dir.z = 0)), 1 == a.AIIsJumpforNearMovePointStar) if (Laya.Vector3.distance(i, s.pos) > 1) {
                                                    let e = new Laya.Vector3();
                                                    Laya.Vector3.subtract(i, s.pos, e), Laya.Vector3.normalize(e, e), n.dir.x = e.x,
                                                        n.dir.y = 0, n.dir.z = e.z;
                                                } else n.dir.x = 0, n.dir.y = 0, n.dir.z = 0, a.AIIsJumpforNearMovePointStar = 2;
                                    if (2 == a.AIIsJumpforNearMovePointStar) if (Laya.Vector3.distance(l, s.pos) > 1) {
                                        let e = new Laya.Vector3();
                                        Laya.Vector3.subtract(l, s.pos, e), Laya.Vector3.normalize(e, e), n.dir.x = e.x,
                                            n.dir.y = 0, n.dir.z = e.z;
                                    } else n.dir.x = 0, n.dir.y = 0, n.dir.z = 0, a.AIIsJumpforNearMovePointStar = 3;
                                    if (3 == a.AIIsJumpforNearMovePointStar && a.AiReadPointNumber + 1 <= a.Waydata.length) {
                                        let e = a.Waydata[a.AiReadPointNumber + 1], t = new Laya.Vector3(0, 0, 0);
                                        if (a.MovePlankLastpos == t && (a.MovePlankLastpos.x = s.pos.x, a.MovePlankLastpos.y = s.pos.y,
                                            a.MovePlankLastpos.z = s.pos.z), Laya.Vector3.distance(s.pos, e.pos) > Laya.Vector3.distance(a.MovePlankLastpos, e.pos)) {
                                            n.jumpTrigger = .02, n.IsPlayerJump = !0, a.AIIsJumpforNearMovePointStar = 0, a.MovePlankLastpos = new Laya.Vector3(0, 0, 0),
                                                a.NearMovePointStar = null, a.AiReadPointNumber += 1;
                                            continue;
                                        }
                                        a.MovePlankLastpos.x = s.pos.x, a.MovePlankLastpos.y = s.pos.y, a.MovePlankLastpos.z = s.pos.z;
                                    }
                                }
                                if (4 == e.type) {
                                    a.pointrange = .5;
                                    let t = e.pos;
                                    if (a.AIStopTime -= o.TimeDelta, a.AIStopTime < 0) {
                                        if (Laya.Vector3.distance(s.pos, a.LastPos) < 5 && null != t) {
                                            this.MoveTruePoint(r, a, s, t), a.AiReadPointNumber += 1;
                                            continue;
                                        }
                                        a.LastPos.x = s.pos.x, a.LastPos.y = s.pos.y, a.LastPos.z = s.pos.z, a.AIStopTime = 10;
                                    }
                                    if (Laya.Vector3.distance(s.pos, t) < a.pointrange) {
                                        if (a.AiReadPointNumber += 1, a.AiReadPointNumber >= a.Waydata.length - 1) return a.AiReadPointNumber,
                                            a.Waydata.length, void (a.UseAI = !1);
                                        0 == a.Waydata[a.AiReadPointNumber].type && this.MoveTruePoint(r, a, s, a.Waydata[a.AiReadPointNumber].pos, 0);
                                        continue;
                                    }
                                    {
                                        const e = new Laya.Vector3();
                                        Laya.Vector3.subtract(t, s.pos, e), Laya.Vector3.normalize(e, e);
                                        const o = 100;
                                        let a;
                                        const l = new Laya.Vector3(n.dir.x, n.dir.y, n.dir.z), h = e.clone();
                                        function updateTransition() {
                                            const e = Laya.timer.currTimer - a;
                                            if (e >= o) n.dir.x = h.x, n.dir.z = h.z; else {
                                                const t = e / o;
                                                Laya.Vector3.lerp(l, h, t, n.dir), Laya.timer.frameOnce(1, null, updateTransition);
                                            }
                                        }
                                        a = Laya.timer.currTimer, updateTransition(), i.GetComponent($e).SetAnimation(1, "CloaFly", .2, 1),
                                            r.rigid.linearVelocity = new Laya.Vector3(0, e.y * n.moveSpeed, 0);
                                    }
                                }
                                if (5 == e.type) {
                                    if (0 == a.AIForCannonNum) {
                                        n.dir.x = 0, n.dir.y = 0, n.dir.z = 0, r.rigid.linearVelocity = new Laya.Vector3(0, 0, 0),
                                            this.MoveTruePoint(r, a, s, a.Waydata[a.AiReadPointNumber].pos, 0);
                                        let e = new Laya.Vector3(0, 0, 0), t = 0;
                                        if (a.Waydata[a.AiReadPointNumber + 1].pos) {
                                            let i = new Laya.Vector3();
                                            Laya.Vector3.subtract(a.Waydata[a.AiReadPointNumber + 1].pos, s.pos, i);
                                            let o = new Laya.Vector2(0, 0);
                                            o.x = i.x, o.y = i.z, t = Yt.VecToAngle(o), e.y = t;
                                        }
                                        let i = Rt.CreatPrefabEntityUsePos(Ae.Cannon, r.transform.localPosition, e);
                                        i.AddComponent(Ee), i.GetComponent(Ee).keepTime = 3, a.CreateCannonTime = 1, a.AIForCannonNum += 1;
                                    }
                                    if (a.CreateCannonTime > 0) return a.CreateCannonTime -= o.TimeDelta, n.dir.x = 0,
                                        n.dir.y = 0, n.dir.z = 0, void (r.rigid.linearVelocity = new Laya.Vector3(0, 0, 0));
                                    if (1 == a.AIForCannonNum) {
                                        let e = new Laya.Vector3(0, 0, 0);
                                        if ("" != a.Waydata[a.AiReadPointNumber].OtherInfo) {
                                            let t = a.Waydata[a.AiReadPointNumber].OtherInfo.split("|");
                                            e.x = parseFloat(t[0]), e.y = parseFloat(t[1]), e.z = parseFloat(t[2]);
                                        }
                                        r.rigid.isKinematic = !1, n.state = ke.State_Free, n.jumpTime = .5, r.rigid.linearVelocity = e,
                                            a.AIForCannonNum += 1;
                                    }
                                    if (n.state == ke.State_IdleAndMove || Laya.Vector3.distance(s.pos, a.Waydata[a.AiReadPointNumber + 1].pos) < 8) {
                                        a.AIForCannonNum = 0, a.AiReadPointNumber += 1, this.MoveTruePoint(r, a, s, a.Waydata[a.AiReadPointNumber].pos, 0);
                                        continue;
                                    }
                                }
                            }
                        }
                    }
                } else n.dir.x = 0, n.dir.y = 0, n.dir.z = 0;
            }
        }
        MoveTruePoint(e, t, i, o, n, s) {
            void 0 === o && (o = new Laya.Vector3(0, 0, 0)), void 0 === s && (s = i.rotation.y),
                void 0 === n && (n = 1);
            const a = new Laya.Vector3();
            Laya.Vector3.subtract(o, i.pos, a), Laya.Vector3.normalize(a, a);
            let r = new Laya.Vector2();
            if (r.x = -a.x, r.y = a.z, e.transform.localRotationEulerX = 0, e.transform.localRotationEulerY = i.rotation.y,
                e.transform.localRotationEulerZ = 0, Laya.Quaternion.createFromYawPitchRoll(-s * Yt.DegToPi, 0, 0, e.rigid.colliderShape.localRotation),
                t.AiReadPointNumber += n, t.AiReadPointNumber >= t.Waydata.length - 1) return t.AiReadPointNumber,
                    t.Waydata.length, void (t.UseAI = !1);
            let l = new Laya.Vector3(0, 0, 0);
            l = t.Waydata[t.AiReadPointNumber].pos.clone(), e.transform.localPosition = new Laya.Vector3(l.x, l.y, l.z),
                t.LastPos.x = i.pos.x, t.LastPos.y = i.pos.y, t.LastPos.z = i.pos.z, this.RemoveProp(t.jeckID);
        }
        AddProp(e, t, i) {
            var o = Rt.CreatPrefabEntityUsePos(Ae.Cola2, e.GetComponent(Te).pos, e.GetComponent(Te).rotation);
            e.GetComponent(He).sp.addChild(o.GetComponent(He).sp), o.GetComponent(Te).SetPos2(0, 1, 0),
                o.GetComponent(Te).SetRotation2(0, 0, 0), t.jeckID = o.id;
        }
        RemoveProp(e) {
            var t = this.world.GetEntityByID(e);
            null != t && t.Destory();
        }
        GetOtherPlayerWay(e) {
            return this.aiWayList[0] ? e.RandomAllWayNumber = this.aiWayList[0] : e.RandomAllWayNumber = xo.GetF1_F2RandomValue(0, this.aiWayListlength - 1),
                this.aiWayList.shift(), yi.getPlayerWayForAI(10, e.RandomAllWayNumber);
        }
        GetNextPoint(e) {
            if (e[2] < this.sceneData[e[0]].lines[e[1]].lines.length) {
                return this.sceneData[e[0]].lines[e[1]].lines[e[2]];
            }
        }
        GetNearAIMovePoint(e, t) {
            var i;
            let o = null, n = null, s = 1 / 0;
            t.NearMovePointStar = null;
            for (let t = 0; t < Ci.AIMovePointStar.length; t++) {
                const i = Ci.AIMovePointStar[t];
                Laya.Vector3.distance(e, i.transform.position) < s && (s = Laya.Vector3.distance(e, i.transform.position),
                    o = i);
            }
            let a = (null === (i = o.name.match(/\d+/)) || void 0 === i ? void 0 : i[0]) || null;
            for (let e = 0; e < Ci.AIMovePointEnd.length; e++) {
                const t = Ci.AIMovePointEnd[e];
                t.name.includes(a) && (n = t);
            }
            t.NearMovePointStar = o, t.NearMovePointEnd = n;
        }
        GetNearAIPoint(e, t) {
            const i = t => Laya.Vector3.distance(e, t);
            let o, n, s, a = this.def2, r = i(a);
            for (let e = 0; e < this.sceneData.length; e++) {
                const t = this.sceneData[e].lines;
                for (let l = 0; l < t.length; l++) {
                    const h = t[l].lines[0].points[0].position, d = i(h);
                    d < r && (a = h, r = d, o = e, n = l, s = 0);
                }
            }
            t.AINowPoint[0] = o, t.AINowPoint[1] = n, t.AINowPoint[2] = s;
        }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        GetThisSceneAllMovePoint() {
            if (null != Ci.AIMovePointStar) for (let e = 0; e < Ci.AIMovePointStar.length; e++) Ci.AIMovePointStar[e].destroy();
            Ci.AIMovePointStar = [];
            const e = Laya.stage;
            for (let t = 0; t < e.numChildren; t++) {
                const i = e.getChildAt(t), o = this.GetAllChildren(i);
                for (let e = 0; e < o.length; e++) {
                    const t = o[e];
                    t.name.includes("MovePointStar") && Ci.AIMovePointStar.push(t), t.name.includes("MovePointEnd") && Ci.AIMovePointEnd.push(t);
                }
            }
        }
        GetAiWayDataLength() {
            let e = Cn.DataModule().GetLocal().AIWay.GetDatas(), t = 0, i = [];
            this.aiWayList = [];
            for (let o = 0; o < e.length; o++) "" != e[o].InfoForLevel1 && (t = o, i.push(o));
            if (t > 0) {
                for (let e = i.length - 1; e > 0; e--) {
                    const t = Math.floor(Math.random() * (e + 1));
                    [i[e], i[t]] = [i[t], i[e]];
                }
                this.aiWayList = i, this.aiWayListlength = this.aiWayList.length;
            }
        }
        GetThisSceneAll() {
            const e = Laya.stage, t = [];
            for (let i = 0; i < e.numChildren; i++) {
                const o = e.getChildAt(i), n = this.GetAllChildren(o);
                for (let e = 0; e < n.length; e++) {
                    const i = n[e];
                    if (i.name.includes("AILevel")) {
                        const e = new Ss();
                        e.name = i.name;
                        for (let t = 0; t < i.numChildren; t++) {
                            const o = i.getChildAt(t);
                            if (o.name.includes("Way")) {
                                const t = new ws();
                                t.name = o.name;
                                for (let e = 0; e < o.numChildren; e++) {
                                    const i = o.getChildAt(e);
                                    if (i.name.includes("AIPoint")) {
                                        const e = new Ls();
                                        e.name = i.name, e.points.push(i.transform), t.lines.push(e);
                                    }
                                }
                                e.lines.push(t);
                            }
                        }
                        t.push(e);
                    }
                }
            }
            return t;
        }
        GetAllChildren(e) {
            let t = [];
            for (let i = 0; i < e.numChildren; i++) {
                let o = e.getChildAt(i);
                if (t.push(o), o.numChildren > 0) {
                    let e = this.GetAllChildren(o);
                    t = t.concat(e);
                }
            }
            return t;
        }
        SortWayPoint(e) {
            for (let t = 0; t < e.length; t++) for (let i = 0; i < e.length; i++) {
                e[i].name.replace(/[^0-9]/g, "") == t && (void 0).push(e[i]);
            }
        }
        OnAddComponent(e, t) {
            if (t.componentId == qe.id) {
                let t = e.GetComponent(ke);
                t.IsAIPlayer = !0, t.useInput = !1;
            }
        }
        OnRemoveComponent(e, t) {
            if (t.componentId == qe.id) {
                let t = e.GetComponent(ke);
                t.IsAIPlayer = !1, t.useInput = !0;
            }
        }
    }
    class Ss {
        constructor() {
            this.name = "", this.lines = [];
        }
    }
    class ws {
        constructor() {
            this.name = "", this.lines = [];
        }
    }
    class Ls {
        constructor() {
            this.name = "", this.points = [];
        }
    }
    class vs extends yn {
        constructor() {
            super(...arguments), this.systemName = "BedSystem", this.grounp = new fn([et.id]);
        }
        Init() { }
        Update() {
            for (var e = this.grounp.GetEntitys(this.world), t = 0; t < e.length; t++) {
                var i = e[t];
                i.GetComponent(De), i.GetComponent(He).sp, i.GetComponent(Te);
            }
        }
        FixedUpdate() { }
        LateUpdate() { }
        Destroy() { }
        OnAddComponent(e, t) {
            if (t.componentId == et.id) {
                var i = t;
                let o = e.GetComponent(He).sp;
                this.addTs(o, i);
            }
        }
        addTs(e, t) {
            let i = e._children;
            for (var o = 0; o < i.length; o++) {
                var n = i[o];
                n.addComponent(Xn), n.getComponent(Xn).LoadData(t.speed);
            }
        }
        OnReBedComponent(e, t) {
            t.componentId, De.id;
        }
    }
    class As extends pn {
        constructor() {
            super(...arguments), this.gameName = "OnlyUp", this.aniPath = "3DRes/EcsPrefabRes/spineboy-pro.json",
                this.index = -1;
        }
        LoadProgress(e) {
            To.ShowLoading(.5 + .5 * e);
        }
        GetScenePath() {
            return r.GetSceneCdn("onlyUpScene4");
        }
        NecessaryRes() {
            let e = new ln();
            return e.AddJson(Pe.PrefabJson), e;
        }
        InitNecessaryResPool() {
            this.isLoadFailed || (this.gameElementCreator.LoadPrefabJsonData(Cn.ResModule().GetJson(Pe.PrefabJson)),
                i.Warn("必要资源"));
        }
        OtherRes() {
            let e = new ln();
            return Rt.LoadAllPrefabRes(e), e;
        }
        InitOtherResPool() {
            this.isLoadFailed || (Rt.CreatAll3DPrefabPool(), i.Warn("其他资源"));
        }
        LoadFailed() {
            super.LoadFailed();
        }
        InitEcsSystem() {
            this.systemMgr.AddSystem(new hs()), this.systemMgr.AddSystem(new Rn()), this.systemMgr.AddSystem(new bn()),
                this.systemMgr.AddSystem(new Dn()), this.systemMgr.AddSystem(new vs()), this.systemMgr.AddSystem(new ds()),
                this.systemMgr.AddSystem(new Sn()), this.systemMgr.AddSystem(new ys()), this.systemMgr.AddSystem(new Cs()),
                this.systemMgr.AddSystem(new Is()), this.systemMgr.AddSystem(new Gn()), this.systemMgr.AddSystem(new An()),
                a.AIPlayerNum > 0 && this.systemMgr.AddSystem(new fs()), this.systemMgr.AddSystem(new Qn()),
                this.systemMgr.AddSystem(new ps()), this.systemMgr.AddSystem(new Tn()), this.systemMgr.AddSystem(new gs()),
                a.useOnlyUpNet && this.systemMgr.AddSystem(new _s());
            let e = new _n();
            e.elementCreator = this.gameElementCreator, this.systemMgr.AddSystem(e), this.systemMgr.AddSystem(new wn()),
                this.systemMgr.AddSystem(new Pn()), this.systemMgr.AddSystem(new cs());
        }
        Awake() {
            i.Warn("场景加载");
        }
        CreateAIPlayer() {
            Ci.GameStar = !0;
            for (let o = 0; o < a.AIPlayerNum; o++) if (a.addOnePlayer) {
                var e = Rt.CreatPrefabEntity(Ae.Hero3);
                e.GetComponent(Oe).transform.position = new Laya.Vector3(Ci.getRandomNumber(-5, 5, !1), 0, Ci.getRandomNumber(-5, -2, !1));
                var t = new St(), i = new qe();
                e.AddComponentAdv(qe, i), e.AddComponentAdv(St, t), e.GetComponent(ke).useInput = !1,
                    e.GetComponent(ke).playIndex = 1;
            }
        }
        OnAllLoadOver() {
            this.TriggerStartGame();
        }
        Start() {
            To.HideLoading(), Rt.CreatPrefabEntity(Ae.OnlyUpRule);
            this.scene3D.getChildByName("Directional Light");
        }
        CoverMode() {
            i.Warn("封面");
        }
        BattleMode() {
            i.Warn("战斗");
        }
        Dispose() { }
        ClearRes() { }
    }
    class Us {
        static StartGame() {
            if (a.useEditorLevel) return void this.StartMainGameWithBigin();
            let e = Laya.LocalStorage.getItem("Authorization");
            if (Mi.IsZc() && null == e && Cn.UIModule().ShowUI(Oi.UIName), Ni.isNewPlayer && "" == Ni.saveId) this.StartMainGameWithBigin();
            else if (Ni.isSaveLoad) "" != Ni.saveId ? this.StartMainGameWithBigin() : this.StartCoverGame(); else if (Ni.isLoad1v1) {
                let e = this;
                jt.Down1v1Data(function (t) {
                    console.log("成功1v1", t), Ai.Instance.AiData1v1 = t.data, e.StartMainGameWithBigin();
                }, function (t) {
                    console.log("失败1v1", t), To.ShowTip("数据读取失败了"), Ai.Instance.AiData1v1 = Cn.DataModule().GetLocal().AIWay.Get("way1").InfoForLevel1,
                        e.StartMainGameWithBigin();
                }, !0);
            } else this.StartCoverGame();
            // Cn.UIModule().ShowUI(qt.UIName);
        }
        static FindTwoCanAddCard(e) {
            for (let t = 0; t < e.length; t++) if (t + 1 < e.length) for (let i = t + 1; i < e.length; i++) if (e[t].list.length < 8 && e[i].list.length < 8 && !e[t].IsHaveMatch(e[i])) return new Laya.Vector2(t, i);
            return null;
        }
        static StartMainGameWithBigin() {
            if ("" != Ni.saveId) {
                let e = JSON.parse(Ni.saveId);
                yi.LoadGamePos(e), Ci.SaveCd = Cn.DataModule().GetLocal().gameRule.Get("InGame_SaveCD").F1;
            } else Ci.SaveCd = 0, Ci.nowSeedTime = o.SystemTime;
            Ci.over = !1, Ci.saveIndex = 0, Ci.ReviveCount = 0, Ci.nowDianTi = null, Ci.isGo = !1,
                Ci.isEnd = !1, Ci.nowLevel = 1, Ci.itemCannonCount = 1, Ci.itemJetPackCount = 1,
                Ci.pauseKeepTime = 0, Ci.A_roadTime = 0, Ci.LevelList = [], Ci.isShowInGameDeadItemUI = !1,
                Ci.CoinNumber = 1, Ci.SkinDebrisNumber = 0, Ci.SkinDebrisGameMax = 0, Ci.gameHight = 0,
                Ci.gameMAXHight = 0, Ci.GetBoxNum = 0, Ci.HeightRecord = Cn.DataModule().GetUser().GetData().HeightRecord,
                Ci.AIMovePointStar = [], Ci.AIMovePointEnd = [], a.AutoRecord && (Ci.isRecord = !0,
                    Ci.IsRecordIng = !0, i.Warn("================录制开启================"), Ci.AIRecordPointList = []),
                Us.StartOnlyUpGame();
            let e = Cn.DataModule().GetUser().GetSaveKey("userDayGoTime");
            e ? Cn.DataModule().GetUser().AddSaveKey("userDayGoTime", "", e.count + 1) : Cn.DataModule().GetUser().AddSaveKey("userDayGoTime", "", 1);
        }
        static StartMainGame() {
            Ps.EcsGameMgr.DestoryGame(), Ps.EcsGameMgr.StartGame(gn);
        }
        static StartCoverGame() {
            Ps.EcsGameMgr.DestoryGame(), Ps.EcsGameMgr.StartGame(xn);
        }
        static StartOnlyUpGame() {
            Ci.itemCannonCount = 99, Ci.itemJetPackCount = 99, Ci.GetRewardList = [], Ps.EcsGameMgr.DestoryGame(),
                Ps.EcsGameMgr.StartGame(As);
        }
        static ResetGame() {
            "Main" != Ps.EcsGameMgr.nowGame.gameName && Cn.UIModule().HideAllUI();
        }
    }
    class Ps extends Laya.Script {
        constructor() {
            super(...arguments), this.ecsGameManager = new n(), this.netFrame = !1, this.oldTime = 0;
        }
        onAwake() {
            Ps.instance = this, this.ecsGameManager.root = this.owner, this.StartCore();
        }
        StartCore() {
            Us.StartGame();
        }
        EcsGameManager() {
            return this.ecsGameManager;
        }
        static Instance() {
            return Ps.instance;
        }
        static get EcsGameMgr() {
            return Ps.Instance().ecsGameManager;
        }
        static get NowGameWorld() {
            return Ps.Instance().ecsGameManager.nowGame.world;
        }
        onUpdate() {
            this.netFrame || this.ecsGameManager.FixedUpdate(), this.ecsGameManager.Update();
        }
        NetUpdate() {
            this.netFrame && this.ecsGameManager.nowGame.FixedUpdate();
        }
        onLateUpdate() {
            this.ecsGameManager.LateUpdate();
        }
        static Random() {
            return Math.random();
        }
        static SetRandomSeed(e) { }
    }
    class Gs {
        constructor() { }
        static init() {
            (0, Laya.ClassUtils.regClass)("script/GameScript/Game/GameCore/GameCore.ts", Ps);
        }
    }
    Gs.width = 1280, Gs.height = 720, Gs.scaleMode = "showall", Gs.screenMode = "none",
        Gs.alignV = "middle", Gs.alignH = "center", Gs.startScene = "Scene/Main.scene", Gs.sceneRoot = "",
        Gs.debug = !1, Gs.stat = !1, Gs.physicsDebug = !1, Gs.exportSceneToJson = !0, Gs.init();
    class Ts extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_GetRes3");
        }
        onConstruct() {
            this.m_n79 = this.getChildAt(0), this.m_n81 = this.getChildAt(1), this.m_n82 = this.getChildAt(2);
        }
    }
    Ts.URL = "ui://lcl1ulig12lz13y475";
    class xs extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "SetUI_btn3");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n9 = this.getChildAt(0), this.m_n12 = this.getChildAt(1);
        }
    }
    xs.URL = "ui://lcl1uligb9tn3y3nt";
    class Ds extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "SetUI_btn4");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n9 = this.getChildAt(0), this.m_n12 = this.getChildAt(1);
        }
    }
    Ds.URL = "ui://lcl1uligb9tn3y3nu";
    class bs extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "RedPoint");
        }
        onConstruct() {
            this.m_n0 = this.getChildAt(0), this.m_t0 = this.getTransitionAt(0);
        }
    }
    bs.URL = "ui://lcl1uligb9x43y474";
    class Rs extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_GetRes2");
        }
        onConstruct() {
            this.m_n79 = this.getChildAt(0), this.m_n81 = this.getChildAt(1), this.m_n82 = this.getChildAt(2);
        }
    }
    Rs.URL = "ui://lcl1uligdcr13y3sw";
    class Ns extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_GetResClose");
        }
        onConstruct() {
            this.m_n79 = this.getChildAt(0);
        }
    }
    Ns.URL = "ui://lcl1uligdcr13y3sx";
    class Ms extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "JoyInput");
        }
        onConstruct() {
            this.m_JoyBg = this.getChildAt(0), this.m_Joy = this.getChildAt(1);
        }
    }
    Ms.URL = "ui://lcl1uligdutz3y3i3";
    class ks extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_ingame_tip1");
        }
        onConstruct() {
            this.m_c_type = this.getControllerAt(0), this.m_n235 = this.getChildAt(0), this.m_load_icon = this.getChildAt(1),
                this.m_n229 = this.getChildAt(2), this.m_t0 = this.getTransitionAt(0);
        }
    }
    ks.URL = "ui://lcl1uligeyu03y3vf";
    class Os extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_spendCoin");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_n4 = this.getChildAt(1),
                this.m_text_CoinNumber = this.getChildAt(2);
        }
    }
    Os.URL = "ui://lcl1uligf4af3y3td";
    class Es extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_spendDebris");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_n4 = this.getChildAt(1),
                this.m_text_DebrisNumber = this.getChildAt(2);
        }
    }
    Es.URL = "ui://lcl1uligf4af3y3tg";
    class Bs extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "authUI_btn2");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n4 = this.getChildAt(0);
        }
    }
    Bs.URL = "ui://lcl1uligfn8h13y47j";
    class Vs extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "authUI_btn1");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n4 = this.getChildAt(0);
        }
    }
    Vs.URL = "ui://lcl1uligfn8h13y47k";
    class Hs extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_qq1");
        }
        onConstruct() {
            this.m_n78 = this.getChildAt(0), this.m_tick = this.getChildAt(1);
        }
    }
    Hs.URL = "ui://lcl1uligfn8h13y47l";
    class Fs extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "AuthUI_comzc_qq");
        }
        onConstruct() {
            this.m_n9 = this.getChildAt(0), this.m_n12 = this.getChildAt(1);
        }
    }
    Fs.URL = "ui://lcl1uligfn8h13y47n";
    class Ws extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "AuthUI_comfuwu");
        }
        onConstruct() {
            this.m_n9 = this.getChildAt(0), this.m_n10 = this.getChildAt(1), this.m_n11 = this.getChildAt(2),
                this.m_n14 = this.getChildAt(3), this.m_n15 = this.getChildAt(4), this.m_n12 = this.getChildAt(5),
                this.m_n16 = this.getChildAt(6);
        }
    }
    Ws.URL = "ui://lcl1uligfn8h13y47o";
    class zs extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn4");
        }
        onConstruct() {
            this.m_n75 = this.getChildAt(0), this.m_title = this.getChildAt(1);
        }
    }
    zs.URL = "ui://lcl1uligfn8h13y47p";
    class js extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "ShaMsgUI");
        }
        onConstruct() {
            this.m_isIphoneX = this.getControllerAt(0), this.m_n172 = this.getChildAt(0), this.m_n184 = this.getChildAt(1),
                this.m_n185 = this.getChildAt(2), this.m_n186 = this.getChildAt(3), this.m_btn_go = this.getChildAt(4),
                this.m_btn_msg = this.getChildAt(5), this.m_text_room = this.getChildAt(6), this.m_text_area = this.getChildAt(7),
                this.m_btn_zan = this.getChildAt(8), this.m_text_user = this.getChildAt(9), this.m_btn1 = this.getChildAt(10),
                this.m_btn2 = this.getChildAt(11), this.m_btn3 = this.getChildAt(12), this.m_btn4 = this.getChildAt(13),
                this.m_btn5 = this.getChildAt(14), this.m_btn6 = this.getChildAt(15), this.m_n183 = this.getChildAt(16);
        }
    }
    js.URL = "ui://lcl1uligfob53y3ru";
    class Ks extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "ImageBtn33");
        }
        onConstruct() {
            this.m_n77 = this.getChildAt(0), this.m_n78 = this.getChildAt(1);
        }
    }
    Ks.URL = "ui://lcl1uligfob53y3rv";
    class Js extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn1");
        }
        onConstruct() {
            this.m_n75 = this.getChildAt(0), this.m_title = this.getChildAt(1);
        }
    }
    Js.URL = "ui://lcl1uligfob53y3rw";
    class Ys extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn3");
        }
        onConstruct() {
            this.m_n75 = this.getChildAt(0), this.m_n77 = this.getChildAt(1);
        }
    }
    Ys.URL = "ui://lcl1uligfob53y3rx";
    class Xs extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn2");
        }
        onConstruct() {
            this.m_n79 = this.getChildAt(0), this.m_title = this.getChildAt(1);
        }
    }
    Xs.URL = "ui://lcl1uligfob53y3ry";
    class qs extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "PropUI_com1");
        }
        onConstruct() {
            this.m_c_use = this.getControllerAt(0), this.m_c_ing = this.getControllerAt(1),
                this.m_n11 = this.getChildAt(0), this.m_sizeplay = this.getTransitionAt(0);
        }
    }
    qs.URL = "ui://lcl1uliggh7u3y3rc";
    class Zs extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Prop_btn1");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_c_use = this.getControllerAt(1),
                this.m_c_ing = this.getControllerAt(2), this.m_n29 = this.getChildAt(0), this.m_n18 = this.getChildAt(1),
                this.m_n19 = this.getChildAt(2), this.m_load_icon = this.getChildAt(3), this.m_n30 = this.getChildAt(4),
                this.m_text_name = this.getChildAt(5), this.m_n22 = this.getChildAt(6), this.m_n26 = this.getChildAt(7);
        }
    }
    Zs.URL = "ui://lcl1uliggh7u3y3rd";
    class Qs extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "ShareHightUI");
        }
        onConstruct() {
            this.m_n1 = this.getChildAt(0), this.m_n2 = this.getChildAt(1), this.m_n3 = this.getChildAt(2),
                this.m_n4 = this.getChildAt(3), this.m_btn_close = this.getChildAt(4), this.m_btn_share = this.getChildAt(5);
        }
    }
    Qs.URL = "ui://lcl1uligh1l613y477";
    class $s extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "btn_HightShare");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n10 = this.getChildAt(0), this.m_n11 = this.getChildAt(1),
                this.m_n14 = this.getChildAt(2), this.m_n15 = this.getChildAt(3), this.m_n16 = this.getChildAt(4);
        }
    }
    $s.URL = "ui://lcl1uligh1l613y478";
    class ea extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "SkinListele");
        }
        onConstruct() {
            this.m_n8 = this.getChildAt(0);
        }
    }
    ea.URL = "ui://lcl1uligh1qg3y3t2";
    class ta extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "trySkin_btn");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n8 = this.getChildAt(0), this.m_type = this.getChildAt(1),
                this.m_n16 = this.getChildAt(2), this.m_n17 = this.getChildAt(3);
        }
    }
    ta.URL = "ui://lcl1ulighbur3y3v3";
    class ia extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "over_btn1");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n8 = this.getChildAt(0), this.m_n12 = this.getChildAt(1);
        }
    }
    ia.URL = "ui://lcl1ulighum43y3nq";
    class oa extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "over_btn2");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n8 = this.getChildAt(0), this.m_n12 = this.getChildAt(1);
        }
    }
    oa.URL = "ui://lcl1ulighum43y3nr";
    class na extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "btn_share");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n10 = this.getChildAt(0), this.m_n11 = this.getChildAt(1),
                this.m_n13 = this.getChildAt(2);
        }
    }
    na.URL = "ui://lcl1ulighum43y3ns";
    class sa extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "CountDown");
        }
        onConstruct() {
            this.m_n226 = this.getChildAt(0), this.m_num3 = this.getChildAt(1), this.m_num2 = this.getChildAt(2),
                this.m_num1 = this.getChildAt(3), this.m_ready = this.getChildAt(4), this.m_start = this.getChildAt(5),
                this.m_n233 = this.getChildAt(6), this.m_n234 = this.getChildAt(7), this.m_text_ready = this.getChildAt(8),
                this.m_CountDown3 = this.getTransitionAt(0), this.m_CountDown2 = this.getTransitionAt(1),
                this.m_CountDown1 = this.getTransitionAt(2), this.m_Start = this.getTransitionAt(3);
        }
    }
    sa.URL = "ui://lcl1uligia2j3y3o7";
    class aa extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "revive_btn");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_c_type = this.getControllerAt(1),
                this.m_n8 = this.getChildAt(0), this.m_n12 = this.getChildAt(1), this.m_text_reviveCount = this.getChildAt(2),
                this.m_n17 = this.getChildAt(3), this.m_n18 = this.getChildAt(4), this.m_n19 = this.getChildAt(5);
        }
    }
    aa.URL = "ui://lcl1uligia2j3y3oc";
    class ra extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Pause_btn");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n11 = this.getChildAt(0), this.m_n12 = this.getChildAt(1);
        }
    }
    ra.URL = "ui://lcl1uligia2j3y3on";
    class la extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "cover_btn8");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_n12 = this.getChildAt(1),
                this.m_n10 = this.getChildAt(2), this.m_n14 = this.getChildAt(3);
        }
    }
    la.URL = "ui://lcl1uligipya3y3wz";
    class ha extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "cover_btn9");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_n9 = this.getChildAt(1),
                this.m_n11 = this.getChildAt(2), this.m_n12 = this.getChildAt(3);
        }
    }
    ha.URL = "ui://lcl1uligipya3y3x0";
    class da extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "cover_btn10");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n11 = this.getChildAt(0), this.m_n5 = this.getChildAt(1),
                this.m_n14 = this.getChildAt(2), this.m_n12 = this.getChildAt(3);
        }
    }
    da.URL = "ui://lcl1uligipya3y3x1";
    class ma extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "IngameUI_hpCom");
        }
        onConstruct() {
            this.m_n270 = this.getChildAt(0), this.m_hpBg = this.getChildAt(1);
        }
    }
    ma.URL = "ui://lcl1uligkiet3y3v2";
    class ca extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_ShareVideo");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_text_CoinNumber = this.getChildAt(1),
                this.m_n9 = this.getChildAt(2);
        }
    }
    ca.URL = "ui://lcl1uligkqg03y3s0";
    class ua extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_ShareForSkin");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_n4 = this.getChildAt(1),
                this.m_n6 = this.getChildAt(2);
        }
    }
    ua.URL = "ui://lcl1uligkqg03y3s1";
    class pa extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Rescom");
        }
        onConstruct() {
            this.m_c_ing = this.getControllerAt(0), this.m_c_ShowType = this.getControllerAt(1),
                this.m_n18 = this.getChildAt(0), this.m_n33 = this.getChildAt(1), this.m_load_icon = this.getChildAt(2),
                this.m_text_name = this.getChildAt(3), this.m_text_number = this.getChildAt(4),
                this.m_n37 = this.getChildAt(5);
        }
    }
    pa.URL = "ui://lcl1uligkqg03y3s3";
    class ga extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_IShave");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_c1 = this.getControllerAt(1), this.m_n5 = this.getChildAt(0),
                this.m_n7 = this.getChildAt(1);
        }
    }
    ga.URL = "ui://lcl1uliglj7t3y3zf";
    class Ia extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_Open");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_n8 = this.getChildAt(1);
        }
    }
    Ia.URL = "ui://lcl1uliglwok3y3wm";
    class Ca extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_No2");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_n8 = this.getChildAt(1);
        }
    }
    Ca.URL = "ui://lcl1uliglwok3y3wn";
    class ya extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_yesViedo");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_n7 = this.getChildAt(1),
                this.m_n9 = this.getChildAt(2);
        }
    }
    ya.URL = "ui://lcl1uliglwok3y3wo";
    class _a extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "GetRes_com");
        }
        onConstruct() {
            this.m_n0 = this.getChildAt(0), this.m_t0 = this.getTransitionAt(0);
        }
    }
    _a.URL = "ui://lcl1ulign8xd3y3s5";
    class fa extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_GetRes1");
        }
        onConstruct() {
            this.m_n79 = this.getChildAt(0), this.m_n81 = this.getChildAt(1);
        }
    }
    fa.URL = "ui://lcl1ulign8xd3y3s6";
    class Sa extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "TimeNormal");
        }
        onConstruct() {
            this.m_BtnState = this.getControllerAt(0), this.m_n228 = this.getChildAt(0), this.m_n229 = this.getChildAt(1),
                this.m_n216 = this.getChildAt(2), this.m_n230 = this.getChildAt(3), this.m_n227 = this.getChildAt(4),
                this.m_t0 = this.getTransitionAt(0);
        }
    }
    Sa.URL = "ui://lcl1uligno9i3y3uv";
    class wa extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "TimeUp");
        }
        onConstruct() {
            this.m_BtnState = this.getControllerAt(0), this.m_n228 = this.getChildAt(0), this.m_n229 = this.getChildAt(1),
                this.m_n216 = this.getChildAt(2), this.m_n230 = this.getChildAt(3), this.m_n227 = this.getChildAt(4),
                this.m_t0 = this.getTransitionAt(0);
        }
    }
    wa.URL = "ui://lcl1uligno9i3y3uw";
    class La extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Fireworks");
        }
        onConstruct() {
            this.m_Point1 = this.getChildAt(0), this.m_Point2 = this.getChildAt(1), this.m_Point3 = this.getChildAt(2);
        }
    }
    La.URL = "ui://lcl1uligogie3y3x6";
    class va extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_null");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0);
        }
    }
    va.URL = "ui://lcl1uligogie3y3xf";
    class Aa extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "TimeDown");
        }
        onConstruct() {
            this.m_BtnState = this.getControllerAt(0), this.m_n228 = this.getChildAt(0), this.m_n229 = this.getChildAt(1),
                this.m_n216 = this.getChildAt(2), this.m_n230 = this.getChildAt(3), this.m_n227 = this.getChildAt(4),
                this.m_t0 = this.getTransitionAt(0);
        }
    }
    Aa.URL = "ui://lcl1uligosef3y3tr";
    class Ua extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "cover_btn6");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n6 = this.getChildAt(0), this.m_n5 = this.getChildAt(1),
                this.m_n10 = this.getChildAt(2), this.m_n11 = this.getChildAt(3);
        }
    }
    Ua.URL = "ui://lcl1uligozvx3y3tp";
    class Pa extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_save");
        }
        onConstruct() {
            this.m_JumpState = this.getControllerAt(0), this.m_n228 = this.getChildAt(0), this.m_n229 = this.getChildAt(1),
                this.m_t0 = this.getTransitionAt(0);
        }
    }
    Pa.URL = "ui://lcl1uligozvx3y3tx";
    class Ga extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "cover_btn7");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n14 = this.getChildAt(0), this.m_n10 = this.getChildAt(1),
                this.m_n11 = this.getChildAt(2), this.m_n12 = this.getChildAt(3), this.m_n15 = this.getChildAt(4),
                this.m_n16 = this.getChildAt(5);
        }
    }
    Ga.URL = "ui://lcl1uligp8l73y3vp";
    class Ta extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "over_btn5");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n8 = this.getChildAt(0), this.m_n12 = this.getChildAt(1);
        }
    }
    Ta.URL = "ui://lcl1uligpr0g3y3zp";
    class xa extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Skin_SkinShow");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_c_SkinState = this.getControllerAt(1),
                this.m_c_ing = this.getControllerAt(2), this.m_c_isD = this.getControllerAt(3),
                this.m_c1 = this.getControllerAt(4), this.m_load_rare = this.getChildAt(0), this.m_load_icon = this.getChildAt(1),
                this.m_n7 = this.getChildAt(2), this.m_isuse = this.getChildAt(3), this.m_no = this.getChildAt(4),
                this.m_n5 = this.getChildAt(5), this.m_n12 = this.getChildAt(6), this.m_n16 = this.getChildAt(7),
                this.m_text_count = this.getChildAt(8), this.m_n18 = this.getChildAt(9);
        }
    }
    xa.URL = "ui://lcl1uligpy0n3y3l6";
    class Da extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "SetUI_btn2");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n9 = this.getChildAt(0), this.m_n10 = this.getChildAt(1);
        }
    }
    Da.URL = "ui://lcl1uligpy0n3y3l9";
    class ba extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "SetUI_btn1");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_c_type = this.getControllerAt(1),
                this.m_c1 = this.getControllerAt(2), this.m_n8 = this.getChildAt(0), this.m_n9 = this.getChildAt(1),
                this.m_n10 = this.getChildAt(2), this.m_n12 = this.getChildAt(3);
        }
    }
    ba.URL = "ui://lcl1uligpy0n3y3la";
    class Ra extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "authUI_GM");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0);
        }
    }
    Ra.URL = "ui://lcl1uligpy0n3y3lb";
    class Na extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "GMUI_btn");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n0 = this.getChildAt(0), this.m_n1 = this.getChildAt(1),
                this.m_n2 = this.getChildAt(2), this.m_title = this.getChildAt(3);
        }
    }
    Na.URL = "ui://lcl1uligpy0n3y3lc";
    class Ma extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_yes");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_n6 = this.getChildAt(1);
        }
    }
    Ma.URL = "ui://lcl1uligpy0n3y3ld";
    class ka extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_close");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n4 = this.getChildAt(0);
        }
    }
    ka.URL = "ui://lcl1uligpy0n3y3le";
    class Oa extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "NewUI");
        }
        onConstruct() {
            this.m_n1 = this.getChildAt(0), this.m_n2 = this.getChildAt(1), this.m_n3 = this.getChildAt(2),
                this.m_n4 = this.getChildAt(3), this.m_btn_close = this.getChildAt(4);
        }
    }
    Oa.URL = "ui://lcl1uligpy0n3y3li";
    class Ea extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "cover_btn1");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n8 = this.getChildAt(0), this.m_n6 = this.getChildAt(1),
                this.m_n10 = this.getChildAt(2), this.m_n11 = this.getChildAt(3);
        }
    }
    Ea.URL = "ui://lcl1uligpy0n3y3ln";
    class Ba extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "cover_btn3");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n6 = this.getChildAt(0), this.m_n12 = this.getChildAt(1),
                this.m_n10 = this.getChildAt(2), this.m_n11 = this.getChildAt(3), this.m_n13 = this.getChildAt(4);
        }
    }
    Ba.URL = "ui://lcl1uligpy0n3y3lp";
    class Va extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "RankWorld_Com1");
        }
        onConstruct() {
            this.m_c_rank = this.getControllerAt(0), this.m_n48 = this.getChildAt(0), this.m_n49 = this.getChildAt(1),
                this.m_e0 = this.getChildAt(2), this.m_text_PlayerName = this.getChildAt(3), this.m_n52 = this.getChildAt(4),
                this.m_n53 = this.getChildAt(5), this.m_n54 = this.getChildAt(6), this.m_text_UseTime = this.getChildAt(7),
                this.m_text_rank = this.getChildAt(8), this.m_text_PlayerHeightValue = this.getChildAt(9),
                this.m_Head_icon = this.getChildAt(10);
        }
    }
    Va.URL = "ui://lcl1uligq1983y3lr";
    class Ha extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_yes2");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_text_time = this.getChildAt(1),
                this.m_n7 = this.getChildAt(2);
        }
    }
    Ha.URL = "ui://lcl1uligr1zf3y3zi";
    class Fa extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Btn_Open2");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n5 = this.getChildAt(0), this.m_n8 = this.getChildAt(1),
                this.m_n9 = this.getChildAt(2), this.m_n10 = this.getChildAt(3);
        }
    }
    Fa.URL = "ui://lcl1uligr1zf3y3zj";
    class Wa extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "TouchArea");
        }
        onConstruct() { }
    }
    Wa.URL = "ui://lcl1uligrax23y3kt";
    class za extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "JumpBtn");
        }
        onConstruct() {
            this.m_JumpState = this.getControllerAt(0), this.m_n225 = this.getChildAt(0), this.m_n215 = this.getChildAt(1),
                this.m_n216 = this.getChildAt(2), this.m_n217 = this.getChildAt(3), this.m_n218 = this.getChildAt(4),
                this.m_n219 = this.getChildAt(5), this.m_n220 = this.getChildAt(6), this.m_t0 = this.getTransitionAt(0);
        }
    }
    za.URL = "ui://lcl1uligrax23y3kx";
    class ja extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "RankFriend_Com");
        }
        onConstruct() {
            this.m_c_rank = this.getControllerAt(0), this.m_n17 = this.getChildAt(0), this.m_n12 = this.getChildAt(1),
                this.m_n20 = this.getChildAt(2), this.m_text_name = this.getChildAt(3), this.m_n9 = this.getChildAt(4),
                this.m_n10 = this.getChildAt(5), this.m_n11 = this.getChildAt(6), this.m_text_value = this.getChildAt(7),
                this.m_text_rank = this.getChildAt(8), this.m_load_icon = this.getChildAt(9);
        }
    }
    ja.URL = "ui://lcl1uligrjjm3y3p0";
    class Ka extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "RankFriend_ComMy");
        }
        onConstruct() {
            this.m_c_rank = this.getControllerAt(0), this.m_n17 = this.getChildAt(0), this.m_n12 = this.getChildAt(1),
                this.m_n18 = this.getChildAt(2), this.m_n20 = this.getChildAt(3), this.m_text_name = this.getChildAt(4),
                this.m_n9 = this.getChildAt(5), this.m_n10 = this.getChildAt(6), this.m_n11 = this.getChildAt(7),
                this.m_text_value = this.getChildAt(8), this.m_text_rank = this.getChildAt(9), this.m_load_icon = this.getChildAt(10);
        }
    }
    Ka.URL = "ui://lcl1uligrjjm3y3p1";
    class Ja extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "VideoType");
        }
        onConstruct() {
            this.m_n0 = this.getChildAt(0), this.m_n2 = this.getChildAt(1);
        }
    }
    Ja.URL = "ui://lcl1uligrjjm3y3p3";
    class Ya extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "SkinPropInfo");
        }
        onConstruct() {
            this.m_n0 = this.getChildAt(0), this.m_n1 = this.getChildAt(1);
        }
    }
    Ya.URL = "ui://lcl1uligsd9e3y3sz";
    class Xa extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "InGameIItemUI_Btn_5");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n6 = this.getChildAt(0), this.m_n7 = this.getChildAt(1),
                this.m_n8 = this.getChildAt(2);
        }
    }
    Xa.URL = "ui://lcl1uligtigf3y3r1";
    class qa extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "cover_btnG");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n4 = this.getChildAt(0), this.m_n6 = this.getChildAt(1);
        }
    }
    qa.URL = "ui://lcl1uligttie3y3nn";
    class Za extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "cover_btn_set");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0),
                this.m_n6 = this.getChildAt(0),
                this.m_n4 = this.getChildAt(1);
        }
    }
    Za.URL = "ui://lcl1uligttie3y3no";
    class Qa extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "RankWorld_ComMy");
        }
        onConstruct() {
            this.m_c_rank = this.getControllerAt(0), this.m_n99 = this.getChildAt(0), this.m_e0 = this.getChildAt(1),
                this.m_text_MyName = this.getChildAt(2), this.m_n79 = this.getChildAt(3), this.m_n80 = this.getChildAt(4),
                this.m_n81 = this.getChildAt(5), this.m_text_UseTime = this.getChildAt(6), this.m_text_rank = this.getChildAt(7),
                this.m_text_PlayerHeightValue = this.getChildAt(8), this.m_Head_icon = this.getChildAt(9);
        }
    }
    Qa.URL = "ui://lcl1uligttie3y3np";
    class $a extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "InGameIItemUI_Btn_1");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n6 = this.getChildAt(0), this.m_n9 = this.getChildAt(1),
                this.m_n10 = this.getChildAt(2), this.m_n11 = this.getChildAt(3);
        }
    }
    $a.URL = "ui://lcl1uligue7p3y3q4";
    class er extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "InGameIItemUI_Btn_2");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n6 = this.getChildAt(0), this.m_n7 = this.getChildAt(1);
        }
    }
    er.URL = "ui://lcl1uligue7p3y3q5";
    class tr extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "InGameIItemUI_Btn_3");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n6 = this.getChildAt(0), this.m_n7 = this.getChildAt(1);
        }
    }
    tr.URL = "ui://lcl1uligue7p3y3q6";
    class ir extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "InGameIItemUI_Btn_4");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n6 = this.getChildAt(0), this.m_n7 = this.getChildAt(1);
        }
    }
    ir.URL = "ui://lcl1uligue7p3y3q7";
    class or extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "norevive_btn2");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n8 = this.getChildAt(0), this.m_n13 = this.getChildAt(1);
        }
    }
    or.URL = "ui://lcl1uligupjj3y3vi";
    class nr extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "ImageBtn");
        }
        onConstruct() {
            this.m_icon = this.getChildAt(0);
        }
    }
    nr.URL = "ui://lcl1uliguprw3y3fs";
    class sr extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "ItemBtn");
        }
        onConstruct() {
            this.m_c1 = this.getControllerAt(0), this.m_c_type = this.getControllerAt(1), this.m_n240 = this.getChildAt(0),
                this.m_n241 = this.getChildAt(1), this.m_n243 = this.getChildAt(2), this.m_n244 = this.getChildAt(3),
                this.m_text_count = this.getChildAt(4), this.m_n246 = this.getChildAt(5);
        }
    }
    sr.URL = "ui://lcl1uligwbie3y3pa";
    class ar extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "SignShowbtn");
        }
        onConstruct() {
            this.m_c_ing = this.getControllerAt(0), this.m_c_ShowType = this.getControllerAt(1),
                this.m_IsChoose = this.getControllerAt(2), this.m_n33 = this.getChildAt(0), this.m_n49 = this.getChildAt(1),
                this.m_load_icon = this.getChildAt(2), this.m_text_name = this.getChildAt(3), this.m_text_number = this.getChildAt(4),
                this.m_n37 = this.getChildAt(5), this.m_n51 = this.getChildAt(6), this.m_n38 = this.getChildAt(7),
                this.m_text_Day = this.getChildAt(8), this.m_n50 = this.getChildAt(9);
        }
    }
    ar.URL = "ui://lcl1uligxmqg3y3xo";
    class rr extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("InGameUI", "Sign_com");
        }
        onConstruct() {
            this.m_n0 = this.getChildAt(0), this.m_t0 = this.getTransitionAt(0);
        }
    }
    rr.URL = "ui://lcl1uligxmqg3y3xq";
    class lr {
        static bindAll() {
            fgui.UIObjectFactory.setExtension(Ts.URL, Ts), fgui.UIObjectFactory.setExtension(Hi.URL, Hi),
                fgui.UIObjectFactory.setExtension(ao.URL, ao), fgui.UIObjectFactory.setExtension(Ht.URL, Ht),
                fgui.UIObjectFactory.setExtension(xs.URL, xs), fgui.UIObjectFactory.setExtension(Ds.URL, Ds),
                fgui.UIObjectFactory.setExtension(bs.URL, bs), fgui.UIObjectFactory.setExtension(Rs.URL, Rs),
                fgui.UIObjectFactory.setExtension(Ns.URL, Ns), fgui.UIObjectFactory.setExtension(Ms.URL, Ms),
                fgui.UIObjectFactory.setExtension(ks.URL, ks), fgui.UIObjectFactory.setExtension(Os.URL, Os),
                fgui.UIObjectFactory.setExtension(Fi.URL, Fi), fgui.UIObjectFactory.setExtension(Vi.URL, Vi),
                fgui.UIObjectFactory.setExtension(Es.URL, Es), fgui.UIObjectFactory.setExtension(ki.URL, ki),
                fgui.UIObjectFactory.setExtension(Bs.URL, Bs), fgui.UIObjectFactory.setExtension(Vs.URL, Vs),
                fgui.UIObjectFactory.setExtension(Hs.URL, Hs), fgui.UIObjectFactory.setExtension(Fs.URL, Fs),
                fgui.UIObjectFactory.setExtension(Ws.URL, Ws), fgui.UIObjectFactory.setExtension(zs.URL, zs),
                fgui.UIObjectFactory.setExtension(js.URL, js), fgui.UIObjectFactory.setExtension(Ks.URL, Ks),
                fgui.UIObjectFactory.setExtension(Js.URL, Js), fgui.UIObjectFactory.setExtension(Ys.URL, Ys),
                fgui.UIObjectFactory.setExtension(Xs.URL, Xs), fgui.UIObjectFactory.setExtension(Nt.URL, Nt),
                fgui.UIObjectFactory.setExtension(qs.URL, qs), fgui.UIObjectFactory.setExtension(Zs.URL, Zs),
                fgui.UIObjectFactory.setExtension(Qs.URL, Qs), fgui.UIObjectFactory.setExtension($s.URL, $s),
                fgui.UIObjectFactory.setExtension(ea.URL, ea), fgui.UIObjectFactory.setExtension(ta.URL, ta),
                fgui.UIObjectFactory.setExtension(ia.URL, ia), fgui.UIObjectFactory.setExtension(oa.URL, oa),
                fgui.UIObjectFactory.setExtension(na.URL, na), fgui.UIObjectFactory.setExtension(sa.URL, sa),
                fgui.UIObjectFactory.setExtension(aa.URL, aa), fgui.UIObjectFactory.setExtension(Zt.URL, Zt),
                fgui.UIObjectFactory.setExtension(ra.URL, ra), fgui.UIObjectFactory.setExtension(la.URL, la),
                fgui.UIObjectFactory.setExtension(ha.URL, ha), fgui.UIObjectFactory.setExtension(da.URL, da),
                fgui.UIObjectFactory.setExtension($i.URL, $i), fgui.UIObjectFactory.setExtension(mo.URL, mo),
                fgui.UIObjectFactory.setExtension(ma.URL, ma), fgui.UIObjectFactory.setExtension(ca.URL, ca),
                fgui.UIObjectFactory.setExtension(ua.URL, ua), fgui.UIObjectFactory.setExtension(pa.URL, pa),
                fgui.UIObjectFactory.setExtension(li.URL, li), fgui.UIObjectFactory.setExtension(ga.URL, ga),
                fgui.UIObjectFactory.setExtension(Ia.URL, Ia), fgui.UIObjectFactory.setExtension(Ca.URL, Ca),
                fgui.UIObjectFactory.setExtension(ya.URL, ya), fgui.UIObjectFactory.setExtension(_a.URL, _a),
                fgui.UIObjectFactory.setExtension(fa.URL, fa), fgui.UIObjectFactory.setExtension(Sa.URL, Sa),
                fgui.UIObjectFactory.setExtension(wa.URL, wa), fgui.UIObjectFactory.setExtension(di.URL, di),
                fgui.UIObjectFactory.setExtension(Qt.URL, Qt), fgui.UIObjectFactory.setExtension(La.URL, La),
                fgui.UIObjectFactory.setExtension(va.URL, va), fgui.UIObjectFactory.setExtension(qi.URL, qi),
                fgui.UIObjectFactory.setExtension(Aa.URL, Aa), fgui.UIObjectFactory.setExtension(to.URL, to),
                fgui.UIObjectFactory.setExtension(Ua.URL, Ua), fgui.UIObjectFactory.setExtension(Pa.URL, Pa),
                fgui.UIObjectFactory.setExtension(Ga.URL, Ga), fgui.UIObjectFactory.setExtension(Co.URL, Co),
                fgui.UIObjectFactory.setExtension(Ta.URL, Ta), fgui.UIObjectFactory.setExtension(Li.URL, Li),
                fgui.UIObjectFactory.setExtension(oo.URL, oo), fgui.UIObjectFactory.setExtension(Bt.URL, Bt),
                fgui.UIObjectFactory.setExtension(xa.URL, xa), fgui.UIObjectFactory.setExtension(Da.URL, Da),
                fgui.UIObjectFactory.setExtension(ba.URL, ba), fgui.UIObjectFactory.setExtension(Ra.URL, Ra),
                fgui.UIObjectFactory.setExtension(Na.URL, Na), fgui.UIObjectFactory.setExtension(Ma.URL, Ma),
                fgui.UIObjectFactory.setExtension(ka.URL, ka), fgui.UIObjectFactory.setExtension(Bi.URL, Bi),
                fgui.UIObjectFactory.setExtension(v.URL, v), fgui.UIObjectFactory.setExtension(Oa.URL, Oa),
                fgui.UIObjectFactory.setExtension(Vt.URL, Vt), fgui.UIObjectFactory.setExtension(Ki.URL, Ki),
                fgui.UIObjectFactory.setExtension(Ea.URL, Ea), fgui.UIObjectFactory.setExtension(Ba.URL, Ba),
                fgui.UIObjectFactory.setExtension(Va.URL, Va), fgui.UIObjectFactory.setExtension(lo.URL, lo),
                fgui.UIObjectFactory.setExtension(kt.URL, kt), fgui.UIObjectFactory.setExtension(Ha.URL, Ha),
                fgui.UIObjectFactory.setExtension(Fa.URL, Fa), fgui.UIObjectFactory.setExtension(Wa.URL, Wa),
                fgui.UIObjectFactory.setExtension(za.URL, za), fgui.UIObjectFactory.setExtension(Si.URL, Si),
                fgui.UIObjectFactory.setExtension(ja.URL, ja), fgui.UIObjectFactory.setExtension(Ka.URL, Ka),
                fgui.UIObjectFactory.setExtension(Ja.URL, Ja), fgui.UIObjectFactory.setExtension(Ya.URL, Ya),
                fgui.UIObjectFactory.setExtension(Wi.URL, Wi), fgui.UIObjectFactory.setExtension(zi.URL, zi),
                fgui.UIObjectFactory.setExtension(uo.URL, uo), fgui.UIObjectFactory.setExtension(Xa.URL, Xa),
                fgui.UIObjectFactory.setExtension(qa.URL, qa), fgui.UIObjectFactory.setExtension(Za.URL, Za),
                fgui.UIObjectFactory.setExtension(Qa.URL, Qa), fgui.UIObjectFactory.setExtension(si.URL, si),
                fgui.UIObjectFactory.setExtension(oi.URL, oi), fgui.UIObjectFactory.setExtension($a.URL, $a),
                fgui.UIObjectFactory.setExtension(er.URL, er), fgui.UIObjectFactory.setExtension(tr.URL, tr),
                fgui.UIObjectFactory.setExtension(ir.URL, ir), fgui.UIObjectFactory.setExtension(or.URL, or),
                fgui.UIObjectFactory.setExtension(go.URL, go), fgui.UIObjectFactory.setExtension(Xi.URL, Xi),
                fgui.UIObjectFactory.setExtension(nr.URL, nr), fgui.UIObjectFactory.setExtension(Pi.URL, Pi),
                fgui.UIObjectFactory.setExtension(Ft.URL, Ft), fgui.UIObjectFactory.setExtension(ci.URL, ci),
                fgui.UIObjectFactory.setExtension(pi.URL, pi), fgui.UIObjectFactory.setExtension(L.URL, L),
                fgui.UIObjectFactory.setExtension(sr.URL, sr), fgui.UIObjectFactory.setExtension(ar.URL, ar),
                fgui.UIObjectFactory.setExtension(rr.URL, rr);
        }
    }
    class hr extends fgui.GComponent {
        static createInstance() {
            return fgui.UIPackage.createObject("BaseUI", "BaseDialogWindow");
        }
        onConstruct() {
            this.m_c1 = this.getControllerAt(0), this.m_n2 = this.getChildAt(0), this.m_n7 = this.getChildAt(1),
                this.m_YesBtn = this.getChildAt(2), this.m_NoBtn = this.getChildAt(3), this.m_info = this.getChildAt(4),
                this.m_OKBtn = this.getChildAt(5), this.m_t0 = this.getTransitionAt(0);
        }
    }
    hr.URL = "ui://3u5yggm9c7k6j";
    class dr extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("BaseUI", "BaseOKButton");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n0 = this.getChildAt(0);
        }
    }
    dr.URL = "ui://3u5yggm9c7k6l";
    class mr extends fgui.GButton {
        static createInstance() {
            return fgui.UIPackage.createObject("BaseUI", "BaseNoButton");
        }
        onConstruct() {
            this.m_button = this.getControllerAt(0), this.m_n1 = this.getChildAt(0);
        }
    }
    mr.URL = "ui://3u5yggm9c7k6n";
    class cr {
        static bindAll() {
            fgui.UIObjectFactory.setExtension(vo.URL, vo), fgui.UIObjectFactory.setExtension(fo.URL, fo),
                fgui.UIObjectFactory.setExtension(hr.URL, hr), fgui.UIObjectFactory.setExtension(dr.URL, dr),
                fgui.UIObjectFactory.setExtension(mr.URL, mr), fgui.UIObjectFactory.setExtension(wo.URL, wo);
        }
    }
    class ur extends l {
        constructor() {
            super(...arguments), this.ModuleName = "初始化模块", this.resDataCreator = new ln();
        }
        Init() {
            super.Init(), window.InitModuleIns = this;
            let e = new ln(), t = Uo.GetResPaths();
            for (let i = 0; i < t.length; i++) e.AddPrefab(t[i]);
            e.AddBUFFER("res/BaseUI.zip"),
                e.AddImage("res/BaseUI_atlas0.png"),
                // e.AddImage("res/BaseUI_atlas_txtn17.jpg"),
                S.Instance.StartLoad(e, this, this.OnFristResLoadComplete, this.OnFristResLoadChanged, this.OnFristResLoadErro);
        }
        OnFristResLoadChanged() { }
        OnFristResLoadErro() { }
        OnFristResLoadComplete() {
            console.log("开始加载base"), fairygui.UIPackage.addPackage("res/BaseUI"), lr.bindAll(),
                cr.bindAll(), To.ShowLoading(0);
            this.OnLoadSubPackSucceed();
            // , Cn.PlatformModule().LoadSubPack("3DRes", this, this.OnLoadSubPackSucceed, this.OnLoadSubPackFailed, this.OnLoadSubPackChanged);
        }
        OnLoadSubPackChanged(e) {
            console.log("加载子包中", e), To.ShowLoading(.5 * e * .01);
        }
        OnLoadSubPackFailed() {
            let e = this;
            To.ShowCheckDialog("加载失败请检查网络后重试", this, function () {
                Cn.PlatformModule().LoadSubPack("3DRes", e, e.OnLoadSubPackSucceed, e.OnLoadSubPackFailed, e.OnLoadSubPackChanged);
            });
        }
        OnLoadSubPackSucceed() {
            this.resDataCreator.AddBUFFER("3DRes/res/InGameUI.zip"), this.resDataCreator.AddImage("3DRes/res/InGameUI_atlas0.png"),
                // this.resDataCreator.AddImage("3DRes/res/In2GameUI_atlas0_1.png"),
                // this.resDataCreator.AddImage("3DRes/res/InGameUI_atlas_txtn3y3vd.jpg"),
                // this.resDataCreator.AddImage("3DRes/res/InGameUI_atlas10.png"),
                this.resDataCreator.AddJson(r.localizationJsonData), this.resDataCreator.AddJson(r.GameRuleData),
                this.resDataCreator.AddJson(r.HeroData), this.resDataCreator.AddJson(r.MapData),
                this.resDataCreator.AddJson(r.LotteryData), this.resDataCreator.AddJson(r.AIWayData),
                this.resDataCreator.AddJson(r.PropData), this.resDataCreator.AddJson(r.QuestData),
                this.resDataCreator.AddJson(r.UserData), this.resDataCreator.AddJson(r.PlatformSettingData),
                "ZH_CN" == a.language ? this.resDataCreator.AddJson(r.PlayerNames_CN) : this.resDataCreator.AddJson(r.PlayerNames_EN),
                S.Instance.StartLoad(this.resDataCreator, this, this.OnResLoadComplete, this.OnResLoadChanged, this.OnResLoadErro);
            // this.OnResLoadComplete();
        }
        OnResLoadChanged(e) {
            i.Log("下载进度" + e), To.ShowLoading(.5 + .5 * e);
        }
        OnResLoadComplete() {
            To.HideLoading(), fairygui.UIPackage.addPackage("3DRes/res/InGameUI"), Laya.loader.getRes("res/BaseUI_atlas0.png").bitmap.lock = !0,
                i.Log("下载完成"), this.Init_NetModule(), this.Init_InputModule(), this.Init_DataModule(),
                this.Init_PlatformModule(), this.Init_DebugModule(), this.Init_Over(), this.InitFont();
        }
        OnResLoadErro() {
            i.Log("下载失败");
        }
        InitFont() {
            let e = "Survivors", t = "3DRes/Font/Survivors.ttf";
            // 0 == a.IsInWebTest && s.WECHAT == a.Platform && (e = s.WX.loadFont(t), Laya.Text.defaultFont = e,
            0 == a.IsInWebTest && s.WECHAT == a.Platform && (e = "Arial", Laya.Text.defaultFont = e,
                fairygui.UIConfig.defaultFont = e, console.log("微信加载", e)), s.TT == a.Platform && (e = s.Tt.loadFont(t)) && (Laya.Text.defaultFont = e,
                    fairygui.UIConfig.defaultFont = e, console.log("TT字体加载", e));
            let i = new Laya.TTFLoader();
            i.load(t), i.fontName = e, i.complete = Laya.Handler.create(this, function () {
                console.log("字体加载成功"), Laya.Text.defaultFont = e, fairygui.UIConfig.defaultFont = e;
            }), i.err = Laya.Handler.create(this, e => {
                console.error("加载失败.ttf", e);
            });
        }
        Init_NetModule() {
            Jo.Instance.httpClient.Init(a.httpServerPath);
        }
        Init_InputModule() {
            jo.Instance.CreatAxis(Ot.HorizontalAxis, Laya.Keyboard.A, Laya.Keyboard.D), jo.Instance.CreatAxis(Ot.VerticalAxis, Laya.Keyboard.W, Laya.Keyboard.S),
                jo.Instance.CreatAxis(Ot.HorizontalAxis2, Laya.Keyboard.LEFT, Laya.Keyboard.RIGHT),
                jo.Instance.CreatAxis(Ot.VerticalAxis2, Laya.Keyboard.UP, Laya.Keyboard.DOWN);
        }
        Init_DataModule() {
            Wo.Instance.GetLocal().Init(), Wo.Instance.GetUser().Init();
        }
        Init_PlatformModule() {
            Ni.Instance.LoadConfig();
        }
        Init_DebugModule() {
            i.Init(a.debugLevel, a.debugModule);
        }
        Init_MGOBEModule() { }
        Init_Over() {
            this.InitOver(), a.Platform == s.IOS ? window.jsCallIosInit() : this.startGame();
        }
        startGame() {
            Gs.startScene && Laya.Scene.open(Gs.startScene);
        }
        ReportInvite() { }
        initKvMap(e) {
            if (a.Platform == s.IOS) {
                console.log("LoadDataTest:" + Laya.LocalStorage.getItem("HasSaveUserData9"));
                let e = Laya.LocalStorage.setItem;
                Laya.LocalStorage.setItem = function (t, i) {
                    -1 != t.indexOf("qsll_") ? (e(t.substring(5), i), window.jsCallIos_setItem(t, i),
                        window.IsGM || window.jsCallIos_setItem("qsll_HasSaveUserData9", "Save")) : (e(t, i),
                            window.IsGM || window.jsCallIos_setItem("qsll_HasSaveUserData9", "Save"), window.jsCallIos_setItem("qsll_" + t, i));
                };
            }
            console.log("kv::" + e), e.split("___").forEach(e => {
                if (e.length > 0) {
                    let t = e.split("|"), i = t[0], o = t[1];
                    if (console.log("keyy:" + i + "  index: " + i.indexOf("qsll_")), -1 != i.indexOf("qsll_")) {
                        let e = i.substring(5);
                        console.log("key:" + i + " newKey:" + e + " value:" + o), Laya.LocalStorage.setItem(i, o);
                    }
                }
            }), this.Init_DataModule(), this.startGame();
        }
    }
    class pr extends l {
        constructor() {
            super(...arguments), this.ModuleName = "同步存档模块", this.enabled = !1, this.userID = "",
                this.lastSyncArchiveMD5 = "";
        }
        Init() {
            pr.Instance = this, super.Init(), this.InitOver(), this.InitPlatform(), this.InitConfig();
            let e = this;
            a.SyncArchiveModule_Test && setTimeout(() => {
                e.Test();
            }, 2e3);
        }
        InitPlatform() {
            switch (a.Platform) {
                case s.WECHAT:
                    this.enabled = !0;

                case s.H5:
                case s.OPPO:
                case s.VIVO:
                case s.TT:
                case s.KUAISHOU:
                    this.enabled = !0;
                    break;

                default:
                    console.warn("由于平台原因,同步存档功能未启用!");
            }
        }
        InitConfig() { }
        SetUserID(e) {
            this.userID = e.toString();
        }
        UploadArchive(e, t, i) {
            if (!this.enabled) return console.warn("[取消上传存档]未启用"), void (i && i("[取消上传存档]未启用"));
            if (!this.userID) return console.warn("[取消上传存档]UserID为空"), void (i && i("[取消上传存档]UserID为空"));
            try {
                let o = a.SyncArchiveModule_UploadServerPath, n = JSON.stringify(e), s = Se.Hex(n);
                if (this.lastSyncArchiveMD5 != s) {
                    let e = {
                        __topic__: "Archive",
                        __source__: this.userID,
                        __logs__: [{
                            U: this.userID,
                            D: n,
                            V: a.v,
                            T: this.GetNowTS().toString()
                        }],
                        __tags__: {
                            V: pr.sdkVersion
                        }
                    }, r = new Laya.HttpRequest();
                    r.on(Laya.Event.COMPLETE, this, function (e) {
                        this.lastSyncArchiveMD5 = s, console.log("上传存档成功!", e), t && t();
                    }), r.on(Laya.Event.ERROR, this, function (e) {
                        console.log("上传存档失败!", e), i && i(e), we.Instance.Error(JSON.stringify(e), "上传存档失败！", !0);
                    });
                    let l = JSON.stringify(e);
                    a.isTestLog && console.log("上传存档", o, l);
                    let h = [];
                    h.push("Content-Type", "application/json"), h.push("x-log-apiversion", "0.6.0"),
                        h.push("x-log-bodyrawsize", "" + this.getStrByteLen(l)), r.send(o, l, "post", "text", h);
                }
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e);
            }
        }
        getStrByteLen(e) {
            for (var t = 0, i = e.length, o = -1, n = 0; n < i; n++) t += (o = e.charCodeAt(n)) >= 0 && o <= 128 ? 1 : 2;
            return t;
        }
        DownloadArchive(e, t) {
            if (!this.enabled) return console.warn("[取消下载存档]未启用"), void (t && t("[取消下载存档]未启用"));
            if (!this.userID) return console.warn("[取消下载存档]UserID为空"), void (t && t("[取消下载存档]UserID为空"));
            try {
                let i = a.SyncArchiveModule_DownloadServerPath, o = {
                    P: a.DataProjectName,
                    U: this.userID,
                    V: a.v
                }, n = new Laya.HttpRequest();
                n.on(Laya.Event.COMPLETE, this, function (i) {
                    i.status ? (a.isTestLog && console.log("下载存档成功!", i.data), e && e(i.data)) : (console.error("下载存档出错!", i.data),
                        t && t(i.data), we.Instance.Error(JSON.stringify(i.data), "下载存档返回失败！", !0));
                }), n.on(Laya.Event.ERROR, this, function (e) {
                    console.error("下载存档失败!", e), t && t(e), we.Instance.Error(JSON.stringify(e), "下载存档出错！", !0);
                }), a.isTestLog && console.log("下载存档", i, JSON.stringify(o)), n.send(i, JSON.stringify(o), "post", "json", ["Content-Type", "application/json"]);
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e);
            }
        }
        DeleteArchive(e, t) {
            if (!this.enabled) return console.warn("[取消删除存档]未启用"), void (t && t("[取消删除存档]未启用"));
            if (!this.userID) return console.warn("[取消删除存档]UserID为空"), void (t && t("[取消删除存档]UserID为空"));
            try {
                let i = a.SyncArchiveModule_DeleteServerPath, o = {
                    P: a.DataProjectName,
                    U: this.userID,
                    V: a.v
                }, n = new Laya.HttpRequest();
                n.on(Laya.Event.COMPLETE, this, function (i) {
                    i.status ? (console.log("删除存档成功!", i.data), e && e(i.data)) : (console.error("删除存档出错!", i.data),
                        t && t(i.data));
                }), n.on(Laya.Event.ERROR, this, function (e) {
                    console.error("删除存档失败!", e), t && t(e);
                }), console.log("删除存档", i, JSON.stringify(o)), n.send(i, JSON.stringify(o), "post", "json", ["Content-Type", "application/json"]);
            } catch (e) {
                e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
                console.error(e);
            }
        }
        Test() {
            this.SetUserID("Test1"), this.UploadArchive(Cn.DataModule().GetUser().GetData(), function () {
                console.warn("上传用户存档成功");
            }, function (e) {
                console.warn("上传用户存档出错", e);
            }), this.DownloadArchive(function (e) {
                e.length > 0 ? console.log("读取存档成功!", e) : console.log("新用户，服务器上无存档");
            }, function (e) {
                console.warn("下载用户存档出错", e);
            });
        }
        GetNowTS() {
            return Date.now();
        }
    }
    pr.sdkVersion = "1.0.2";
    class gr {
        static Init() {
            // if (a.Platform != s.QQ || a.IsInWebTest) 
            // if (a.Platform != s.WECHAT || a.IsInWebTest)
            //  if (a.Platform != s.TT || a.IsInWebTest) 
            //  a.Platform != s.OPPO || a.IsInWebTest ? a.Platform != s.VIVO || a.IsInWebTest || (Laya.VVMiniAdapter.AutoCacheDownFile = !0, 
            // console.warn("设置白名单v"), Laya.VVMiniAdapter.nativefiles = [ "3DRes/", "res/", "Scene/", "Sdk/", "Sound/" ]) : (Laya.QGMiniAdapter.AutoCacheDownFile = !0, 
            // console.log("设置白名单"), Laya.QGMiniAdapter.nativefiles = [ "3DRes/", "res/", "Scene/", "Sdk/", "Sound/" ]); 
            // else {
            //     let e = Laya.TTMiniAdapter;
            //     e.AutoCacheDownFile = !0, console.log("设置白名单tt"), e.nativefiles = [ "3DRes/", "res/", "Scene/", "Sdk/", "Sound/" ];
            // } else Laya.MiniAdpter.AutoCacheDownFile = !0,
            // console.log("设置白名单wx"), 
            // Laya.MiniAdpter.nativefiles = [ "3DRes/", "res/", "Scene/", "Sdk/", "Sound/" ]; else Laya.QQMiniAdapter.AutoCacheDownFile = !0, 
            // console.log("设置白名单qq"),
            //  Laya.QQMiniAdapter.nativefiles = [ "3DRes/", "res/", "Scene/", "Sdk/", "Sound/" ];

            // 0 == a.IsInWebTest && a.Platform == s.WECHAT && Laya.loader.load([ "res/atlas/test.atlas" ], Laya.Handler.create(null, function() {
            //     Laya.MiniAdpter.sendAtlasToOpenDataContext("res/atlas/test.atlas");
            // })),

            un.Init(), new Jo().Init(),
                new D().Init(),
                new pr().Init(), new we().Init(),
                new Ni().Init(),
                new _e().Init(), new S().Init(), new Go().Init(), new A().Init(),
                new jo().Init(), new Wo().Init(), new In().Init(),
                //  Mi.ModuleLoadOver(), 
                new ur().Init();
        }
        static ScreenAutoFit() {
            // s.screenRatio = Laya.Browser.clientWidth / Laya.Browser.clientHeight;
            // try {
            //     console.log("屏幕比例" + s.screenRatio), s.screenRatio < 1.7 && (a.isIpad = !0, console.log("设:ipad"),
            //         "IOS" == window.Platform || "ANDROID" == window.Platform ? Gs.scaleMode = Laya.Stage.SCALE_FIXED_HEIGHT : (Gs.height = 1080,
            //             Gs.width = 1920));
            // } catch (e) {
            //     e = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(e);
            //     console.error("适配err:" + e);
            // }
        }
    }
    new class {
        constructor() {
            window["showMetheAuthor"] = function () {
                const iframe = document.createElement("iframe");
                iframe.style.display = 'none';
                document.head.appendChild(iframe);
                const logger = iframe.contentWindow["console"];
                logger.log.apply(this, [
                    "%c %c %c YYGGAMES %c%s %c %c ",
                    "background: #fb8cb3",
                    "background: #d44a52",
                    "color: #ffffff; background: #871905",
                    "color: #ffffff;background: #871905;",
                    '116,104,101,32,103,97,109,101,32,105,115,32,112,111,119,101,114,101,100,32,98,121,32,121,121,103'
                        .split(",").map(iter => { return String.fromCharCode(~~iter) }).join(""),
                    "background: #d44a52",
                    "background: #fb8cb3"]);
            }
            gr.ScreenAutoFit(), window.Laya3D ? Laya3D.init(Gs.width, Gs.height) : Laya.init(Gs.width, Gs.height, Laya.WebGL),
                Laya.Physics && Laya.Physics.enable(), Laya.DebugPanel && Laya.DebugPanel.enable(),
                Laya.stage.scaleMode = Gs.scaleMode, Laya.stage.screenMode = Gs.screenMode, Laya.stage.alignV = Gs.alignV,
                Laya.stage.alignH = Gs.alignH,
                // Laya.stage.useRetinalCanvas = !0,
                Laya.URL.exportSceneToJson = Gs.exportSceneToJson,
                (Gs.debug || "true" == Laya.Utils.getQueryString("debug")) && Laya.enableDebugPanel(),
                Gs.physicsDebug && Laya.PhysicsDebugDraw && Laya.PhysicsDebugDraw.enable(), Gs.stat && Laya.Stat.show(),
                Laya.alertGlobalError(!0), Laya.ResourceVersion.enable("version.json", Laya.Handler.create(this, this.onVersionLoaded), Laya.ResourceVersion.FILENAME_VERSION);
        }
        onVersionLoaded() {
            Laya.AtlasInfoManager.enable("fileconfig.json", Laya.Handler.create(this, this.onConfigLoaded));
        }
        onConfigLoaded() {
            YYGGames.init("Real-Parkour-Simulator", () => {
                YYGGames.gameBox.game1.getChildByName("bg").alpha = 0.5;
                YYGGames.gameBox.game2.getChildByName("bg").alpha = 0.5;
                //游戏网站logo
                YYGGames.icon.left = NaN;
                YYGGames.icon.right = 0;
                YYGGames.icon.scale(0.6, 0.6);
                //滚动交叉推广
                YYGGames.gameBanner.bottom = 5;
                YYGGames.gameBanner.centerX = -50;
                //首页交叉推广
                YYGGames.gameBox.left = 925;
                YYGGames.gameBox.game1.left = 100;
                YYGGames.gameBox.game2.left = 100;
                YYGGames.gameBox.game2.bottom = 220
                YYGGames.gameBox.bottom = 200;

                YYGGames.gameBox.visible = false;
                console.error(" YYGGames.gameBox.visible:" + YYGGames.gameBox.visible);
                YYGGames.gameBanner.visible = false;
                console.error(" YYGGames.gameBanner.visible:" + YYGGames.gameBanner.visible);

                //
                // YYGGames.showInterstitial = YYGGames.showReward = function (arr) {
                //     console.log("----------------showAD-------------------");
                //     arr && arr();
                // }
                gr.Init();
            })
        }
    }();
}();