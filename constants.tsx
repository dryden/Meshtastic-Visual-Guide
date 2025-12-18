import { Smartphone, Car, Home, Router, Mountain } from 'lucide-react';
import { NodeType, NodeConfiguration } from './types';

export const INTRO_TITLE = "臺灣 Meshtastic 節點設置準則 ver.1";
export const INTRO_DESC = `
以下準則內容，會根據官方韌體功能調整，一併做修改。
目的是讓臺灣 Meshtastic 更穩定、並減少不必要的無線電資源浪費。
提升災難來時 Meshtastic 做爲備援通訊的可用度。

經過實測，有做以下設定的節點，發送訊息的成功率會明顯提升。
如果大家都照著設定，就可以大範圍的提升成功率和傳輸距離。
`;

export const NODE_CONFIGS: NodeConfiguration[] = [
  {
    id: NodeType.HANDHELD,
    title: "終端節點",
    subtitle: "各種隨身帶著走的手持節點",
    icon: Smartphone,
    firmware: "2.7.15 以上",
    color: "emerald",
    settings: [
      {
        label: "裝置角色 (Role)",
        value: "Client_Mute",
        description: "開啓 Client Mute 以後，節點收到訊息後，不會再轉傳出去。由於是終端設備，位置不斷移動，且通常視線不佳，造成訊號不穩定，若是將自己設定爲可以轉發的角色（Client）反而容易讓訊息要嘗試很多無效的路徑才能達到目的地、甚至傳送失敗。因此在終端裝置上開啓 Client Mute ，搭配當地的轉發節點使用，可以提升網狀的運作效率與穩定度。"
      },
      {
        label: "Broadcast Interval",
        value: "24 小時 / 5 分鐘",
        description: "平時活動如果只有通訊需求，不需要知道實際位置，則位置的廣播時間設成 24 小時即可。有其他人需要透過 Meshtastic 知道你的位置時，則設定成 5 分鐘。"
      },
      {
        label: "智慧定位 (Smart Position)",
        value: "開啓",
        subValue: "最小間隔 5 分鐘 / 最小距離 200 公尺",
        description: "頻繁的發送節點座標，不僅會大量消耗你的裝置電源、降低續航，也會大量消耗有限的無線電頻寬，直接影響整體訊息成功率。設定成 5 分鐘，可以兼顧實用與有效利用的平衡。"
      }
    ],
    tips: []
  },
  {
    id: NodeType.MOBILE,
    title: "移動節點",
    subtitle: "裝置在機車、汽車上的節點",
    icon: Car,
    firmware: "2.7.15 以上",
    color: "blue",
    settings: [
      {
        label: "裝置角色 (Role)",
        value: "Client_Mute 或 Client_Base",
        subValue: "+ KNOWN_ONLY",
        description: "一般情況使用 Client_Mute 以提升網路效率。若此節點是做爲你終端節點的移動中繼站（例如 汽車節點 ↔ 手持節點），請設定為 Client_Base 並開啟 KNOWN_ONLY。務必將你的手持節點與汽車節點互相加入收藏，確保星號點亮，管理式廣播機制才會生效。"
      },
      {
        label: "Broadcast Interval",
        value: "24 小時 / 5 分鐘",
        description: "平時活動如果只有通訊需求，不需要知道實際位置，則位置的廣播時間設成 24 小時即可。有需要知道實際位置的需求，則設定成 5 分鐘。"
      },
      {
        label: "智慧定位 (Smart Position)",
        value: "開啓",
        subValue: "最小間隔 5 分鐘 / 最小距離 500 公尺",
        description: "頻繁的發送節點座標會大量消耗資源。設定成 5 分鐘/500公尺，可以兼顧實用與有效利用的平衡。"
      }
    ],
    tips: []
  },
  {
    id: NodeType.HOME,
    title: "個人轉發節點",
    subtitle: "放置於窗邊、陽臺、頂樓，用來幫助擴展當地訊號",
    icon: Home,
    firmware: "2.7.15 以上",
    color: "amber",
    settings: [
      {
        label: "裝置角色 (Role)",
        value: "Client_Base",
        subValue: "+ CORE_PORTNUMS_ONLY",
        description: "將轉發模式設定爲 CORE_PORTNUMS_ONLY，可以讓節點不需要轉發核心功能以外的資料，讓你的無線電頻寬可以用在刀口上。"
      },
      {
        label: "節點清單 (Node List)",
        value: "加入收藏",
        subValue: "2~3 個優質節點 + 自己的終端",
        description: "請在節點列表將附近 2~3 個訊號良好的「固定節點」或「高海拔 Router」以及你自己的「終端節點」加入收藏。Client_Base 會優先選擇你有收藏的節點來嘗試發送，有效避免訊息被訊號不良的節點收走。"
      },
      {
        label: "Broadcast Interval",
        value: "24 小時",
        description: "頻繁的發送節點座標，會大量消耗有限的無線電頻寬，而該節點固定在原地不會移動，因此位置的廣播時間設成 24 小時即可。"
      },
      {
        label: "智慧定位 (Smart Position)",
        value: "關閉",
        description: ""
      },
      {
        label: "固定位置 / GPS",
        value: "固定位置 開啓",
        subValue: "或 GPS 模式設定爲 NOT_PRESENT",
        description: "若不想暴露節點位置，也可以將 GPS 模式設定爲 NOT_PRESENT，讓節點不會對外傳送所在座標。"
      }
    ],
    tips: []
  },
  {
    id: NodeType.DEAD_SPOT,
    title: "收訊死角轉發",
    subtitle: "位於山谷、地勢低窪處的補強節點",
    icon: Router,
    firmware: "2.7.15 以上",
    color: "purple",
    settings: [
      {
        label: "裝置角色 (Role)",
        value: "Router_Late",
        description: "專門用來改善訊號死角，它會在當地重複廣播一次以提高覆蓋。注意：若頻道利用率 (ChUtil) > 30%，代表訊號壅塞，請取消 Router_Late 改回 Client_Base + CORE_PORTNUMS_ONLY。"
      },
      {
        label: "Broadcast Interval",
        value: "24 小時",
        description: "節約頻寬。"
      },
      {
        label: "智慧定位 (Smart Position)",
        value: "關閉",
        description: ""
      },
      {
        label: "固定位置 / GPS",
        value: "固定位置 開啓",
        subValue: "或 GPS 模式設定爲 NOT_PRESENT",
        description: "若不想暴露節點位置，可將 GPS 模式設爲 NOT_PRESENT。"
      }
    ],
    tips: []
  },
  {
    id: NodeType.HIGH_ALTITUDE,
    title: "高海拔轉發節點",
    subtitle: "高山、觀景台，視野極佳可遠距通訊",
    icon: Mountain,
    firmware: "2.7.15 以上較佳，但非必要",
    color: "rose",
    settings: [
      {
        label: "裝置角色 (Role)",
        value: "Router",
        subValue: "+ CORE_PORTNUMS_ONLY",
        description: "Router 會搶先其他角色轉發。若位置不好（如室內、都市高樓間）反而會導致發送失敗。Router 只適合高海拔、視野良好處。CORE_PORTNUMS_ONLY 模式可有效降低 Router 的高耗電。"
      },
      {
        label: "節點清單 (Node List)",
        value: "加入收藏",
        subValue: "2~3 個優質節點",
        description: "在 Router 的節點清單中，選擇 2~3 個可以直連且訊號良好的「固定節點（個人轉發節點）」或「高海拔 Router」加入收藏。"
      },
      {
        label: "Broadcast Interval",
        value: "24 小時",
        description: "頻繁的發送節點座標，會大量消耗有限的無線電頻寬和節點電量，而該節點固定在原地不會移動，設成 24 小時即可。"
      },
      {
        label: "智慧定位 (Smart Position)",
        value: "關閉",
        description: ""
      },
      {
        label: "固定位置 / GPS",
        value: "固定位置 開啓",
        subValue: "或 GPS 模式設定爲 NOT_PRESENT",
        description: "若不想暴露節點位置，也可以將 GPS 模式設定爲 NOT_PRESENT，讓節點不會對外傳送所在座標。"
      },
      {
        label: "遙測 (Telemetry)",
        value: "啓用電池資訊模組",
        subValue: "更新間隔 3 小時",
        description: "新版韌體預設關閉遙測以省頻寬。高海拔節點有監控電量需求，建議單獨開啟（其他角色不建議），並將頻率設爲 3 小時廣播一次。"
      }
    ],
    tips: []
  }
];