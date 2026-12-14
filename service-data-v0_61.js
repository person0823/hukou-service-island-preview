// Service guidance content is kept separate from the Three.js scene.
// Each source keeps its own recorded check date; paused automation does not refresh these values.
export const serviceGuideSchema = Object.freeze({
  requiredFields: [
    "id", "name", "summary", "eligibility", "receivingLocation", "deadline",
    "processingTime", "fee", "inPerson", "documents", "proxy",
    "onlineApplication", "sources", "lastVerified"
  ],
  fieldStatus: ["verified", "pending"],
  documentGroups: ["general", "conditional"],
  documentModes: ["all", "any"]
});

// Source order for every service added to this data file:
// Taichung e-Cabinet (local handling) -> RIS (national rules) -> Taiping office (local supplement).
// City household convenience services supplement online entry points; official social posts are for temporary changes only.
export const sourcePriority = Object.freeze([
  { priority: 1, id: "taichung-eservices", title: "臺中市政府服務 e 櫃檯－太平戶政", checkedAt: "2026-11-30", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A" },
  { priority: 2, id: "ris", title: "內政部戶政司全球資訊網", checkedAt: "2026-11-29", url: "https://www.ris.gov.tw/app/portal/" },
  { priority: 3, id: "taiping-office", title: "臺中市太平區戶政事務所官方網站", checkedAt: "2026-11-30", url: "https://www.htaiping.taichung.gov.tw/" },
  { priority: 4, id: "taichung-household-convenience", purpose: "線上服務與操作入口補充", url: "https://www.civil.taichung.gov.tw/" },
  { priority: 5, id: "official-social", purpose: "只查核臨時服務異動，不作為申辦規定依據", url: "https://www.taichung.gov.tw/10179/10239?Page=2&PageSize=30&type=8" }
]);

export const serviceGuides = {
  "birth": {
    "id": "birth",
    "name": "新生兒出生登記",
    "summary": "替新生兒辦理戶籍登記。一般臨櫃和線上申辦的方式不同，請依自己的情況選擇。",
    "eligibility": {
      "status": "verified",
      "text": "臨櫃申請人可為父、母、祖父母、戶長、同居人或撫養人；無依兒童得由兒少福利機構申請；無上述申請人時，利害關係人亦可申請。可委託他人辦理。",
      "sourceIds": [
        "ris-birth"
      ]
    },
    "receivingLocation": {
      "status": "verified",
      "text": "一般臨櫃可到新生兒戶籍地所屬縣市內任一戶政事務所辦理；例如戶籍在臺中市，可到臺中市任一戶政事務所，不是全國任選。新生兒與父或母設籍同戶且符合條件者，另可線上申辦。",
      "sourceIds": [
        "taiping-eservices-detail",
        "ris-birth"
      ]
    },
    "deadline": {
      "status": "verified",
      "text": "新生兒出生日起 60 日內辦理。",
      "sourceIds": [
        "taiping-eservices-detail",
        "ris-birth",
        "ris-online"
      ]
    },
    "processingTime": {
      "status": "verified",
      "text": "隨到隨辦。",
      "sourceIds": [
        "taiping-eservices-detail"
      ]
    },
    "fee": {
      "status": "pending",
      "text": "待查核；目前核對的官方出生登記說明未明確列出本項費用。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "以下是一般臨櫃案件的基本文件；如有特殊情況，請先聯絡戶政事務所確認。",
      "sourceIds": [
        "taiping-eservices-detail",
        "ris-birth"
      ]
    },
    "documents": {
      "general": [
        {
          "id": "birth-certificate",
          "label": "出生證明書正本",
          "note": "請確認新生兒姓名及從姓約定欄已填妥並由法定代理人確認；若出生證明書未載明從姓約定，另備子女從姓約定書。正本查驗後由戶政事務所留存。",
          "sourceIds": [
            "taiping-eservices-detail",
            "ris-birth"
          ]
        },
        {
          "id": "household-book",
          "label": "戶口名簿正本",
          "sourceIds": [
            "taiping-eservices-detail",
            "ris-birth"
          ]
        },
        {
          "id": "applicant-id",
          "label": "申請人國民身分證正本",
          "sourceIds": [
            "taiping-eservices-detail",
            "ris-birth"
          ]
        },
        {
          "id": "seal-signature",
          "label": "申請人印章或簽名",
          "sourceIds": [
            "taiping-eservices-detail",
            "ris-birth"
          ]
        }
      ],
      "conditional": [],
      "specialNote": "如有特殊身分、文件不齊全或其他個別情況，因應辦理方式可能不同，請先聯絡戶政事務所確認。"
    },
    "proxy": {
      "status": "verified",
      "text": "臨櫃可委託他人辦理；須附委託書、受委託人國民身分證正本，以及受委託人印章或簽名。線上出生登記申請人須為新生兒父或母，不可將臨櫃委託規定直接套用至線上申辦。",
      "sourceIds": [
        "taiping-eservices-detail",
        "ris-birth",
        "ris-online"
      ]
    },
    "onlineApplication": {
      "status": "verified",
      "url": "https://www.ris.gov.tw/apply-registration/app/awf060201/main",
      "instructionsUrl": "https://www.ris.gov.tw/apply-registration/app/awf060201/description",
      "eligibility": [
        "父母均為在臺現有戶籍的國人",
        "新生兒在臺出生，且設籍與父或母同戶",
        "申請人為新生兒父或母，並於出生日起 60 日內申請",
        "申請人持有自然人憑證或行動自然人憑證"
      ],
      "notes": [
        "線上申辦不需提供紙本出生證明書；出生資料由國民健康署通報，戶政事務所查核後受理。",
        "婚生子女從姓約定或同時辦理原住民身分等情況，依線上申辦說明上傳所需約定文件。",
        "本頁不收集身分證字號、憑證、密碼或其他個資；請在確認符合資格後前往戶政司官方網站辦理。"
      ],
      "sourceIds": [
        "ris-online",
        "ris-online-form"
      ]
    },
    "sources": [
      {
        "id": "taiping-eservices-list",
        "priority": 1,
        "title": "太平戶政服務清單（第 2 頁，出生登記／臨櫃）",
        "publisher": "臺中市政府服務 e 櫃檯",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-11-30",
        "note": "機關篩選 Lv1Dept=387020000A、Lv2Dept=387023000A；第 2 頁第 4 筆列出出生登記，標示臨櫃辦理。"
      },
      {
        "id": "taiping-eservices-detail",
        "priority": 1,
        "title": "出生登記臨櫃申辦詳細頁",
        "publisher": "臺中市政府服務 e 櫃檯－民政局／太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020929?isHandling=True&isLink=False",
        "checkedAt": "2026-11-30",
        "note": "由太平戶政篩選清單中的出生登記項目點入；列有應備文件、流程、隨到隨辦、出生日起 60 日及戶籍地縣市任一戶所受理規定。"
      },
      {
        "id": "taiping-eservices-contact",
        "priority": 1,
        "title": "太平戶政承辦機關與聯絡資訊",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Promoter/160/counter/020001/387023000A",
        "checkedAt": "2026-11-30",
        "note": "承辦機關民政局－太平戶政；電話 04-2393-6767；地址臺中市太平區大源路 2 之 18 號。"
      },
      {
        "id": "ris-birth",
        "priority": 2,
        "title": "出生登記－戶政業務申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/1/379.html",
        "checkedAt": "2026-11-30",
        "note": "作為全國法規及申辦規則交叉核對來源。"
      },
      {
        "id": "taiping-birth",
        "priority": 3,
        "title": "太平戶政官方網站－戶籍登記資訊",
        "publisher": "臺中市太平區戶政事務所",
        "url": "https://www.htaiping.taichung.gov.tw/1728155/post",
        "checkedAt": "2026-11-30",
        "note": "補充在地資訊；本次出生登記規定以 e 櫃檯該機關詳細申辦頁為優先。"
      },
      {
        "id": "ris-online",
        "priority": 2,
        "title": "線上申辦出生登記注意事項",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-registration/app/awf060201/description",
        "checkedAt": "2026-11-30"
      },
      {
        "id": "ris-online-form",
        "priority": 2,
        "title": "線上申辦出生登記",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-registration/app/awf060201/main",
        "checkedAt": "2026-11-30"
      },
      {
        "id": "taichung-convenience",
        "priority": 4,
        "title": "臺中市戶政便民資訊服務",
        "publisher": "臺中市政府民政局",
        "url": "https://www.civil.taichung.gov.tw/",
        "checkedAt": "2026-11-30",
        "note": "作為線上服務及跨機關便民服務的補充入口。"
      }
    ],
    "lastVerified": "2026-11-30"
  },
  "marriage": {
    "id": "marriage",
    "name": "結婚登記",
    "summary": "國內結婚須完成戶政登記才生效；一般由雙方共同申請。",
    "eligibility": {
      "status": "verified",
      "text": "一般由結婚雙方共同申請；民國97年5月22日以前已生效的婚姻，得由一方申請。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "符合國內受理條件者，可至全國任一戶政事務所辦理。"
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "before": "如需指定結婚登記日，可於指定日前 ",
      "highlight": "3",
      "after": " 個辦公日內先辦理；指定日不限辦公日。",
      "text": "如需指定結婚登記日，可於指定日前3個辦公日內先辦理；指定日不限辦公日。"
    },
    "processingTime": {
      "status": "pending",
      "text": "實際作業時間待確認；請向受理戶政事務所洽詢。"
    },
    "fee": {
      "status": "pending",
      "text": "登記規費待查核；證件換發可能另有費用。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "一般國內結婚登記，雙方備妥正本到場辦理。"
    },
    "documents": {
      "general": [
        {
          "id": "marriage-contract",
          "label": "結婚書約正本",
          "note": "須有雙方當事人資料及2位以上證人簽名或蓋章。"
        },
        {
          "id": "marriage-ids",
          "label": "雙方國民身分證、戶口名簿及印章或簽名"
        },
        {
          "id": "marriage-photo",
          "label": "雙方符合規格的相片或數位相片",
          "note": "符合戶政司免繳條件者可免附。"
        }
      ],
      "specialNote": "涉外、海外或大陸地區結婚文件規定不同；請先洽戶政事務所確認。"
    },
    "proxy": {
      "status": "verified",
      "text": "有正當理由並經戶政事務所核准，才可書面委託他人辦理。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "可預約結婚登記；預約不等於完成登記，仍須依預約說明辦理。",
      "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/202301050001?isHandling=True"
    },
    "specialNote": "外籍或境外文件可能須驗證及附中文譯本，個案文件請先洽太平戶政。",
    "sources": [
      {
        "id": "marriage-ris",
        "priority": 2,
        "title": "結婚登記申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/1/383.html",
        "checkedAt": "2026-12-09"
      },
      {
        "id": "marriage-local",
        "priority": 1,
        "title": "太平戶政服務清單（含結婚登記預約）",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-12-07",
        "note": "清單已確認預約服務；太平個別臨櫃詳細頁未確認。"
      }
    ],
    "lastVerified": "2026-12-07"
  },
  "divorce": {
    "id": "divorce",
    "name": "離婚登記",
    "summary": "協議離婚完成戶政登記才生效；法院裁判、調解或和解案件依其法律文件辦理。",
    "eligibility": {
      "status": "verified",
      "text": "協議離婚由雙方共同申請；法院裁判確定、調解或和解成立者，一方可申請。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "國內離婚可至全國任一戶政事務所辦理。"
    },
    "deadline": {
      "status": "verified",
      "label": "申辦期限",
      "before": "法院裁判、調解或和解案件線上申辦，須於確定後 ",
      "highlight": "30",
      "after": " 日內；協議離婚完成戶政登記才生效。",
      "text": "法院裁判、調解或和解案件線上申辦，須於確定後30日內；協議離婚完成戶政登記才生效。"
    },
    "processingTime": {
      "status": "verified",
      "text": "隨到隨辦；仍以文件審核及個案狀況為準。"
    },
    "fee": {
      "status": "pending",
      "text": "登記規費待查核；證件或其他文件費用依實際申請確認。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "依協議離婚或法院裁判、調解等案件，攜帶相應文件辦理。"
    },
    "documents": {
      "general": [
        {
          "id": "divorce-proof",
          "label": "離婚協議書（2位以上證人簽名或蓋章），或法院判決及確定證明／調解或和解筆錄",
          "note": "依案件類型擇一準備，不是每案都要同時備齊。"
        },
        {
          "id": "divorce-books",
          "label": "雙方戶口名簿及國民身分證正本"
        },
        {
          "id": "divorce-signatures",
          "label": "印章或簽名；證件換發所需相片依戶政司規定準備"
        }
      ],
      "specialNote": "國外或大陸地區離婚文件另有驗證規定；未成年子女權利義務安排請一併確認。"
    },
    "proxy": {
      "status": "verified",
      "text": "協議離婚須有正當理由並經戶政事務所核准，才可書面委託；其他案件請依案件文件向戶所確認。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "法院裁判確定、調解或和解成立的離婚登記可依資格線上申辦；協議離婚不適用此線上服務。",
      "url": "https://www.ris.gov.tw/apply-registration/app/awf060240/description"
    },
    "specialNote": "離婚後冠姓者須依規定回復本姓；境外文件請先洽戶政事務所。",
    "sources": [
      {
        "id": "divorce-local",
        "priority": 1,
        "title": "離婚登記臨櫃申辦頁",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020935/387023000A?isHandling=True&isLink=False",
        "checkedAt": "2026-12-06"
      },
      {
        "id": "divorce-ris",
        "priority": 2,
        "title": "離婚登記申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/1/384.html",
        "checkedAt": "2026-12-09"
      }
    ],
    "lastVerified": "2026-12-07"
  },
  "death": {
    "id": "death",
    "name": "死亡登記",
    "summary": "親人死亡後，依死亡證明辦理死亡登記；法院宣告死亡則依裁判文件辦理。",
    "eligibility": {
      "status": "verified",
      "text": "死亡登記由配偶、親屬、戶長、同居人、經理殮葬者或死亡者房屋／土地管理人申請；死亡宣告由聲請人或利害關係人申請。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "可至全國任一戶政事務所辦理。"
    },
    "deadline": {
      "status": "verified",
      "label": "申辦期限",
      "before": "死亡事件發生或死亡事實確定後 ",
      "highlight": "30",
      "after": " 日內辦理。死亡宣告依法院裁判辦理。",
      "text": "死亡事件發生或死亡事實確定後30日內辦理。死亡宣告依法院裁判辦理。"
    },
    "processingTime": {
      "status": "verified",
      "text": "隨到隨辦；死亡證明正本查驗後留存。"
    },
    "fee": {
      "status": "verified",
      "text": "戶口名簿每份30元；配偶換領國民身分證每張50元。其他費用依實際申請確認。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "死亡登記與死亡宣告的證明文件不同，請依案件準備正本。"
    },
    "documents": {
      "general": [
        {
          "id": "death-proof",
          "label": "死亡證明書／相驗屍體證明書，或法院死亡宣告裁判及確定證明正本",
          "note": "依案件類型擇一；正本查驗後留存。"
        },
        {
          "id": "death-deceased-id",
          "label": "死亡者國民身分證及戶口名簿"
        },
        {
          "id": "death-applicant-id",
          "label": "申請人國民身分證及印章或簽名"
        },
        {
          "id": "death-spouse",
          "label": "死亡者有配偶時，備配偶國民身分證及規格相片以辦理換證",
          "note": "僅死亡者有配偶且須換證時適用。"
        },
        {
          "id": "death-proxy",
          "label": "委託辦理時，備委託書及受委託人身分證、印章或簽名",
          "note": "僅委託他人申請時適用。"
        }
      ],
      "specialNote": "國外、大陸地區或其他境外文件須依規定驗證及翻譯；死亡宣告不是一般死亡證明案件。"
    },
    "proxy": {
      "status": "verified",
      "text": "申請人可委託他人辦理，備委託書及受委託人證件；死亡者本人不得再委託。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "在國內死亡且有主管機關死亡通報資料（含法院死亡宣告確定）者，可依戶政司條件線上申辦；並非所有案件都適用。",
      "url": "https://www.ris.gov.tw/apply-registration/app/awf060220/description"
    },
    "specialNote": "境外死亡文件須依文件製作地辦理驗證及翻譯。",
    "sources": [
      {
        "id": "death-local",
        "priority": 1,
        "title": "死亡、死亡宣告登記臨櫃申辦頁",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020939/387023000A?isHandling=True&isLink=False",
        "checkedAt": "2026-12-07"
      },
      {
        "id": "death-ris",
        "priority": 2,
        "title": "死亡、死亡宣告登記申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/1/386.html",
        "checkedAt": "2026-12-09"
      },
      {
        "id": "death-online",
        "priority": 2,
        "title": "線上申辦死亡登記注意事項",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-registration/app/awf060220/description",
        "checkedAt": "2026-12-07"
      }
    ],
    "lastVerified": "2026-12-07"
  },
  "recognition": {
    "id": "recognition",
    "name": "認領登記",
    "summary": "認領是生父與子女間的親子身分登記；一般、法院案件及單方申請所需文件不同。",
    "eligibility": {
      "status": "verified",
      "text": "認領人可申請；認領人未申請時由被認領人申請，兩者均未申請時利害關係人可申請。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "可至全國任一戶政事務所辦理。"
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "before": "法院裁判、調解或和解確定案件線上申辦，須於確定後 ",
      "highlight": "30",
      "after": " 日內；其他案件依個別情形確認。",
      "text": "法院裁判、調解或和解確定案件線上申辦，須於確定後30日內；其他案件依個別情形確認。"
    },
    "processingTime": {
      "status": "pending",
      "text": "作業時間待查核。"
    },
    "fee": {
      "status": "pending",
      "text": "認領登記費用待查核；如另申請證件或戶口名簿可能另計。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "先依一般協同認領、單方認領、法院認領或撫育認領選擇相應證明。"
    },
    "documents": {
      "general": [
        {
          "id": "recognition-consent",
          "label": "一般認領：生父母共同提出認領同意書",
          "note": "一般協同認領案件適用。"
        },
        {
          "id": "recognition-dna",
          "label": "生父單獨辦理：符合戶政司規定的 DNA 親子鑑定證明",
          "note": "僅生父單獨以認領書申請時適用。"
        },
        {
          "id": "recognition-court",
          "label": "法院判決／調解認領文件，或撫育認領證明",
          "note": "依認領成立方式擇備，不是每案都需要。"
        },
        {
          "id": "recognition-id",
          "label": "認領人身分證、印章或簽名及戶口名簿；被認領人戶口名簿及規格相片"
        },
        {
          "id": "recognition-sign",
          "label": "從父姓或約定未成年子女權利義務的約定書",
          "note": "僅同時辦理相關約定時適用。"
        }
      ],
      "specialNote": "依認領方式及個案條件擇備；生母婚姻關係、境外出生或外籍文件可能另需文件。"
    },
    "proxy": {
      "status": "verified",
      "text": "有正當理由並經戶政事務所核准，得書面委託；須備委託書及受委託人證件。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "限法院裁判、調解或和解確定案件；認領人及被認領人須為在臺現有戶籍國人，成年申請人須有自然人憑證，並於案件確定後30日內申請。",
      "url": "https://www.ris.gov.tw/apply-registration/app/awf060205/description"
    },
    "specialNote": "生母婚姻關係可能影響子女身分認定；特殊案件請先洽戶政事務所確認。",
    "sources": [
      {
        "id": "recognition-ris",
        "priority": 2,
        "title": "認領登記申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/1/380.html",
        "checkedAt": "2026-12-09"
      },
      {
        "id": "recognition-online",
        "priority": 2,
        "title": "線上申辦認領登記注意事項",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-registration/app/awf060205/description",
        "checkedAt": "2026-12-07"
      },
      {
        "id": "recognition-local",
        "priority": 1,
        "title": "太平戶政機關篩選服務清單",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-12-06",
        "note": "認領個別詳細申辦頁尚未確認，未以其他區戶所資料替代。"
      }
    ],
    "lastVerified": "2026-12-07"
  },
  "adoption": {
    "id": "adoption",
    "name": "收養登記",
    "summary": "收養須先經法院裁定認可；法院裁定確定後，再向戶政事務所辦理登記。",
    "eligibility": {
      "status": "verified",
      "text": "收養人或被收養人可申請；無上述申請人時，利害關係人可申請。涉外或大陸地區案件另有法院認可程序。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "可至全國任一戶政事務所辦理。"
    },
    "deadline": {
      "status": "verified",
      "label": "申辦期限",
      "before": "我國法院裁定確定後 ",
      "highlight": "30",
      "after": " 日內辦理。",
      "text": "我國法院裁定確定後30日內辦理。"
    },
    "processingTime": {
      "status": "pending",
      "text": "作業時間待查核。"
    },
    "fee": {
      "status": "pending",
      "text": "收養登記費用待查核；證件或戶口名簿等另項申請可能另計。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "一般收養登記以法院裁定確定文件為核心；先確認從姓約定及證件。"
    },
    "documents": {
      "general": [
        {
          "id": "adoption-decree",
          "label": "法院收養裁定書及裁定確定證明書"
        },
        {
          "id": "adoption-ids",
          "label": "申請人國民身分證、印章或簽名"
        },
        {
          "id": "adoption-books",
          "label": "收養人及被收養人戶口名簿、國民身分證及符合規格相片",
          "note": "照片可依戶政司所列免繳條件辦理。"
        },
        {
          "id": "adoption-surname",
          "label": "養子女從姓約定書"
        }
      ],
      "specialNote": "涉外或大陸地區收養另有法院認可及境外文件驗證要求；個案請先洽戶政事務所。"
    },
    "proxy": {
      "status": "verified",
      "text": "可委託他人辦理，須備委託書及受委託人身分證、印章或簽名。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "限法院裁判確定案件；收養人及被收養人須為在臺現有戶籍國人，申請人須為成年人並持自然人憑證，於裁定確定後30日內申請。",
      "url": "https://www.ris.gov.tw/apply-registration/app/awf060261/description"
    },
    "specialNote": "涉外或大陸地區案件另有法院認可及文件驗證要求。",
    "sources": [
      {
        "id": "adoption-ris",
        "priority": 2,
        "title": "收養登記申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/1/381.html",
        "checkedAt": "2026-12-09"
      },
      {
        "id": "adoption-online",
        "priority": 2,
        "title": "線上申辦收養登記注意事項",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-registration/app/awf060261/description",
        "checkedAt": "2026-12-07"
      },
      {
        "id": "adoption-local",
        "priority": 1,
        "title": "太平戶政機關篩選服務清單",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-12-06",
        "note": "收養個別詳細申辦頁尚未確認，未以其他區戶所資料替代。"
      }
    ],
    "lastVerified": "2026-12-07"
  },
  "movein": {
    "id": "movein",
    "name": "遷入登記",
    "compactCard": true,
    "summary": "搬到太平，直接向遷入地戶政事務所辦理；不必先回原戶籍地辦遷出。",
    "eligibility": {
      "status": "verified",
      "text": "本人或戶長可申請；未成年子女依親權及法定代理規定辦理。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "太平區戶政事務所（遷入地），臨櫃辦理。"
    },
    "deadline": {
      "status": "verified",
      "label": "申辦期限",
      "parts": [
        {
          "text": "由其他鄉鎮市區遷入達 "
        },
        {
          "highlight": "3 個月",
          "after": "以上，應辦理遷入登記。"
        }
      ],
      "supplement": "部分案件的期限另涉及「3 個月又 30 日」；起算及適用請向戶政事務所確認，並須有實際居住事實。"
    },
    "processingTime": {
      "status": "verified",
      "text": "隨到隨辦。"
    },
    "fee": {
      "status": "pending",
      "text": "登記規費待查核；證件或戶口名簿費用依實際申請確認。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "另立一戶時，須備符合規定的單獨立戶證明。"
    },
    "documents": {
      "general": [
        {
          "id": "movein-old-book",
          "label": "原戶籍地戶口名簿正本"
        },
        {
          "id": "movein-new-book",
          "label": "遷入地戶口名簿正本",
          "note": "遷入他人戶內時，須附該戶戶口名簿。"
        },
        {
          "id": "movein-person-id",
          "label": "遷入者國民身分證、印章或簽名",
          "note": "換領身分證的相片依戶政司規定；符合免附條件者除外。"
        },
        {
          "id": "movein-applicant-id",
          "label": "申請人國民身分證及印章或簽名"
        },
        {
          "id": "movein-proxy",
          "label": "委託辦理時的委託書及受託人國民身分證、印章或簽名",
          "note": "僅委託他人時適用；遷入者相片依規定準備。"
        },
        {
          "id": "movein-house-proof",
          "label": "另立一戶時的單獨立戶證明",
          "note": "依房屋權屬、租賃關係及居住事實，準備適用的證明文件；詳見戶政司說明。"
        },
        {
          "id": "movein-minor-consent",
          "label": "父或母單獨為未成年子女申辦時，另一方同意書",
          "note": "依親權及法定代理情形適用。"
        }
      ],
      "specialNote": "未成年子女遷徙須依其法定代理及戶長情形辦理；如涉及父母離婚、親權安排或另立一戶，請先洽戶政事務所核對文件。"
    },
    "proxy": {
      "status": "verified",
      "text": "可委託；備委託書及受託人身分證、印章或簽名。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "國內遷入線上申辦尚待確認；目前請臨櫃辦理。"
    },
    "specialNote": "未成年子女、另立一戶或居住證明有疑問時，洽太平戶政 04-2393-6767。",
    "sources": [
      {
        "id": "move-list",
        "title": "太平戶政服務清單（第 2 頁）",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-12-11",
        "note": "以 Lv1Dept=387020000A、Lv2Dept=387023000A 篩選；清單列有一般遷入及住址變更、分合戶服務。"
      },
      {
        "id": "movein-local",
        "title": "一般遷入登記臨櫃申辦頁",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020944/387023000A?isHandling=True&isLink=False",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "movein-ris",
        "title": "遷入登記申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/4/394.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "movein-proof-ris",
        "title": "遷入單獨成立一戶應備證明（常見問答 Q06）",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/8/7/1/158_Q06.html",
        "checkedAt": "2026-12-11"
      }
    ],
    "lastVerified": "2026-12-11"
  },
  "moveout": {
    "id": "moveout",
    "name": "遷出／遷入登記",
    "compactCard": true,
    "summary": "國內搬家向新地址戶所辦理遷入；出境遷出是另一種登記。",
    "eligibility": {
      "status": "verified",
      "text": "國內搬家按遷入地辦理；出境案件依實際出境情形申請。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "國內搬家：遷入地戶所。出境遷出：戶籍地戶所。"
    },
    "deadline": {
      "status": "verified",
      "label": "申辦期限",
      "parts": [
        {
          "text": "國內遷入達 "
        },
        {
          "highlight": "3 個月",
          "after": "以上應辦理；出境 "
        },
        {
          "highlight": "2 年",
          "after": "以上應辦理遷出登記。"
        }
      ]
    },
    "processingTime": {
      "status": "pending",
      "text": "出境遷出作業時間待查核。"
    },
    "fee": {
      "status": "pending",
      "text": "登記規費待查核；其他證件費用依實際申請確認。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "國內遷入請備原戶口名簿；出境遷出依戶籍地戶所規定備件。"
    },
    "documents": {
      "general": [
        {
          "id": "moveout-book",
          "label": "當事人原戶籍地戶口名簿正本",
          "note": "國內遷入另備遷入地戶口名簿；出境遷出依戶籍地戶所辦理。"
        },
        {
          "id": "moveout-person-id",
          "label": "遷徙者國民身分證、印章或簽名",
          "note": "國內遷入換證及相片依戶政司規定。"
        },
        {
          "id": "moveout-applicant-id",
          "label": "申請人國民身分證及印章或簽名"
        },
        {
          "id": "moveout-proxy",
          "label": "委託辦理時的委託書及受託人證件、印章或簽名",
          "note": "依案件類型及適用規定準備。"
        },
        {
          "id": "moveout-minor-consent",
          "label": "父或母單獨為未成年子女辦理時，另一方同意書",
          "note": "未成年人的申請人資格依案件類型確認。"
        },
        {
          "id": "moveout-house-proof",
          "label": "國內遷入另立一戶時的單獨立戶證明",
          "note": "依遷入地址及居住情況適用。"
        }
      ],
      "specialNote": "國內遷徙與出境遷出不可混為一談。未成年子女案件及境外文件可能另有要求，請依個案洽戶政事務所。"
    },
    "proxy": {
      "status": "verified",
      "text": "可依案件規定委託，備委託書及受託人證件；未成年人另依親權及法定代理規定辦理。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "僅出境遷出可依資格線上申辦；不適用國內搬家。",
      "url": "https://www.ris.gov.tw/apply-registration/app/awf060274/description"
    },
    "specialNote": "出境遷出與國內遷徙的資格及文件不同，請勿混用。",
    "sources": [
      {
        "id": "move-list-out",
        "title": "太平戶政服務清單（遷入及相關臨櫃項目）",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "moveout-domestic-ris",
        "title": "遷入登記申辦須知（國內搬遷）",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/4/394.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "moveout-abroad-ris",
        "title": "出境遷出登記申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/4/703.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "moveout-online-ris",
        "title": "線上申辦出境遷出注意事項",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-registration/app/awf060274/description",
        "checkedAt": "2026-12-11"
      }
    ],
    "lastVerified": "2026-12-11"
  },
  "address": {
    "id": "address",
    "name": "住址變更登記",
    "compactCard": true,
    "summary": "在太平區內搬家辦住址變更；搬到其他行政區則辦遷入。",
    "eligibility": {
      "status": "verified",
      "text": "適用於同一鄉鎮市區內實際變更住址。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "戶籍地戶政事務所；太平區內可至太平戶政辦理。"
    },
    "deadline": {
      "status": "verified",
      "label": "申辦期限",
      "parts": [
        {
          "text": "同一鄉鎮市區內變更住址達 "
        },
        {
          "highlight": "3 個月",
          "after": "以上，應辦理住址變更。"
        }
      ],
      "supplement": "搬到其他鄉鎮市區，改辦遷入登記；須有實際居住事實。"
    },
    "processingTime": {
      "status": "pending",
      "text": "作業時間待查核。"
    },
    "fee": {
      "status": "pending",
      "text": "登記規費待查核；換領證件費用依實際申請確認。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "變更至他人戶內時，另附該戶戶口名簿；另立新戶須備相關證明。"
    },
    "documents": {
      "general": [
        {
          "id": "address-old-book",
          "label": "原戶籍地戶口名簿正本"
        },
        {
          "id": "address-new-book",
          "label": "遷入地戶口名簿正本",
          "note": "住址變更至他人戶內時，須附該戶戶口名簿。"
        },
        {
          "id": "address-mover-id",
          "label": "住址變更者國民身分證、印章或簽名",
          "note": "換證相片依戶政司規定；符合免附條件者除外。"
        },
        {
          "id": "address-applicant-id",
          "label": "申請人國民身分證及印章或簽名"
        },
        {
          "id": "address-house-proof",
          "label": "另立新戶時的單獨立戶證明文件",
          "note": "依房屋權屬、租賃及實際居住情形準備。"
        },
        {
          "id": "address-minor-consent",
          "label": "父或母單獨為未成年子女申辦時，另一方同意書",
          "note": "依親權及法定代理情形適用。"
        },
        {
          "id": "address-proxy",
          "label": "委託辦理時的委託書及受託人證件",
          "note": "受託人國民身分證、印章或簽名；被委託人相片依規定。"
        }
      ],
      "specialNote": "太平區內搬家是住址變更；搬到其他鄉鎮市區是遷徙登記。無實際居住事實不得不實申請。"
    },
    "proxy": {
      "status": "verified",
      "text": "可委託辦理；備委託書及受託人身分證、印章或簽名。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "本項線上申辦尚待確認；目前請臨櫃辦理。"
    },
    "specialNote": "另立新戶或未成年子女案件，文件依個案條件不同。",
    "sources": [
      {
        "id": "address-list",
        "title": "太平戶政服務清單（第 2 頁）",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-12-11",
        "note": "清單列有「住址變更、分(合)戶登記」臨櫃項目；詳細頁網址未保留機關代碼，內容以全國規定交叉核對。"
      },
      {
        "id": "address-local-detail",
        "title": "住址變更、分(合)戶登記臨櫃申辦頁",
        "publisher": "臺中市政府服務 e 櫃檯",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020946?isHandling=True&isLink=False",
        "checkedAt": "2026-12-11",
        "note": "由太平戶政篩選清單中的相符服務項目進入；詳細頁本身未標示承辦機關代碼。"
      },
      {
        "id": "address-ris",
        "title": "住址變更登記申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/4/395.html",
        "checkedAt": "2026-12-11"
      }
    ],
    "lastVerified": "2026-12-11"
  },
  "separate": {
    "id": "separate",
    "name": "分戶／合戶登記",
    "compactCard": true,
    "summary": "同一地址另立新戶是分戶；不同戶籍合併為一戶是合戶。",
    "eligibility": {
      "status": "verified",
      "text": "本人、戶長或符合條件的利害關係人可申請；未成年人依規定由法定代理人或相關戶長辦理。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "戶籍地戶政事務所；太平區案件可至太平戶政辦理。"
    },
    "deadline": {
      "status": "pending",
      "label": "重要提醒",
      "text": "夫妻及未成年子女不得在同一地址分為兩戶；未成年人不得單獨立戶。"
    },
    "processingTime": {
      "status": "pending",
      "text": "辦理時間待查核。"
    },
    "fee": {
      "status": "pending",
      "text": "登記規費待查核；其他證件費用依實際申請確認。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "分戶與合戶文件不同，請依案件類型準備下方對應項目。"
    },
    "documents": {
      "general": [
        {
          "id": "separate-split-book-id",
          "label": "【分戶】分戶者戶口名簿、國民身分證及印章或簽名"
        },
        {
          "id": "separate-split-proof",
          "label": "【分戶】單獨立戶房屋證明文件",
          "note": "依房屋權屬、租賃關係及實際居住情形準備；未成年子女不得單獨立戶。"
        },
        {
          "id": "separate-merge-book-id",
          "label": "【合戶】合戶者戶口名簿、國民身分證及印章或簽名"
        },
        {
          "id": "separate-applicant-id",
          "label": "申請人國民身分證及印章或簽名"
        },
        {
          "id": "separate-minor-consent",
          "label": "父或母單獨為未成年子女辦理時，另一方同意書",
          "note": "分戶、合戶均依個案適用；未成年案件請先核對親權及法定代理關係。"
        },
        {
          "id": "separate-proxy",
          "label": "委託辦理時的委託書及受託人國民身分證、印章或簽名",
          "note": "委託文件依規定備妥。"
        }
      ],
      "specialNote": "夫妻及未成年子女不得在同一地址分為兩戶；未成年子女不得單獨立戶。父或母單獨申辦未成年子女案件，依規定須備另一方同意書。"
    },
    "proxy": {
      "status": "verified",
      "text": "可依規定委託；備委託書及受託人身分證、印章或簽名。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "本項線上申辦尚待確認；請臨櫃辦理。"
    },
    "specialNote": "租屋另立一戶須符合單獨立戶證明規定；清單以【分戶】及【合戶】標示。",
    "sources": [
      {
        "id": "separate-list",
        "title": "太平戶政服務清單（住址變更、分合戶）",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "separate-local-detail",
        "title": "住址變更、分(合)戶登記臨櫃申辦頁",
        "publisher": "臺中市政府服務 e 櫃檯",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020946?isHandling=True&isLink=False",
        "checkedAt": "2026-12-11",
        "note": "此詳細頁未標示承辦機關代碼；服務對應由太平戶政篩選清單建立。"
      },
      {
        "id": "separate-ris",
        "title": "分（合）戶登記申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/4/396.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "separate-proof-ris",
        "title": "遷入單獨成立一戶應備證明（常見問答 Q06）",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/8/7/1/158_Q06.html",
        "checkedAt": "2026-12-11"
      }
    ],
    "lastVerified": "2026-12-11"
  },
  "minor": {
    "id": "minor",
    "name": "未成年子女戶籍",
    "compactCard": true,
    "summary": "未成年子女遷戶籍，須依親權、法定代理及戶長規定辦理。",
    "eligibility": {
      "status": "verified",
      "text": "由法定代理人，或依規定由遷出、遷入地雙方戶長辦理；父或母單獨申請須附另一方同意書。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "國內遷入向遷入地戶政事務所辦理；遷入太平可至太平戶政。"
    },
    "deadline": {
      "status": "verified",
      "label": "申辦期限及提醒",
      "parts": [
        {
          "text": "由其他鄉鎮市區遷入達 "
        },
        {
          "highlight": "3 個月",
          "after": "以上，應辦理遷入登記。"
        }
      ],
      "supplement": "遷入祖父母戶籍仍須符合親權及法定代理規定，祖父母同意不代表必然符合。"
    },
    "processingTime": {
      "status": "pending",
      "text": "個案審查時間待查核。"
    },
    "fee": {
      "status": "pending",
      "text": "登記規費待查核；換領證件費用依實際申請確認。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "請依子女現戶籍及親權安排準備文件；父母離婚或親權安排不同時，文件須按個案核對。"
    },
    "documents": {
      "general": [
        {
          "id": "minor-old-book",
          "label": "子女原戶籍地戶口名簿正本"
        },
        {
          "id": "minor-destination-book",
          "label": "預定遷入戶的戶口名簿正本"
        },
        {
          "id": "minor-child-id",
          "label": "子女國民身分證（如已領有）及印章或簽名",
          "note": "未滿 14 歲且未領身分證者，依規定免附身分證及相片。"
        },
        {
          "id": "minor-parent-id",
          "label": "申請法定代理人國民身分證及印章或簽名"
        },
        {
          "id": "minor-consent",
          "label": "父或母單獨申辦時，另一方同意書"
        },
        {
          "id": "minor-proxy",
          "label": "委託辦理時的委託書及受託人證件",
          "note": "未成年人案件的申請資格仍須符合規定。"
        },
        {
          "id": "minor-parental-proof",
          "label": "涉及離婚、親權或監護安排時的相關證明文件",
          "note": "文件依裁判、協議及個案狀況由戶政事務所確認。"
        }
      ],
      "specialNote": "父母離婚、親權行使負擔或監護安排不同時，請先洽戶政事務所；不要只依祖父母同意自行判斷能否遷入。"
    },
    "proxy": {
      "status": "pending",
      "text": "委託資格依親權及法定代理情形判定，尚待個案確認。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "尚未確認適用本項情境的線上申辦服務。"
    },
    "specialNote": "父母離婚、親權或監護安排不同時，請先洽戶政事務所（04-2393-6767）。",
    "sources": [
      {
        "id": "minor-movein-ris",
        "title": "遷入登記申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/4/394.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "minor-separate-ris",
        "title": "分（合）戶登記申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/4/396.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "minor-consent-ris",
        "title": "線上填寫委託書或共同監護人同意書注意事項",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-registration/app/awf0602W1/description",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "minor-local-list",
        "title": "太平戶政服務清單（遷入及住址變更、分合戶）",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-12-11"
      }
    ],
    "lastVerified": "2026-12-11"
  },
  "renter": {
    "id": "renter",
    "name": "租屋與戶籍",
    "compactCard": true,
    "summary": "租屋設籍與房客搬離後戶籍未遷出，是兩種不同案件。",
    "eligibility": {
      "status": "verified",
      "text": "實際搬入後申請遷入；另立一戶須符合房屋及居住證明條件。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "租屋地遷入地戶所；戶籍未遷出問題向戶籍地戶所申請。"
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "parts": [
        {
          "text": "由其他鄉鎮市區遷入達 "
        },
        {
          "highlight": "3 個月",
          "after": "以上，應辦理遷入登記。"
        }
      ],
      "supplement": "屋主不能自行刪除房客戶籍；全戶遷離與戶內人口遷入他戶，處理程序不同。"
    },
    "processingTime": {
      "status": "pending",
      "text": "全戶暫遷涉及查證及通知，處理時間待個案確認。"
    },
    "fee": {
      "status": "pending",
      "text": "登記規費待查核；其他證件費用依實際申請確認。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "遷入他人戶內時附該戶戶口名簿；另立一戶依租賃與居住證明準備。"
    },
    "documents": {
      "general": [
        {
          "id": "renter-old-book",
          "label": "原戶籍地戶口名簿正本"
        },
        {
          "id": "renter-destination-book",
          "label": "遷入地戶口名簿正本",
          "note": "遷入房東或他人戶內時，附該戶戶口名簿。"
        },
        {
          "id": "renter-id",
          "label": "申請人及遷入者國民身分證、印章或簽名"
        },
        {
          "id": "renter-lease",
          "label": "租賃契約及居住或房屋證明（依案件適用）",
          "note": "另立一戶時，公證租約及未公證租約所需佐證不同；並非每種租屋情形都可只憑租約另立一戶。"
        },
        {
          "id": "renter-owner-proof",
          "label": "未公證租約申請單獨立戶時，依規定檢附適用的所有權證明",
          "note": "戶政司列有房屋權狀、最近一期已完稅房屋稅單、近 6 個月買賣契約等可用文件；個案依租賃關係確認。"
        },
        {
          "id": "renter-proxy",
          "label": "委託辦理時的委託書及受託人證件",
          "note": "遷入案件依一般委託規定。"
        }
      ],
      "specialNote": "房客全戶已遷離、去向不明且無法催告時，屋主可提出申請，由戶政事務所查證、通知並依法辦理全戶暫遷；若房客只是遷入他人戶內，應依能否查知現住地址等情況處理，並非屋主申請後立即遷出。"
    },
    "proxy": {
      "status": "verified",
      "text": "遷入可依規定委託；屋主申請全戶暫遷須符合該項申請資格。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "符合資格的全戶遷離案件可線上申請暫遷至戶所；不是屋主自行刪除戶籍。",
      "url": "https://www.ris.gov.tw/apply-registration/app/awf06027A/description"
    },
    "specialNote": "全戶遷離由戶所查證、通知並依法處理，不會因屋主申請就立即遷出。",
    "sources": [
      {
        "id": "renter-proof-ris",
        "title": "遷入單獨成立一戶應備證明（常見問答 Q06）",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/8/7/1/158_Q06.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "renter-moved-ris",
        "title": "承租人搬走但戶籍未遷出（常見問答 Q04）",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/8/7/1/158_Q04.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "renter-taiping",
        "title": "太平戶政逕遷戶所申請服務",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020553/387023000A?isHandling=True&isLink=False",
        "checkedAt": "2026-12-11",
        "note": "說明屋主申請後的現地查證、通知及法定催告程序；並非立即將戶籍遷出。"
      },
      {
        "id": "renter-movein-ris",
        "title": "遷入登記申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/4/394.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "renter-online-ris",
        "title": "線上申辦全戶戶籍暫遷注意事項",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-registration/app/awf06027A/description",
        "checkedAt": "2026-12-11"
      }
    ],
    "lastVerified": "2026-12-11"
  },
  "idfirst": {
    "id": "idfirst",
    "name": "國民身分證初領",
    "compactCard": true,
    "summary": "第一次申請國民身分證；初設戶籍時同時申領，受理地點另有規定。",
    "eligibility": {
      "status": "verified",
      "text": "年滿14歲本人親辦；未滿14歲由法定代理人辦理，當事人須到場核對人貌。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "一般初領可至全國任一戶政事務所；初設戶籍同時申領，向戶籍地戶所辦理。"
    },
    "deadline": {
      "status": "verified",
      "label": "申請提醒",
      "parts": [
        {
          "text": "未滿 "
        },
        {
          "highlight": "14 歲",
          "after": "由法定代理人申請；相片依檔存及核對規定可能免重新繳交。"
        }
      ]
    },
    "processingTime": {
      "status": "verified",
      "text": "隨到隨辦。"
    },
    "fee": {
      "status": "verified",
      "text": "每張新臺幣50元。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "年滿14歲本人申請；未滿14歲依規定由法定代理人辦理，申請人及當事人文件依年齡準備。"
    },
    "documents": {
      "general": [
        {
          "id": "idfirst-applicant-id",
          "label": "戶口名簿正本或貼有照片的身分證明文件"
        },
        {
          "id": "idfirst-photo",
          "label": "近2年符合規格的相片1張或數位相片",
          "note": "近2年檔存相片經戶所核對人貌相符者，得免重新繳交。"
        },
        {
          "id": "idfirst-signature",
          "label": "本人印章或簽名"
        },
        {
          "id": "idfirst-minor-guardian",
          "label": "未滿14歲：法定代理人身分證及印章或簽名",
          "note": "當事人須親自到場核對人貌；法定代理人無法共同辦理時，依規定備妥同意文件。"
        }
      ]
    },
    "proxy": {
      "status": "verified",
      "text": "年滿14歲須本人親辦；未滿14歲由法定代理人辦理，或依規定委託直系血親尊親屬代辦。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "初領登記須至戶政事務所辦理；數位相片可依戶政司影像上傳服務處理，這不等於完成初領申請。"
    },
    "specialNote": "初設戶籍登記同時申領者，應向戶籍地戶政事務所申請。相片是否可沿用由戶政事務所依檔案及人貌核對。",
    "sources": [
      {
        "id": "id-taiping-list",
        "title": "太平戶政服務清單第2頁－國民身分證",
        "publisher": "臺中市政府服務 e 櫃檯",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-12-11",
        "note": "以 Lv1Dept=387020000A、Lv2Dept=387023000A 篩選；第2頁列出國民身分證臨櫃服務。"
      },
      {
        "id": "id-taiping-detail",
        "title": "太平戶政國民身分證申辦詳細頁",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020952?isHandling=True&isLink=False",
        "checkedAt": "2026-12-11",
        "note": "由太平戶政篩選清單的國民身分證項目點入；列有受理地點、文件、規費及隨到隨辦。"
      },
      {
        "id": "id-ris",
        "title": "請領（初補換）國民身分證申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/5/388.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "id-fees",
        "title": "太平戶政戶政規費一覽表",
        "publisher": "臺中市太平區戶政事務所",
        "url": "https://www.htaiping.taichung.gov.tw/1520715/1520757/1520758/1520761/1578504/post",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "id-photo-upload",
        "title": "國民身分證影像上傳服務",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/app/portal/765",
        "checkedAt": "2026-12-11"
      }
    ],
    "lastVerified": "2026-12-11"
  },
  "idlost": {
    "id": "idlost",
    "name": "國民身分證補領",
    "compactCard": true,
    "summary": "身分證遺失可先掛失，再依規定至戶政事務所補領。",
    "eligibility": {
      "status": "verified",
      "text": "年滿14歲本人親辦；未滿14歲由法定代理人辦理，當事人須到場核對人貌。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "全國任一戶政事務所均可辦理補領。"
    },
    "deadline": {
      "status": "verified",
      "label": "申請提醒",
      "parts": [
        {
          "text": "未滿 "
        },
        {
          "highlight": "14 歲",
          "after": "由法定代理人辦理；掛失後仍須另辦補領。"
        }
      ]
    },
    "processingTime": {
      "status": "verified",
      "text": "隨到隨辦。"
    },
    "fee": {
      "status": "verified",
      "text": "每張新臺幣200元。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "補領須至戶政事務所申請；可先透過戶政司掛失服務通報遺失。"
    },
    "documents": {
      "general": [
        {
          "id": "idlost-applicant-id",
          "label": "戶口名簿正本或貼有照片的身分證明文件"
        },
        {
          "id": "idlost-photo",
          "label": "近2年符合規格的相片1張或數位相片",
          "note": "近2年檔存相片經戶所核對人貌相符者，得免重新繳交。"
        },
        {
          "id": "idlost-signature",
          "label": "本人印章或簽名"
        },
        {
          "id": "idlost-minor-guardian",
          "label": "未滿14歲：法定代理人身分證及印章或簽名",
          "note": "當事人須到場核對人貌；代理文件依實際親權及法定代理情形準備。"
        }
      ]
    },
    "proxy": {
      "status": "verified",
      "text": "年滿14歲本人辦理；未滿14歲依規定由法定代理人辦理。補領與掛失為不同程序。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "可使用戶政司24小時線上服務辦理掛失；掛失不等於補領，補領仍須至戶政事務所。",
      "url": "https://www.ris.gov.tw/apply-idCardChange/app/aw070402/main"
    },
    "specialNote": "遺失後請儘速掛失。戶政司說明，掛失紀錄供外界查證；遺失證件於補領新證後始失其效力。",
    "sources": [
      {
        "id": "id-taiping-list",
        "title": "太平戶政服務清單第2頁－國民身分證",
        "publisher": "臺中市政府服務 e 櫃檯",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "id-taiping-detail",
        "title": "太平戶政國民身分證申辦詳細頁",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020952?isHandling=True&isLink=False",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "id-ris",
        "title": "請領（初補換）國民身分證申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/5/388.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "id-loss-faq",
        "title": "國民身分證遺失如何掛失－常見問答 Q12",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/8/7/1/158_Q012.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "id-loss-online",
        "title": "國民身分證掛失暨撤銷掛失（免自然人憑證）",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-idCardChange/app/aw070402/main",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "id-fees",
        "title": "太平戶政戶政規費一覽表",
        "publisher": "臺中市太平區戶政事務所",
        "url": "https://www.htaiping.taichung.gov.tw/1520715/1520757/1520758/1520761/1578504/post",
        "checkedAt": "2026-12-11"
      }
    ],
    "lastVerified": "2026-12-11"
  },
  "idchange": {
    "id": "idchange",
    "name": "國民身分證換領",
    "compactCard": true,
    "summary": "身分證毀損、換照片或戶籍登記事項變更時，依換領原因辦理。",
    "eligibility": {
      "status": "verified",
      "text": "本人申請或依規定書面委託；更換相片及部分特殊情形須本人親辦。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "一般毀損可至全國任一戶所；因戶籍登記內容變更換證，向辦理該登記的戶所申請。"
    },
    "deadline": {
      "status": "verified",
      "label": "申請提醒",
      "text": "換領受理地點及是否須本人到場，依換領原因判定。"
    },
    "processingTime": {
      "status": "verified",
      "text": "隨到隨辦。"
    },
    "fee": {
      "status": "verified",
      "text": "一般換領每張新臺幣50元；特殊免收情形依個案規定確認。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "依換領原因準備原證及相片；是否可委託與受理地點不同，請先核對個案類型。"
    },
    "documents": {
      "general": [
        {
          "id": "idchange-old-card",
          "label": "原國民身分證"
        },
        {
          "id": "idchange-photo",
          "label": "近2年符合規格的相片1張或數位相片（依案件適用）",
          "note": "符合戶政司檔存相片及本人到場核對等免附條件者，得免重新繳交。"
        },
        {
          "id": "idchange-signature",
          "label": "本人印章或簽名"
        },
        {
          "id": "idchange-proxy",
          "label": "委託辦理：委託書及受託人身分證、印章或簽名",
          "note": "更換相片及法規指定情形須本人親辦。"
        },
        {
          "id": "idchange-minor",
          "label": "未成年人：法定代理人身分證及相關同意文件（依案件適用）"
        }
      ]
    },
    "proxy": {
      "status": "verified",
      "text": "一般換領得由本人或書面委託辦理；更換相片者須本人親辦，部分特殊案件亦有本人到場要求。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "目前未確認有適用一般換領案件的全程線上申辦；請依換領原因至受理戶所辦理。"
    },
    "specialNote": "因戶籍登記異動換證，應向辦理該項登記的戶政事務所申請；毀損、污損或更換相片的本人到場規則依戶政司規定。",
    "sources": [
      {
        "id": "id-taiping-list",
        "title": "太平戶政服務清單第2頁－國民身分證",
        "publisher": "臺中市政府服務 e 櫃檯",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "id-taiping-detail",
        "title": "太平戶政國民身分證申辦詳細頁",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020952?isHandling=True&isLink=False",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "id-ris",
        "title": "請領（初補換）國民身分證申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/5/388.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "id-fees",
        "title": "太平戶政戶政規費一覽表",
        "publisher": "臺中市太平區戶政事務所",
        "url": "https://www.htaiping.taichung.gov.tw/1520715/1520757/1520761/1578504/post",
        "checkedAt": "2026-12-11"
      }
    ],
    "lastVerified": "2026-12-11"
  },
  "name": {
    "id": "name",
    "name": "姓名變更登記",
    "compactCard": true,
    "summary": "依姓名條例所列事由，辦理改姓、改名、更改姓名或更正本名。",
    "eligibility": {
      "status": "verified",
      "text": "須符合姓名條例事由；成年由本人申請，未成年人由法定代理人申請，單方辦理須附他方同意書。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "一般案件可至全國任一戶政事務所；撤銷原姓名變更，向原辦理戶所申請。"
    },
    "deadline": {
      "status": "verified",
      "label": "重要提醒",
      "parts": [
        {
          "text": "以「字義粗俗不雅、音譯過長或特殊原因」申請改名，最多 "
        },
        {
          "highlight": "3 次",
          "after": "；其他事由依姓名條例分別判斷。"
        }
      ]
    },
    "processingTime": {
      "status": "verified",
      "text": "隨到隨辦，不含查證時間。"
    },
    "fee": {
      "status": "pending",
      "text": "姓名登記本身規費待查核；如同時換發身分證，每張50元。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "臨櫃辦理；依改姓、改名或更改姓名事由提出相應證明。"
    },
    "documents": {
      "general": [
        {
          "id": "name-applicant-id",
          "label": "申請人國民身分證、印章或簽名"
        },
        {
          "id": "name-household-book",
          "label": "當事人戶口名簿及國民身分證（未領證者免附）"
        },
        {
          "id": "name-reason-proof",
          "label": "符合申請事由的證明文件",
          "note": "例如同名、親屬關係、改名事由或法定身分變更證明；依申請原因擇備，不是每項都要檢附。"
        },
        {
          "id": "name-photo",
          "label": "涉及換發身分證時的相片或數位相片",
          "note": "依身分證相片規格及檔存照片免附條件辦理。"
        },
        {
          "id": "name-minor-consent",
          "label": "未成年人：法定代理人文件；單方申請時附他方同意書"
        }
      ]
    },
    "proxy": {
      "status": "pending",
      "text": "未成年人由法定代理人申請；一般成年人委託資格及文件依個案與官方規定確認。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "目前臨櫃申辦；一般姓名變更全程線上申辦尚待確認。"
    },
    "specialNote": "姓名變更依事由及法定次數限制；14歲以上申請者另依規定查核不得申請情形。原住民族傳統姓名及未成年人案件適用規定不同。",
    "sources": [
      {
        "id": "name-taiping-list",
        "title": "太平戶政服務清單第3頁－改姓、改名、更改姓名或更正本名",
        "publisher": "臺中市政府服務 e 櫃檯",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=3&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-12-11",
        "note": "同一篩選條件；第3頁第4項，清單顯示臨櫃辦理。"
      },
      {
        "id": "name-taiping-detail",
        "title": "改姓、改名、更改姓名或更正本名申辦詳細頁",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政清單項目",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020953?isHandling=True&isLink=False",
        "checkedAt": "2026-12-11",
        "note": "由太平戶政篩選清單第3頁項目點入；詳細頁更新日期2026/03/18。"
      },
      {
        "id": "name-ris-faq",
        "title": "改名規定及應備證件－戶政司常見問答 Q02",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/8/7/1/158_Q02.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "name-law",
        "title": "姓名條例及相關法規",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/1/95.html",
        "checkedAt": "2026-12-11"
      }
    ],
    "lastVerified": "2026-12-11"
  },
  "correction": {
    "id": "correction",
    "name": "戶籍資料更正",
    "compactCard": true,
    "summary": "原戶籍登載確有錯誤時，提出證明文件申請更正；原資料正確而想改名，應辦姓名變更。",
    "eligibility": {
      "status": "verified",
      "text": "本人申請；本人不能或不申請時，得由原申請人或利害關係人依規定申請。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "原則向現戶籍地戶政事務所申請。"
    },
    "deadline": {
      "status": "verified",
      "label": "重要提醒",
      "text": "更正須證明原登載錯誤；證明種類依更正項目及原因判斷，並非每案都適用同一文件。"
    },
    "processingTime": {
      "status": "pending",
      "text": "待查核；戶政司申辦須知未列一般作業天數。"
    },
    "fee": {
      "status": "pending",
      "text": "待查核；目前核對的戶政司申辦須知未列本項規費。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "依更正項目提出足以證明錯誤的原始資料或正式證明文件。"
    },
    "documents": {
      "general": [
        {
          "id": "correction-applicant-id",
          "label": "申請人國民身分證及印章或簽名"
        },
        {
          "id": "correction-subject-docs",
          "label": "當事人國民身分證及戶口名簿",
          "note": "以利害關係人申請者，依規定得免附戶口名簿。"
        },
        {
          "id": "correction-proof",
          "label": "足以證明登載錯誤的文件",
          "note": "依案件可能採原始戶籍資料、原始身分證、學校或出生證明、法院文件等；按更正原因擇備。"
        },
        {
          "id": "correction-interest",
          "label": "利害關係人申請：利害關係證明文件"
        },
        {
          "id": "correction-proxy",
          "label": "委託辦理：委託書及受託人身分證、印章或簽名"
        }
      ]
    },
    "proxy": {
      "status": "verified",
      "text": "可委託他人辦理，依規定檢附委託書及受託人證件。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "本項全程線上申辦尚待確認；請向戶籍地戶政事務所申請。"
    },
    "specialNote": "涉及出生年月日、姓名或親子關係等特殊項目，文件及受理規則可能不同，請先洽戶政事務所確認。",
    "sources": [
      {
        "id": "correction-ris",
        "title": "更正登記申辦須知",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/6/393.html",
        "checkedAt": "2026-12-11"
      },
      {
        "id": "correction-taiping-list",
        "title": "太平戶政服務清單第3頁－姓名相關綜合服務（非一般戶籍資料更正）",
        "publisher": "臺中市政府服務 e 櫃檯",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=3&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A",
        "checkedAt": "2026-12-11",
        "note": "清單列有姓名變更／更正本名綜合服務，未將其視為一般戶籍資料更正的個別申辦規定。"
      }
    ],
    "lastVerified": "2026-12-11"
  },
  "transcript": {
    "id": "transcript",
    "name": "中文戶籍謄本",
    "compactCard": true,
    "summary": "用於證明戶籍登記內容；可依資格申請個人或全戶資料。",
    "eligibility": {
      "status": "verified",
      "text": "本人、依法具有利害關係者或受委託人可申請；利害關係須提出證明，核發範圍限相關部分。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "全國任一戶政事務所。"
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "無一般申請期限；全戶資料仍須符合申請資格及法令規定。"
    },
    "processingTime": {
      "status": "pending",
      "text": "作業時間待查核。"
    },
    "fee": {
      "status": "verified",
      "text": "中文戶籍謄本每張15元；戶籍檔案原始資料影本每張10元。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "依申請人身分準備證件；利害關係案件須附證明。"
    },
    "documents": {
      "general": [
        {
          "id": "transcript-applicant-id",
          "label": "申請人身分證明文件正本"
        },
        {
          "id": "transcript-interest-proof",
          "label": "利害關係證明文件正本",
          "note": "利害關係人申請時適用；僅提供相關資料。"
        },
        {
          "id": "transcript-proxy",
          "label": "委託書及受委託人身分證明文件正本",
          "note": "委託申請時適用；受託人應提出委託人出具的委託書。"
        }
      ],
      "specialNote": "可申請個人或全戶資料，實際核發內容依申請資格及法令審核。"
    },
    "proxy": {
      "status": "verified",
      "text": "可書面委託；備委託書及受託人身分證明文件正本。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "符合資格者可線上申請現戶全戶紙本謄本；須使用自然人憑證，利害關係案件依規定提出證明。",
      "url": "https://www.ris.gov.tw/apply-householdRegistrationApply/app/aw071702/main"
    },
    "specialNote": "利害關係人僅能取得與其利害相關的資料；不是任何親屬都能代為申請。",
    "sources": [
      {
        "id": "docs-transcript-ris",
        "priority": 2,
        "title": "請領（閱覽）戶籍謄本及戶籍檔案原始資料",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/5/390.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "docs-transcript-online",
        "priority": 2,
        "title": "現戶全戶紙本戶籍謄本申請注意事項",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-householdRegistrationApply/app/aw071702/main",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "docs-fee-ris",
        "priority": 2,
        "title": "戶政規費收費標準",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/data/2/1/efe4d5f0-c1ea-4659-8d24-f390c1be1f4c.pdf",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "english": {
    "id": "english",
    "name": "英文戶籍謄本",
    "compactCard": true,
    "summary": "供國外就學、移民、工作或其他機關要求時證明戶籍資料。",
    "eligibility": {
      "status": "verified",
      "text": "本人、戶長、未成年人的法定代理人、當事人配偶或直系血親、受委託人可申請。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "全國任一戶政事務所。"
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "英文姓名須與護照拼寫一致；一般案件於6個工作天內核發。"
    },
    "processingTime": {
      "status": "verified",
      "text": "一般案件於6個工作天內核發。"
    },
    "fee": {
      "status": "verified",
      "text": "每張100元；同次申請2份以上，第2份起每張15元。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "準備相關人員的中華民國護照及申請人身分證明文件。"
    },
    "documents": {
      "general": [
        {
          "id": "english-applicant-id",
          "label": "申請人身分證明文件正本及印章或簽名"
        },
        {
          "id": "english-passports",
          "label": "謄本相關人員的中華民國護照",
          "note": "依申請內容準備當事人及關係人護照。"
        },
        {
          "id": "english-proxy",
          "label": "委託書及受委託人身分證明文件正本",
          "note": "委託申請時適用。"
        }
      ],
      "specialNote": "英文姓名以護照資料為準；外文委託文件依規定辦理驗證及中文譯本。"
    },
    "proxy": {
      "status": "verified",
      "text": "可委託；備委託書、受託人身分證明文件正本，以及相關人員護照。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "線上申辦方式待查核；可至戶政事務所臨櫃申請。"
    },
    "specialNote": "相關人員的英文姓名與護照資料須一致；申請對象及謄本內容依規定審核。",
    "sources": [
      {
        "id": "docs-english-ris",
        "priority": 2,
        "title": "請領英文戶籍謄本",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/5/391.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "docs-fee-ris",
        "priority": 2,
        "title": "戶政規費收費標準",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/data/2/1/efe4d5f0-c1ea-4659-8d24-f390c1be1f4c.pdf",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "book": {
    "id": "book",
    "name": "戶口名簿",
    "compactCard": true,
    "summary": "新式戶口名簿記載現戶資料；遺失、毀損或資料異動時，可依情況補領或換領。",
    "eligibility": {
      "status": "verified",
      "text": "由戶長申請；可委託他人辦理。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "初領或全面換領：戶籍地戶政事務所；補領或一般換領：全國任一戶政事務所。"
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "初領、補領及換領每份30元；換領時帶原戶口名簿。"
    },
    "processingTime": {
      "status": "pending",
      "text": "作業時間待查核。"
    },
    "fee": {
      "status": "verified",
      "text": "初領、補領及換領每份30元。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "依初領、全面換領、補領或一般換領確認受理地點。"
    },
    "documents": {
      "general": [
        {
          "id": "book-head-id",
          "label": "戶長或申請人國民身分證"
        },
        {
          "id": "book-proxy",
          "label": "委託書及受託人國民身分證、印章或簽名",
          "note": "委託辦理時適用。"
        },
        {
          "id": "book-old",
          "label": "原戶口名簿",
          "note": "換領時適用；補領遺失簿冊無法檢附。"
        }
      ],
      "specialNote": "新式戶口名簿記載現住人口資料，記事原則上省略；可依規定申請增加非現住人口或記事。"
    },
    "proxy": {
      "status": "verified",
      "text": "可書面委託；備委託書、受託人國民身分證及印章或簽名。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "線上申辦方式待查核；請依初領或補換領類型臨櫃申請。"
    },
    "specialNote": "初領、全面換領與補領、一般換領的受理地點不同；辦理戶籍資料異動後，請確認是否需要換領。",
    "sources": [
      {
        "id": "docs-book-ris",
        "priority": 2,
        "title": "新式戶口名簿－申請方式",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/5/7/642.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "docs-book-fee",
        "priority": 2,
        "title": "戶政規費收費標準",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/data/2/1/efe4d5f0-c1ea-4659-8d24-f390c1be1f4c.pdf",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "kinship": {
    "id": "kinship",
    "name": "親等關聯資料",
    "compactCard": true,
    "summary": "依戶籍資料查證特定親屬關係，僅適用法規列明的用途，不是一般親屬查詢服務。",
    "eligibility": {
      "status": "verified",
      "text": "限法定事由，例如繼承、人工生殖、器官捐贈、依國籍法查證父母國籍，或法院及其他法律要求。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "由戶政事務所依申請事由受理並審核；應備文件依個案及法定用途確認。"
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "申請後7個工作日內准駁；須符合特定法律用途。"
    },
    "processingTime": {
      "status": "verified",
      "text": "受理後7個工作日內准駁。"
    },
    "fee": {
      "status": "verified",
      "text": "每張30元；同次申請2份以上，第2份起每張15元。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "依申請事由檢附身分及法定用途證明；各類案件文件不同。"
    },
    "documents": {
      "general": [
        {
          "id": "kinship-id",
          "label": "申請人身分證明文件"
        },
        {
          "id": "kinship-legal-proof",
          "label": "符合申請事由的證明文件",
          "note": "例如醫療機構證明、繼承相關證明、法院通知或其他法定證明；依申請事由擇備。"
        }
      ],
      "specialNote": "一般親屬關係證明可先依用途評估戶籍謄本是否適用；親等關聯資料須符合列明的法定用途。"
    },
    "proxy": {
      "status": "pending",
      "text": "代理申請資格及文件依個案及法定用途確認。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "一般民眾線上申辦方式待查核；請先洽戶政事務所確認適用事由及文件。"
    },
    "specialNote": "涉及繼承、人工生殖、器官移植、國籍或法院案件時，先依個案確認申請資格與證明文件。",
    "sources": [
      {
        "id": "docs-kinship-regulation",
        "priority": 2,
        "title": "親等關聯資料申請提供及管理辦法",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/data/2/1/12973c81-564b-4107-9bbf-5c4a82f7d585.pdf",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "docs-fee-ris",
        "priority": 2,
        "title": "戶政規費收費標準",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/data/2/1/efe4d5f0-c1ea-4659-8d24-f390c1be1f4c.pdf",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "docs-laws-index",
        "priority": 2,
        "title": "戶政法規－戶籍類",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/1/94.html",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "deceased": {
    "id": "deceased",
    "name": "除戶資料",
    "compactCard": true,
    "summary": "辦理遺產繼承、遺產稅申報或不動產繼承登記時，可依資格申請死亡者的戶籍資料。",
    "eligibility": {
      "status": "verified",
      "text": "本人、依法具有利害關係者或受委託人可申請；繼承案件須符合繼承人資格及資料提供範圍。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "全國任一戶政事務所；利害關係人僅核發相關部分。"
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "繼承案件可線上申請；須具繼承人資格並依規定提出證明。"
    },
    "processingTime": {
      "status": "pending",
      "text": "作業時間依申請方式及案件內容確認。"
    },
    "fee": {
      "status": "verified",
      "text": "中文戶籍謄本每張15元；戶籍檔案原始資料影本每張10元。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "依申請人資格及繼承關係準備證明；核發範圍依法審核。"
    },
    "documents": {
      "general": [
        {
          "id": "deceased-applicant-id",
          "label": "申請人身分證明文件正本"
        },
        {
          "id": "deceased-interest-proof",
          "label": "利害關係或繼承關係證明文件",
          "note": "依申請事由及申請範圍檢附。"
        },
        {
          "id": "deceased-proxy",
          "label": "委託書及受委託人身分證明文件正本",
          "note": "委託申請時適用。"
        }
      ],
      "specialNote": "繼承案件的核發範圍依利害關係審核；不能任意查詢所有親屬的戶籍資料。"
    },
    "proxy": {
      "status": "verified",
      "text": "可書面委託；備委託書及受委託人身分證明文件正本。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "符合繼承人資格者可使用自然人憑證線上申請；其他繼承人資料須依規定上傳利害關係證明。",
      "url": "https://www.ris.gov.tw/apply-householdRegistrationApply/app/aw072701/main"
    },
    "specialNote": "一親等直系血親或配偶案件與其他繼承人案件的證明要求不同；申請資料僅依審核結果提供。",
    "sources": [
      {
        "id": "docs-deceased-ris",
        "priority": 2,
        "title": "請領戶籍謄本及戶籍檔案原始資料",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/5/390.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "docs-inheritance-online",
        "priority": 2,
        "title": "網路申辦繼承案件戶籍謄本注意事項",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-householdRegistrationApply/app/aw072701/main",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "docs-kinship-regulation",
        "priority": 2,
        "title": "親等關聯資料申請提供及管理辦法",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/data/2/1/12973c81-564b-4107-9bbf-5c4a82f7d585.pdf",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "docs-fee-ris",
        "priority": 2,
        "title": "戶政規費收費標準",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/data/2/1/efe4d5f0-c1ea-4659-8d24-f390c1be1f4c.pdf",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "sealReg": {
    "id": "sealReg",
    "name": "印鑑登記",
    "compactCard": true,
    "summary": "將印鑑留存於戶政事務所，日後可申請印鑑證明；初次登記、變更或廢止依需求辦理。",
    "eligibility": {
      "status": "verified",
      "text": "原則由本人申請；未成年人或受監護宣告者由法定代理人依規定辦理。符合例外規定者，才可委任。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "戶籍地戶政事務所；符合臺中市市內跨區受理條件者，可向所轄任一戶政事務所申請。"
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "無一般申辦期限；印鑑遺失或毀損，應辦理變更或廢止。"
    },
    "processingTime": {
      "status": "verified",
      "text": "一般案件隨到隨辦；特殊案件依審核情形辦理。"
    },
    "fee": {
      "status": "verified",
      "text": "登記、變更或廢止，每次新臺幣20元。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "本人請帶國民身分證正本及欲登記的印鑑章；印鑑章規格須符合規定。"
    },
    "documents": {
      "general": [
        {
          "id": "sealreg-id",
          "label": "當事人國民身分證正本"
        },
        {
          "id": "sealreg-stamp",
          "label": "欲登記的印鑑章",
          "note": "印面長、寬或直徑須1公分以上、未逾3公分；不可使用易變形材質。"
        },
        {
          "id": "sealreg-legal-rep",
          "label": "法定代理人身分證明及關係文件",
          "note": "未成年人、無行為能力或限制行為能力者適用；單方代理時依規定檢附他方同意文件。"
        },
        {
          "id": "sealreg-proxy",
          "label": "委任書、當事人身分證明文件及印鑑章",
          "note": "僅限法定例外或經公證、認證的委任情形；受託人另帶身分證明文件。"
        }
      ],
      "conditional": [],
      "specialNote": "一般須本人親自辦理；跨區受理不等於可委任。辦理變更時須交新印鑑章。"
    },
    "proxy": {
      "status": "verified",
      "text": "原則不得委任；符合印鑑登記作業規定所列例外，或委任書經法院／民間公證人公證或認證者，始得依規定委任。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "線上申辦方式待確認；請依規定臨櫃辦理。"
    },
    "specialNote": "遷出戶籍管轄區可能依法廢止原登記；重新設籍後如有需要，應重新申辦。",
    "sources": [
      {
        "id": "seal-ris",
        "priority": 2,
        "title": "印鑑登記及印鑑證明業務 Q01",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/8/7/1/741_Q01.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "seal-fee",
        "priority": 1,
        "title": "臺中市印鑑登記及印鑑證明規費收費標準",
        "publisher": "臺中市政府主管法規共用系統",
        "url": "https://law.taichung.gov.tw/LawContent.aspx?id=GL002323",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "seal-taiping",
        "priority": 1,
        "title": "印鑑登記、變更、廢止及印鑑證明",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020949/387023000A?isHandling=True&isLink=False",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "sealCert": {
    "id": "sealCert",
    "name": "印鑑證明",
    "compactCard": true,
    "summary": "證明本人留存於戶政事務所的印鑑資料；是否需要，請先向受理機關或交易對方確認。",
    "eligibility": {
      "status": "verified",
      "text": "本人、法定代理人或符合規定的受委任人可申請。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "戶籍地戶政事務所；符合臺中市市內跨區受理條件者，可至所轄任一戶政事務所本人申請。"
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "無一般申辦期限；本人申請須帶原登記印鑑。"
    },
    "processingTime": {
      "status": "verified",
      "text": "一般案件隨到隨辦；委託及特殊案件依審核情形辦理。"
    },
    "fee": {
      "status": "verified",
      "text": "每張新臺幣20元。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "本人申請請帶國民身分證正本及原登記印鑑。"
    },
    "documents": {
      "general": [
        {
          "id": "sealcert-id",
          "label": "申請人國民身分證正本"
        },
        {
          "id": "sealcert-stamp",
          "label": "原登記印鑑章"
        },
        {
          "id": "sealcert-proxy",
          "label": "委任書及受委託人身分證明文件正本",
          "note": "委任書須由委任人簽名或蓋章並載明申請份數；另依規定備委任人身分證明影本及印章。"
        },
        {
          "id": "sealcert-overseas",
          "label": "經驗證的委託文件",
          "note": "文件於國外、大陸地區、香港或澳門作成者適用。"
        }
      ],
      "conditional": [],
      "specialNote": "未成年人、受監護宣告者及法定代理人有數人等情形，須依相關同意及證明規定辦理。"
    },
    "proxy": {
      "status": "verified",
      "text": "可依規定委託；須備委任書、原登記印鑑及受委託人身分證明，委任書應載明申請份數。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "線上申辦方式待確認；依規定臨櫃申請。"
    },
    "specialNote": "國外、大陸地區、香港或澳門作成的委託文件須依規定驗證；臺中市市內跨區受理不代表跨縣市均可辦理。",
    "sources": [
      {
        "id": "sealcert-ris",
        "priority": 2,
        "title": "印鑑登記及印鑑證明業務 Q01",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/8/7/1/741_Q01.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "sealcert-fee",
        "priority": 1,
        "title": "臺中市印鑑登記及印鑑證明規費收費標準",
        "publisher": "臺中市政府主管法規共用系統",
        "url": "https://law.taichung.gov.tw/LawContent.aspx?id=GL002323",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "sealcert-taiping",
        "priority": 1,
        "title": "印鑑登記、變更、廢止及印鑑證明",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020949/387023000A?isHandling=True&isLink=False",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "plate": {
    "id": "plate",
    "name": "門牌編釘",
    "compactCard": true,
    "summary": "新建房屋初編，或依核准條件辦理增編、併編、改編及補換發門牌。",
    "eligibility": {
      "status": "verified",
      "text": "依案件類型由建物起造人、所有權人或依法得申請者提出；未領建照建物須符合臺中市自治條例條件。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "向建築物所在地轄區戶政事務所臨櫃申請。"
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "新建房屋主要構造完成且鷹架拆除後申請初編；須經書面審查及現場勘查。"
    },
    "processingTime": {
      "status": "verified",
      "text": "3個工作天（自現場勘查無誤後起算）；實際時間依案件及勘查情形。"
    },
    "fee": {
      "status": "verified",
      "text": "每面新臺幣60元；法定公益情形依規定免收。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "文件依初編、增編／併編、改編或補換發等案件類型分別準備；不同案件不可混用。"
    },
    "documents": {
      "general": [
        {
          "id": "plate-form",
          "label": "門牌編釘申請書"
        },
        {
          "id": "plate-building",
          "label": "建造執照、使用執照或其他建物證明",
          "note": "合法建物初編適用；依案件另備核准圖說、位置圖等。"
        },
        {
          "id": "plate-applicant",
          "label": "申請人身分證明文件"
        },
        {
          "id": "plate-addmerge",
          "label": "增編／併編的主管機關核准文件及建築物平面圖",
          "note": "增編、併編案件適用。"
        },
        {
          "id": "plate-change",
          "label": "改編或補換發的房屋所有權證明",
          "note": "依改編或補換發事由適用。"
        },
        {
          "id": "plate-no-permit",
          "label": "未領建照建物的土地、同意及居住證明文件",
          "note": "僅適用相關案件；須符合法規並經個案審查。"
        },
        {
          "id": "plate-proxy",
          "label": "委託書及受委託人身分證明文件",
          "note": "委託辦理時適用。"
        }
      ],
      "conditional": [],
      "specialNote": "未領建照建物須依自治條例個案審查；編釘門牌不代表建物合法化或取得建築、土地使用許可。"
    },
    "proxy": {
      "status": "verified",
      "text": "可依規定委託辦理，檢附委託書及受委託人身分證明；文件依案件類型而異。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "線上申辦方式待確認；請向建築物所在地戶政事務所洽詢或臨櫃辦理。"
    },
    "specialNote": "初編、增編、併編、改編及補換發的條件與文件不同；申請前請依建物狀況確認案件類型。",
    "sources": [
      {
        "id": "plate-taiping",
        "priority": 1,
        "title": "門牌編釘申請書",
        "publisher": "臺中市政府服務 e 櫃檯－太平戶政",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/021024/387023000A?isHandling=true&isLink=false",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "plate-law",
        "priority": 1,
        "title": "臺中市道路命名及門牌編釘自治條例",
        "publisher": "臺中市政府主管法規共用系統",
        "url": "https://law.taichung.gov.tw/LawContent.aspx?id=GL001091",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "plate-fee",
        "priority": 1,
        "title": "臺中市門牌編釘及門牌證明書收費標準",
        "publisher": "臺中市政府主管法規共用系統",
        "url": "https://law.taichung.gov.tw/LawContent.aspx?id=GL002400",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "plateCert": {
    "id": "plateCert",
    "name": "門牌證明",
    "compactCard": true,
    "summary": "證明戶政事務所編釘的門牌資料；不等同建物所有權狀或建物登記謄本。",
    "eligibility": {
      "status": "verified",
      "text": "建物起造人、所有權人、管理人、現住人或符合法定範圍的利害關係人可申請；亦可依規定委託。"
    },
    "receivingLocation": {
      "status": "verified",
      "text": "向門牌所在地戶政事務所申請。"
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "無一般申辦期限；利害關係人須提出法定利害關係證明。"
    },
    "processingTime": {
      "status": "pending",
      "text": "作業天數待確認；不可套用門牌編釘的3個工作天。"
    },
    "fee": {
      "status": "verified",
      "text": "每張以戶計費，每戶新臺幣20元；法定公益情形依規定免收。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "備妥申請人身分證明及可證明與建物關係的文件；利害關係案件須附證明。"
    },
    "documents": {
      "general": [
        {
          "id": "platecert-id",
          "label": "申請人身分證明文件正本"
        },
        {
          "id": "platecert-relation",
          "label": "建物關係或利害關係證明文件",
          "note": "依申請人身分及事由提供，例如所有權、管理、現住或法定利害關係證明。"
        },
        {
          "id": "platecert-proxy",
          "label": "委託書及受委託人身分證明文件",
          "note": "委託辦理時適用。"
        }
      ],
      "conditional": [],
      "specialNote": "門牌證明只證明門牌編釘資料；需要證明建物所有權時，應另向地政機關申請。"
    },
    "proxy": {
      "status": "verified",
      "text": "可依規定委託；委託人及受託人須備妥身分證明與委託文件。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "線上申辦方式待確認；請向門牌所在地戶政事務所洽詢或臨櫃申請。"
    },
    "specialNote": "利害關係人範圍依法認定；是否核發由戶政事務所依申請事由及證明文件審核。",
    "sources": [
      {
        "id": "platecert-law",
        "priority": 1,
        "title": "臺中市道路命名及門牌編釘自治條例（第23條）",
        "publisher": "臺中市政府主管法規共用系統",
        "url": "https://law.taichung.gov.tw/LawContent.aspx?id=GL001091",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "platecert-fee",
        "priority": 1,
        "title": "臺中市門牌編釘及門牌證明書收費標準",
        "publisher": "臺中市政府主管法規共用系統",
        "url": "https://law.taichung.gov.tw/LawContent.aspx?id=GL002400",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "platecert-form",
        "priority": 1,
        "title": "門牌證明申請書",
        "publisher": "臺中市政府服務 e 櫃檯",
        "url": "https://eservices.taichung.gov.tw/Common/CaseFormDownload?pkid=2875",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "onlineDoc": {
    "id": "onlineDoc",
    "name": "電子戶籍謄本",
    "compactCard": true,
    "summary": "符合資格者可線上申請電子戶籍謄本，使用自然人憑證驗證並下載具電子簽章的檔案。",
    "eligibility": {
      "status": "verified",
      "text": "本人可申請本人現戶全戶資料，或同一戶內部分人口資料；其他戶籍資料須依資格臨櫃申請。",
      "sourceIds": [
        "eTranscript-ris",
        "eTranscript-faq"
      ]
    },
    "receivingLocation": {
      "status": "verified",
      "text": "內政部戶政司線上申辦系統；不符合線上資格時，至全國任一戶政事務所依規定申請。",
      "sourceIds": [
        "eTranscript-ris",
        "eTranscript-faq"
      ]
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "電子謄本驗證期限為核發日起 3 個月；逾期需重新申請。",
      "parts": [
        {
          "before": "電子謄本驗證期限為核發日起 ",
          "highlight": "3 個月",
          "after": "；逾期需重新申請。"
        }
      ],
      "sourceIds": [
        "eTranscript-ris"
      ]
    },
    "processingTime": {
      "status": "pending",
      "text": "線上核發作業時間依系統及案件審核情形；待查核。"
    },
    "fee": {
      "status": "verified",
      "text": "電子戶籍謄本免收規費。",
      "sourceIds": [
        "eTranscript-faq"
      ]
    },
    "inPerson": {
      "status": "verified",
      "summary": "線上申請需使用自然人憑證及讀卡設備；同戶部分人口資料依系統規定選取。",
      "sourceIds": [
        "eTranscript-ris"
      ]
    },
    "documents": {
      "general": [
        {
          "id": "edoc-cert",
          "label": "自然人憑證或行動自然人憑證",
          "note": "自然人憑證 IC 卡需搭配讀卡機；行動憑證依官方 App 流程驗證。"
        }
      ],
      "conditional": [
        {
          "id": "edoc-household",
          "label": "利害關係證明文件",
          "note": "申請非本人或非同戶資料時，依申請資格及系統規定提出；線上核發範圍有限。"
        }
      ]
    },
    "proxy": {
      "status": "pending",
      "text": "電子謄本以申請人本人憑證完成身分驗證；是否得由他人代為操作待查核。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "登入後依系統步驟選擇謄本範圍、完成驗證並下載電子檔；電子檔可供收件機關驗證，與紙本格式不同。",
      "url": "https://www.ris.gov.tw/apply-householdRegistrationApply/app/aw0705/partCensus/main",
      "sourceIds": [
        "eTranscript-ris",
        "eTranscript-faq"
      ]
    },
    "specialNote": "不得將憑證交由他人使用。收件單位是否接受電子檔，請先依其要求確認；電子檔驗證期限與紙本謄本用途不同。",
    "sources": [
      {
        "id": "eTranscript-ris",
        "priority": 2,
        "title": "電子戶籍謄本申請及驗證程序說明",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/4/288.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "eTranscript-faq",
        "priority": 2,
        "title": "電子戶籍謄本常見問答",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/8/7/1/158_Q010.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "eTranscript-online-entry",
        "priority": 2,
        "title": "現戶部分電子戶籍謄本申辦作業",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-householdRegistrationApply/app/aw0705/partCensus/main",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "online": {
    "id": "online",
    "name": "戶政線上申辦",
    "compactCard": true,
    "summary": "部分戶籍登記及文件可透過戶政司線上申辦；資格、驗證方式及是否仍需臨櫃，依各項服務說明為準。",
    "eligibility": {
      "status": "verified",
      "text": "各項服務有不同申請人、戶籍條件及身分驗證規定；不得以單一資格套用所有業務。",
      "sourceIds": [
        "online-service-guide",
        "online-main"
      ]
    },
    "receivingLocation": {
      "status": "verified",
      "text": "由戶政司線上申辦系統受理；需臨櫃或補件的案件，依承辦戶政事務所通知辦理。",
      "sourceIds": [
        "online-service-guide"
      ]
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "送出線上申請不代表已完成登記；以承辦機關審核結果為準。"
    },
    "processingTime": {
      "status": "pending",
      "text": "各業務作業時間不同，依個別申辦說明及承辦機關通知。"
    },
    "fee": {
      "status": "pending",
      "text": "規費依申辦項目及核發文件而異，請查看該項服務說明。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "先在官方服務清單確認該業務可否線上辦、驗證工具及是否需補件或到場。",
      "sourceIds": [
        "online-service-guide"
      ]
    },
    "documents": {
      "general": [
        {
          "id": "online-check-eligibility",
          "label": "確認該項服務的申請資格及戶籍條件",
          "note": "不同登記不可共用同一套資格。"
        }
      ],
      "conditional": [
        {
          "id": "online-cert",
          "label": "該服務指定的身分驗證工具",
          "note": "自然人憑證、行動自然人憑證或其他方式依個別服務頁為準。"
        },
        {
          "id": "online-attachments",
          "label": "該服務要求的證明文件電子檔",
          "note": "僅適用於該項服務要求上傳時。"
        }
      ]
    },
    "proxy": {
      "status": "pending",
      "text": "線上申請人及是否可委託，依各項服務規定；不可把臨櫃委託規定套用至線上案件。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "進入戶政司線上申辦服務，逐項確認辦理方式：全程線上、線上送件後由戶所審核，或仍須臨櫃。憑證及其他驗證方式以該服務頁標示為準。",
      "url": "https://www.ris.gov.tw/app/portal/",
      "sourceIds": [
        "online-service-guide",
        "online-main"
      ]
    },
    "specialNote": "線上申請送出後仍可能需要補正或臨櫃核驗；以該筆案件的系統通知及受理機關決定為準。",
    "sources": [
      {
        "id": "online-service-guide",
        "priority": 2,
        "title": "戶政線上申辦服務及操作說明",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/4/260.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "online-main",
        "priority": 2,
        "title": "內政部戶政司網路申辦服務入口",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-registration/app/aw0712/main",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "progress": {
    "id": "progress",
    "name": "申辦進度查詢",
    "compactCard": true,
    "summary": "已透過戶政司線上申辦的案件，可依案件類型使用對應進度查詢功能。",
    "eligibility": {
      "status": "verified",
      "text": "需查詢該官方系統受理的案件；其他機關案件及未提供線上查詢的臨櫃案件不一定可查。",
      "sourceIds": [
        "progress-history",
        "progress-records"
      ]
    },
    "receivingLocation": {
      "status": "verified",
      "text": "至戶政司線上申辦系統的案件進度或紀錄查詢頁；依原申請管道選擇對應入口。",
      "sourceIds": [
        "progress-history",
        "progress-records"
      ]
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "查詢所需案件資料及可查期間依各系統頁面規定；不同平台案件不共用查詢入口。"
    },
    "processingTime": {
      "status": "pending",
      "text": "案件處理時間依申辦項目及承辦機關審核情形。"
    },
    "fee": {
      "status": "pending",
      "text": "進度查詢是否另收費用依系統規定；待查核。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "準備原申請使用的身分驗證方式及系統要求的案件資料。",
      "sourceIds": [
        "progress-history"
      ]
    },
    "documents": {
      "general": [
        {
          "id": "progress-case-info",
          "label": "原申請案件資料或案件編號",
          "note": "依查詢入口要求提供。"
        }
      ],
      "conditional": [
        {
          "id": "progress-cert",
          "label": "自然人憑證或行動自然人憑證",
          "note": "僅在該查詢服務要求身分驗證時使用。"
        }
      ]
    },
    "proxy": {
      "status": "pending",
      "text": "進度資料涉及個人案件；是否可代查依該系統身分驗證及授權規定。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "戶籍登記案件以線上申辦戶籍登記案件進度查詢；過往線上申辦紀錄另有查詢頁。其他機關案件須向該機關查詢。",
      "url": "https://www.ris.gov.tw/apply-registration/app/awf060200/",
      "sourceIds": [
        "progress-history",
        "progress-records"
      ]
    },
    "specialNote": "戶政案件與其他機關案件分開查詢。若系統未列出案件，請依申請通知聯絡承辦機關，不要將案件紀錄查詢當成所有案件的進度追蹤。",
    "sources": [
      {
        "id": "progress-history",
        "priority": 2,
        "title": "線上申辦案件查詢入口",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-registration/app/aw0712/main",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "progress-records",
        "priority": 2,
        "title": "戶政登記及文件核發紀錄查詢",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-registration/app/awf060300/query/main",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "progress-household-registration",
        "priority": 2,
        "title": "線上申辦戶籍登記案件進度查詢",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-registration/app/awf060200/",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "booking": {
    "id": "booking",
    "name": "預約服務",
    "compactCard": true,
    "summary": "部分戶政服務可預約辦理；預約項目與開放時段依服務及戶所公告而異。",
    "eligibility": {
      "status": "verified",
      "text": "預約人及可預約業務依預約系統規定；預約送出不等於已取得名額，須確認系統回覆。",
      "sourceIds": [
        "booking-taiping",
        "booking-marriage"
      ]
    },
    "receivingLocation": {
      "status": "pending",
      "text": "太平戶政的目前可預約項目及可選時段請以官方預約頁面顯示為準；未顯示時請洽戶所。"
    },
    "deadline": {
      "status": "pending",
      "label": "期限及提醒",
      "text": "預約開放期間、取消及變更規則依各項預約頁面顯示；目前開放名額待確認。"
    },
    "processingTime": {
      "status": "pending",
      "text": "預約不代表縮短案件審核或核發時間。"
    },
    "fee": {
      "status": "pending",
      "text": "預約服務是否另收費用及各申辦項目規費，依預約頁與服務規定確認。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "先確認預約業務、受理戶所及系統是否回覆預約成功；一般臨櫃取號不等於事先預約。",
      "sourceIds": [
        "booking-taiping",
        "booking-marriage"
      ]
    },
    "documents": {
      "general": [
        {
          "id": "booking-confirmation",
          "label": "預約成功通知或預約資料",
          "note": "以系統實際提供內容為準。"
        }
      ],
      "conditional": [
        {
          "id": "booking-id",
          "label": "申辦項目要求的身分證明及文件",
          "note": "預約不取代正式申辦時應備文件。"
        }
      ]
    },
    "proxy": {
      "status": "pending",
      "text": "預約是否可由他人代約依個別系統規定；實際申辦時仍須符合業務的本人或代理人規定。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "臺中市官方預約入口及各項可預約時段需逐項確認；部分預約頁可使用自然人憑證、行動自然人憑證或基本資料驗證，適用方式依服務頁為準。",
      "url": "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=1&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A",
      "sourceIds": [
        "booking-taiping",
        "booking-marriage"
      ]
    },
    "specialNote": "太平戶政官方服務曾列非上班日預約及結婚登記預約，但項目、日期與名額可能調整；請以當下官方系統可選時段及成功通知為準。",
    "sources": [
      {
        "id": "booking-taiping",
        "priority": 1,
        "title": "臺中市服務 e 櫃檯－太平戶政預約服務項目",
        "publisher": "臺中市政府服務 e 櫃檯",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020564/387023000A?isHandling=True&isLink=False",
        "checkedAt": "2026-12-12",
        "note": "頁面列有特定非上班日預約服務；其頁面更新時間較早，現行日期及名額須於預約系統確認。"
      },
      {
        "id": "booking-marriage",
        "priority": 1,
        "title": "臺中市結婚登記預約申辦資訊",
        "publisher": "臺中市政府服務 e 櫃檯",
        "url": "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/202301050001?isHandling=True",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "natural": {
    "id": "natural",
    "name": "自然人憑證／行動自然人憑證",
    "compactCard": true,
    "summary": "自然人憑證是晶片卡；行動自然人憑證以手機完成身分驗證，申請條件、費用及有效方式不同。",
    "eligibility": {
      "status": "verified",
      "text": "自然人憑證：年滿18歲、在臺設有戶籍且未受監護宣告者。行動自然人憑證：年滿18歲、設有戶籍且符合系統資格者；須本人到場辦理。",
      "sourceIds": [
        "natural-card",
        "natural-mobile",
        "taiping-mobile"
      ]
    },
    "receivingLocation": {
      "status": "verified",
      "text": "自然人憑證可至全國任一戶政事務所申辦；行動自然人憑證依官方指引至戶政事務所臨櫃申請。",
      "sourceIds": [
        "natural-card",
        "natural-mobile"
      ]
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "自然人憑證卡初始效期5年，符合公告條件可展期；最長使用期限依憑證中心規定。行動自然人憑證金鑰依系統提示更新。",
      "parts": [
        {
          "before": "自然人憑證卡初始效期 ",
          "highlight": "5 年",
          "after": "，符合公告條件可展期；行動憑證依系統提示更新金鑰。"
        }
      ]
    },
    "processingTime": {
      "status": "verified",
      "text": "自然人憑證一般可於申請當日領取；行動自然人憑證依現場申辦及啟用流程辦理。",
      "sourceIds": [
        "natural-card",
        "natural-mobile"
      ]
    },
    "fee": {
      "status": "verified",
      "text": "自然人憑證卡250元；行動自然人憑證30元。",
      "sourceIds": [
        "natural-card",
        "natural-mobile"
      ]
    },
    "inPerson": {
      "status": "verified",
      "summary": "自然人憑證卡需本人申請；符合規定時可委託。行動自然人憑證須本人臨櫃，不能以卡片申請規定替代。",
      "sourceIds": [
        "natural-card",
        "natural-mobile"
      ]
    },
    "documents": {
      "general": [
        {
          "id": "natural-id",
          "label": "國民身分證正本"
        },
        {
          "id": "natural-contact",
          "label": "可收驗證通知的電子郵件及手機",
          "note": "依申請服務及註冊流程使用。"
        }
      ],
      "conditional": [
        {
          "id": "natural-proxy",
          "label": "自然人憑證卡委託申請文件",
          "note": "僅卡片申請且符合委託條件時；行動自然人憑證不適用。"
        },
        {
          "id": "natural-device",
          "label": "可安裝行動自然人憑證 App 的手機",
          "note": "申辦行動自然人憑證時使用。"
        }
      ]
    },
    "proxy": {
      "status": "verified",
      "text": "自然人憑證卡符合資格時可依官方規定委託；行動自然人憑證須本人辦理。",
      "sourceIds": [
        "natural-card",
        "natural-mobile"
      ]
    },
    "onlineApplication": {
      "status": "verified",
      "text": "自然人憑證卡於戶所申請後使用讀卡機；行動自然人憑證依官方 App 指示註冊、啟用及使用。兩者不可混為同一種憑證。",
      "url": "https://fido.moi.gov.tw/pt/main/qa?IsApp=Y",
      "sourceIds": [
        "natural-mobile"
      ]
    },
    "specialNote": "行動自然人憑證的裝置條件及金鑰更新依官方 App 最新指示；如需自然人憑證卡委託申請，先確認委託人及受託人資格。",
    "sources": [
      {
        "id": "natural-card",
        "priority": 2,
        "title": "自然人憑證申請及常見問題",
        "publisher": "內政部憑證管理中心",
        "url": "https://moica.nat.gov.tw/faq_in_c_18_1.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "natural-mobile",
        "priority": 2,
        "title": "行動自然人憑證常見問答",
        "publisher": "內政部行動自然人憑證服務",
        "url": "https://fido.moi.gov.tw/pt/main/qa?IsApp=Y",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "taiping-mobile",
        "priority": 3,
        "title": "太平戶政行動自然人憑證服務說明",
        "publisher": "臺中市太平區戶政事務所",
        "url": "https://www.htaiping.taichung.gov.tw/1520715/1520794/1520801/1578986/post",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "natural-cert-validity",
        "priority": 2,
        "title": "自然人憑證申請與效期說明",
        "publisher": "內政部憑證管理中心",
        "url": "https://moica.nat.gov.tw/faq_in_c_18_2.html",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "passport": {
    "id": "passport",
    "name": "首次申請護照服務",
    "compactCard": true,
    "summary": "在臺設有戶籍國民首次申請護照，可本人至戶政事務所辦理一站式收件；護照由外交部審核製發。",
    "eligibility": {
      "status": "verified",
      "text": "限符合外交部首次申請護照一站式服務資格者；首次申請須本人親辦，未滿14歲及特殊身分另有陪同或文件規定。",
      "sourceIds": [
        "passport-boca",
        "passport-taiping"
      ]
    },
    "receivingLocation": {
      "status": "verified",
      "text": "太平戶政提供首次申請護照一站式收件；實際受理依戶所服務時間，夜間延長時段不受理首次護照業務。",
      "sourceIds": [
        "passport-taiping",
        "passport-hours"
      ]
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "一般自繳費後 14 個工作天領照；請預留製作及郵寄時間。",
      "parts": [
        {
          "before": "一般自繳費後 ",
          "highlight": "14 個工作天",
          "after": "領照；請預留製作及郵寄時間。"
        }
      ],
      "sourceIds": [
        "passport-boca"
      ]
    },
    "processingTime": {
      "status": "verified",
      "text": "一站式服務自繳費後14個工作天；領照方式依申辦時選擇，郵寄另付郵資。",
      "sourceIds": [
        "passport-boca"
      ]
    },
    "fee": {
      "status": "verified",
      "text": "14歲以上每本1,300元；未滿14歲每本900元。繳費通路手續費及選擇郵寄的郵資另計。",
      "sourceIds": [
        "passport-boca"
      ]
    },
    "inPerson": {
      "status": "verified",
      "summary": "本人攜帶身分及符合規格照片2張；未成年人依年齡備法定代理人文件。護照換發、補發不屬於戶所首次申請一站式收件。",
      "sourceIds": [
        "passport-boca"
      ]
    },
    "documents": {
      "general": [
        {
          "id": "passport-id",
          "label": "國民身分證正本；未滿14歲依規定備戶籍證明",
          "note": "實際國籍證明文件依申請人年齡及是否已領身分證而異。"
        },
        {
          "id": "passport-photo",
          "label": "符合護照規格照片2張"
        },
        {
          "id": "passport-form",
          "label": "首次申請護照簡式資料表"
        }
      ],
      "conditional": [
        {
          "id": "passport-parent",
          "label": "法定代理人身分證及同意文件",
          "note": "未成年人依年齡、陪同方式及法定代理情形適用。"
        },
        {
          "id": "passport-companion",
          "label": "委任陪同書及陪同人身分證",
          "note": "未滿14歲由受委任陪同人陪同時適用。"
        }
      ]
    },
    "proxy": {
      "status": "verified",
      "text": "首次申請須本人親自辦理；在戶所完成身分確認後，符合外交部程序者可委任代理人續辦，不能由代理人代替首次親辦。",
      "sourceIds": [
        "passport-boca"
      ]
    },
    "onlineApplication": {
      "status": "verified",
      "text": "戶政事務所提供首次申請護照一站式收件，並非線上申辦；換發及補發依外交部領事事務局規定辦理。",
      "url": "https://www.boca.gov.tw/fp-251-6226-08d40-1.html",
      "sourceIds": [
        "passport-boca"
      ]
    },
    "specialNote": "太平戶政官方服務清單列有首次申請護照服務；夜間延長時段不受理。照片、未成年人同意及領照方式請依外交部最新版說明準備。",
    "sources": [
      {
        "id": "passport-taiping",
        "priority": 3,
        "title": "太平戶政服務項目",
        "publisher": "臺中市太平區戶政事務所",
        "url": "https://www.htaiping.taichung.gov.tw/1520715/1520736/1520743/1578224",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "passport-boca",
        "priority": 2,
        "title": "首次申請護照親辦一處收件全程服務",
        "publisher": "外交部領事事務局",
        "url": "https://www.boca.gov.tw/fp-251-6226-08d40-1.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "passport-hours",
        "priority": 3,
        "title": "太平戶政服務時間及夜間延長業務限制",
        "publisher": "臺中市太平區戶政事務所",
        "url": "https://www.htaiping.taichung.gov.tw/1520715/1520736/1520744/1578228/post",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "nplus": {
    "id": "nplus",
    "name": "N加e跨機關便民服務",
    "compactCard": true,
    "summary": "辦理特定戶籍登記時，可依服務項目授權通報其他機關或事業單位，減少民眾逐一通知。",
    "eligibility": {
      "status": "verified",
      "text": "限太平戶政實際提供且與所辦戶籍事項相符的通報服務；是否適用依該次登記及受通報單位規則確認。",
      "sourceIds": [
        "nplus-taiping"
      ]
    },
    "receivingLocation": {
      "status": "verified",
      "text": "於太平戶政辦理符合服務範圍的戶籍登記時，詢問是否可同時申請跨機關通報。",
      "sourceIds": [
        "nplus-taiping"
      ]
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "須於符合條件的戶籍登記案件中提出；不是代替向各機關申請或完成變更。"
    },
    "processingTime": {
      "status": "pending",
      "text": "各受通報單位更新時間及後續作業不同；待各機關確認。"
    },
    "fee": {
      "status": "pending",
      "text": "跨機關通報及受通報業務是否涉及費用依各項服務規定確認。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "先確認本次戶籍事項是否在服務範圍內，並依流程選擇同意通報的機關或項目。",
      "sourceIds": [
        "nplus-taiping"
      ]
    },
    "documents": {
      "general": [
        {
          "id": "nplus-registration",
          "label": "辦理該戶籍登記所需文件",
          "note": "各戶籍登記事項應備文件不同。"
        }
      ],
      "conditional": [
        {
          "id": "nplus-consent",
          "label": "跨機關通報所需同意或資料",
          "note": "依申請人選擇的通報項目及受通報單位要求。"
        }
      ]
    },
    "proxy": {
      "status": "pending",
      "text": "是否可由代理人選擇或辦理通報，依原戶籍登記項目的代理規定及通報同意方式確認。"
    },
    "onlineApplication": {
      "status": "pending",
      "text": "此服務通常隨戶籍登記案件辦理；太平戶政各項通報是否可線上申請，依個別服務確認。"
    },
    "specialNote": "跨機關通報只協助傳送指定資料，不代表其他機關已完成審核或變更；不在服務清單內的項目須自行洽該機關。",
    "sources": [
      {
        "id": "nplus-taiping",
        "priority": 3,
        "title": "太平戶政 N加e 跨機關便民服務",
        "publisher": "臺中市太平區戶政事務所",
        "url": "https://www.htaiping.taichung.gov.tw/1520715/1520785/1520791/1578926/post",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "nationality": {
    "id": "nationality",
    "name": "國籍相關申請",
    "compactCard": true,
    "summary": "歸化、喪失及回復國籍是不同程序；戶政事務所依規定受理或轉送，許可由主管機關審查。",
    "eligibility": {
      "status": "verified",
      "text": "歸化、喪失或回復國籍各有不同法定資格；依申請類型及個人身分逐案檢核。",
      "sourceIds": [
        "nationality-ris-guide",
        "nationality-faq",
        "nationality-law"
      ]
    },
    "receivingLocation": {
      "status": "verified",
      "text": "部分國籍申請由國內住所地戶政事務所受理後轉送；其他案件依戶政司流程表所列主管機關辦理。",
      "sourceIds": [
        "nationality-ris-guide",
        "nationality-faq"
      ]
    },
    "deadline": {
      "status": "pending",
      "label": "期限及提醒",
      "text": "各類國籍案件的期間及提出期限不同；依個案適用流程確認。"
    },
    "processingTime": {
      "status": "pending",
      "text": "由主管機關審查，辦理期間依案件類型及文件完整性；待個案確認。"
    },
    "fee": {
      "status": "verified",
      "text": "歸化、喪失或回復國籍許可證書每張1,200元；國籍證明每張1,000元。國外申請及個別案件按規定辦理。",
      "sourceIds": [
        "nationality-fee"
      ]
    },
    "inPerson": {
      "status": "verified",
      "summary": "先確認辦理類型（歸化、喪失或回復）及申請人身分，再依戶政司對應流程表準備文件。",
      "sourceIds": [
        "nationality-ris-guide",
        "nationality-faq"
      ]
    },
    "documents": {
      "general": [
        {
          "id": "nationality-id",
          "label": "申請人身分及居留證明文件",
          "note": "不同案件所需文件不同，依對應申請書及流程表準備。"
        }
      ],
      "conditional": [
        {
          "id": "nationality-criminal",
          "label": "原屬國警察紀錄、財力或語言能力等證明",
          "note": "僅部分歸化或回復國籍類型適用，依法定資格清單檢附。"
        },
        {
          "id": "nationality-loss",
          "label": "原國籍喪失或國籍狀態證明",
          "note": "依案件類型及主管機關要求適用。"
        }
      ]
    },
    "proxy": {
      "status": "pending",
      "text": "各國籍申請對本人到場及代理規定不同；未成年人或特殊身分依個別流程確認。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "部分國籍案件可透過戶政司線上申辦；歸化、喪失及回復的可線上項目與附件要求不同，逐項依系統說明辦理。",
      "url": "https://www.ris.gov.tw/documents/html/2/4/190.html",
      "sourceIds": [
        "nationality-ris-guide"
      ]
    },
    "specialNote": "國籍許可、居留／定居及初設戶籍是不同法律程序；戶政事務所受理或轉送不代表已取得許可。特殊身分及文件效力請先洽住所地戶政事務所或主管機關。",
    "sources": [
      {
        "id": "nationality-ris-guide",
        "priority": 2,
        "title": "國籍申辦須知及流程表",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/4/190.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "nationality-faq",
        "priority": 2,
        "title": "國籍類常見問題",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/8/7/2/144.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "nationality-law",
        "priority": 2,
        "title": "國籍類相關法規",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/1/96.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "taiping-nationality",
        "priority": 3,
        "title": "太平戶政服務項目",
        "publisher": "臺中市太平區戶政事務所",
        "url": "https://www.htaiping.taichung.gov.tw/1520715/1520736/1520743/1578224",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "nationality-fee",
        "priority": 2,
        "title": "國籍規費收費標準",
        "publisher": "內政部戶政司／全國法規資料庫",
        "url": "https://www.ris.gov.tw/documents/html/2/1/96.html",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  },
  "aboriginal": {
    "id": "aboriginal",
    "name": "原住民身分登記",
    "compactCard": true,
    "summary": "原住民身分取得、喪失、變更、回復及民族別登記，依不同法定事由檢附文件辦理。",
    "eligibility": {
      "status": "verified",
      "text": "適用資格由原住民身分法及相關規定決定；申請人、父母與法定代理人參與方式依登記事由而異。",
      "sourceIds": [
        "indigenous-ris",
        "indigenous-online"
      ]
    },
    "receivingLocation": {
      "status": "verified",
      "text": "原則向當事人戶籍地戶政事務所申請；特定取得身分情形須先完成主管機關程序。",
      "sourceIds": [
        "indigenous-ris"
      ]
    },
    "deadline": {
      "status": "verified",
      "label": "期限及提醒",
      "text": "沒有統一適用於所有身分登記的申請天數；須先確認登記事由及法定條件。"
    },
    "processingTime": {
      "status": "pending",
      "text": "依個案文件及審查程序辦理；待查核。"
    },
    "fee": {
      "status": "pending",
      "text": "是否收費依登記事項及規費規定確認；待查核。"
    },
    "inPerson": {
      "status": "verified",
      "summary": "依取得、變更、喪失或民族別登記的事由準備文件；部分類型可依限定資格線上申辦。",
      "sourceIds": [
        "indigenous-ris",
        "indigenous-online"
      ]
    },
    "documents": {
      "general": [
        {
          "id": "indigenous-id",
          "label": "申請人及相關當事人身分證明文件",
          "note": "依申請事由確認需由本人、父母或法定代理人共同提出。"
        },
        {
          "id": "indigenous-household",
          "label": "戶口名簿或戶籍資料",
          "note": "依申請事由及戶籍資料狀況檢附。"
        }
      ],
      "conditional": [
        {
          "id": "indigenous-consent",
          "label": "法定代理人同意或相關親屬證明文件",
          "note": "依身分取得方式、當事人年齡及法定代理關係適用。"
        },
        {
          "id": "indigenous-name",
          "label": "符合規定的姓名或傳統姓名證明資料",
          "note": "適用特定原住民身分取得或姓名登記事由。"
        }
      ]
    },
    "proxy": {
      "status": "pending",
      "text": "代理辦理限制依登記事由及法律規定；有些須本人或法定代理人親自申請，不可一概委託。"
    },
    "onlineApplication": {
      "status": "verified",
      "text": "僅部分符合資格的原住民身分及民族別登記可線上辦理；以戶政司個別線上申辦說明所列條件為準。",
      "url": "https://www.ris.gov.tw/apply-registration/app/awf060212/description",
      "sourceIds": [
        "indigenous-online"
      ]
    },
    "specialNote": "不同取得方式及姓名條件不可互相套用；如涉及未成年、父母身分或親權安排，先依個案向戶籍地戶政事務所確認。",
    "sources": [
      {
        "id": "indigenous-ris",
        "priority": 2,
        "title": "原住民身分認定及民族別登記",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/documents/html/2/3/1/387.html",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "indigenous-online",
        "priority": 2,
        "title": "線上申辦原住民身分及民族別登記注意事項",
        "publisher": "內政部戶政司",
        "url": "https://www.ris.gov.tw/apply-registration/app/awf060212/description",
        "checkedAt": "2026-12-12"
      },
      {
        "id": "indigenous-law",
        "priority": 2,
        "title": "原住民身分法及相關規定",
        "publisher": "全國法規資料庫",
        "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0130037",
        "checkedAt": "2026-12-12"
      }
    ],
    "lastVerified": "2026-12-12"
  }
};
