window["projectVersion"] = "1.0.4";

window["v_release"] = "1.0.1";

window["v_releaseMark"] = "01";

window["Platform"] = "WECHAT";

window["appid"] = "wx889bde026b9df3af";

window["IsInWebTest"] = false;

window["IsGM"] = false;

window["isTestLog"] = false;

window["isOnActive"] = false;

window["useOnlyUpNetIP"] = "192.168.31.149";

/**端口 */ window["useOnlyUpNetIPD"] = 2567;

window["AIPlayerNum"] = 5;

window["language"] = "ZH_CN";

// "ZH_CN" // "EN";
window["httpResServerPath"] = "https://games.cdn.dianli100.com/ylqs/wx/1.0.3/";

//window['httpResServerPath'] = "https://games.cdn.dianli100.com/ylqs/h5/web/index.html";
window["EnableDataReport"] = false;

//是否开启引导，目前 ohayoo ios android开启；狂热chop.io ios android开启;  lr 龙锐android 不开
window["isGuidance"] = false;

if (window["tt"]) {
    window["IsInWebTest"] = false;
    window["Platform"] = "TT";
    window["projectVersion"] = "1.0.3";
    window["appid"] = "tt59252f98c6193b4502";
    //ttcc0fbab25332205702
        window["httpResServerPath"] = "https://games.cdn.dianli100.com/ylqs/tt/1.0.2/";
    window["v_releaseMark"] = "04";
    //--04为字节跳动渠道
}

if (window["qq"]) {
    window["Platform"] = "QQ";
    window["appid"] = "1112322452";
    window["IsInWebTest"] = false;
    window["httpResServerPath"] = "https://games.cdn.dianli100.com/ylqs/wx/1.0.2/";
    window["v_releaseMark"] = "05";
    //--05为qq渠道 
}

if (window["getAdapterInfo"]) {
    window["Platform"] = "KUAISHOU";
    window["IsInWebTest"] = false;
    window["useNewYearKey"] = true;
    window["projectVersion"] = "1.0.1";
    window["useCDKey"] = true;
    window["IsGM"] = true;
    window["v_releaseMark"] = "06";
    //--06为快手渠道
}

if (window["qg"] && window["qg"].setLoadingProgress) {
    window["Platform"] = "OPPO";
    window["appid"] = "30469555";
    window["IsGM"] = false;
    window["IsInWebTest"] = false;
    window["projectVersion"] = "1.0.4";
    //   window['httpResServerPath'] = "https://games.cdn.data-eye.cn/qsll/oppo/1.0.1/";
        window["v_releaseMark"] = "07";
    //--07为oppo渠道
} else if (window["qg"]) {
    //vivo
    window["Platform"] = "VIVO";
    window["appid"] = "105673126";
    window["IsInWebTest"] = false;
    window["projectVersion"] = "1.0.4";
    window["IsGM"] = false;
    //   window['httpResServerPath'] = "https://games.cdn.data-eye.cn/qsll/vivo/1.0.1/";
        window["v_releaseMark"] = "10";
    //--10为vivo渠道
}

//原生平台判断
if (window.conchConfig) {
    var os = conchConfig.getOS();
    if (os == "Conch-android") {
        window["language"] = "EN";
        // "ZH_CN" // "EN";
                window["Platform"] = "ANDROID";
        window["projectVersion"] = bridge.call("getAppVersionName");
        window["IsGM"] = false;
        console.log("android版本号：" + window["projectVersion"] + ",isGM:  " + window["IsGM"]);
        window["IsInWebTest"] = false;
        window["isOnActive"] = true;
        window["systemFrameRate"] = bridge.call("systemFrameRate");
    } else {
        window["Platform"] = "IOS";
        window["projectVersion"] = bridge.call("getAppVersionName");
        window["IsGM"] = false;
        window["IsInWebTest"] = false;
    }
}

if (window["appid"] == "wx889bde026b9df3af" && window["Platform"] == "WECHAT") {
    //只有自己的微信平台上报
    window["EnableDataReport"] = true;
}