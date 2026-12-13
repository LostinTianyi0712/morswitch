export const LANG_OPTIONS_HTML = `<option value="en">EN · English</option>
<option value="zh">简体中文</option>
<option value="zh-TW">繁體中文</option>
<option value="ja">日本語</option>
<option value="ko">한국어</option>
<option value="es">Español</option>
<option value="de">Deutsch</option>
<option value="fr">Français</option>`;

export const I18N_JS_CONTENT = String.raw`(function () {
  const SUPPORTED = ['en', 'zh', 'zh-TW', 'ja', 'ko', 'es', 'de', 'fr'];

  const KEYS = {
    zh: {
      'nav.calc': '费率计算器',
      'nav.migrate': 'Lemon Squeezy 迁移',
      'nav.compare': '平台对比',
      'nav.pricing': '按客单价测算',
      'nav.markets': '全球税费指南',
      'alert.ls': '2026 紧急提醒 — Lemon Squeezy 关停支付处理：在迁移老订阅前，先横向实算 Creem、Paddle、Polar.sh、Dodo Payments 与 Stripe 的真实到手费率。',
      'alert.btn': '查看免费迁移指南 →',
      'hero.title': '出海 SaaS 真实支付费率与 MoR 到手净利计算器',
      'hero.lead': '标称费率都在骗人。Stripe 的 2.9%+$0.30 叠加国际卡、订阅计费与税费模块后实际突破 5.6%，部分 MoR 也会暗收 +1.5% 跨境加收。实时对比 9 家平台真实到手金额。',
      'calc.title': '你的 SaaS 营收与买家结构',
      'calc.price': '单笔客单价 ($)',
      'calc.orders': '月订单量',
      'calc.intl': '国际买家占比 %',
      'calc.subTitle': '周期订阅模式',
      'calc.subSub': '部分平台对订阅额外加收 +0.5%–1.2%',
      'calc.morTitle': '仅看 MoR（含全球代缴税）',
      'calc.morSub': '排除需自行注册报税的 DIY Stripe',
      'calc.current': '对比你当前使用的平台',
      'btn.share': '复制审计分享链接',
      'btn.copied': '分享链接已复制！',
      'btn.csv': '导出 CSV 明细',
      'btn.print': '打印 PDF 报告',
      'kpi.gross': '月度总流水',
      'kpi.grossSub': '扣除支付与 MoR 费用前',
      'kpi.winner': '费率最低胜出者',
      'kpi.save': '切换年省费用',
      'th.prov': '平台',
      'th.eff': '真实综合费率',
      'th.fees': '月扣手续费',
      'th.net': '月实际到手',
      'th.tax': '全球税务处理',
      'calc.note': '客观对比声明：排名严格按公开基础费率 + 国际卡加收 + 订阅加收 + 单笔固定费 + 月费公式计算。最终选型请同时权衡提现转账费、开户速度以及 B2B 企业级 VAT 发票生态（如 Paddle vs Creem）。',
      'aff.title': '推荐的 MoR 收款与跨境结汇组合',
      'aff.sub': '同时降低结账扣点与电汇汇损 — 合作伙伴链接让本站保持 100% 免费。',
      'cmp.title': '主流 SaaS 支付与 MoR 一对一费率对比',
      'cmp.sub': '真实到手差额、跨境加收与全球税务责任并排透明拆解。',
      'prc.title': '按常见 SaaS 客单价精确拆解费率',
      'prc.sub': '单笔 $0.30–$0.50 固定费对 $9 低价套餐杀伤力极大，按你的定价档位直接查看。',
      'mkt.title': '全球主要出海市场税务与收款实操指南',
      'mkt.sub': '欧盟/英国 €0/£0 VAT 起征点陷阱、美国各州 Nexus 门槛与中国/亚洲出海路径。',
      'sister.tag': '姐妹工具 · AI API 成本',
      'sister.title': 'TokenMargin — AI Agent API 成本与 SaaS 毛利计算器',
      'sister.btn': '打开 TokenMargin →',
      'nl.tag': '创始人税费变动简报',
      'nl.title': '订阅 MoR 费率变动与全球税率起征点提醒',
      'nl.desc': '每月一封精简简报：追踪各家 MoR 调价、Lemon Squeezy 关停节点与各国 VAT 门槛变化。',
      'nl.btn': '免费订阅',
      'mig.title': '2026 Lemon Squeezy 最佳替代方案与迁移省钱计算器',
      'mig.lead': '趁着 Lemon Squeezy 关停迁移，正好把综合支付扣点从 ~7.5% 降到 4.5%–5.5%。用下方计算器实算年省金额，并按 4 步零停机清单平滑切换。',
      'mig.freeTag': '100% 免费迁移工具栈',
      'mig.freeTitle': '告别 Lemon Squeezy 的最快路径',
      'footer.terms': '使用条款',
      'footer.privacy': '隐私政策',
      'footer.disclosure': '联盟与广告披露',
      'dyn.morYes': 'MoR 含全球税',
      'dyn.morNo': 'DIY 自行报税',
      'dyn.lowest': '费率最低',
      'dyn.sunset': '即将关停',
      'dyn.effPrefix': '真实费率：',
      'dyn.switchPrefix': '从 '
    },
    'zh-TW': {
      'nav.calc': '費率計算器',
      'nav.migrate': 'Lemon Squeezy 遷移',
      'nav.compare': '平台對比',
      'nav.pricing': '依客單價試算',
      'nav.markets': '全球稅費指南',
      'alert.ls': '2026 緊急提醒 — Lemon Squeezy 關閉金流處理：遷移舊訂閱前，先比較 Creem、Paddle、Polar.sh、Dodo Payments 與 Stripe 的真實到手費率。',
      'alert.btn': '查看免費遷移指南 →',
      'hero.title': '出海 SaaS 真實金流費率與 MoR 到手淨利計算器',
      'hero.lead': '表面費率會騙人。Stripe 的 2.9%+$0.30 疊加國際卡、訂閱與稅務模組後實際突破 5.6%。即時對比 9 家平台真實到手金額。',
      'calc.title': '您的 SaaS 營收與買家結構',
      'calc.price': '單筆客單價 ($)',
      'calc.orders': '月訂單量',
      'calc.intl': '國際買家占比 %',
      'calc.subTitle': '週期訂閱模式',
      'calc.subSub': '部分平台對訂閱加收 +0.5%–1.2%',
      'calc.morTitle': '僅看 MoR（含全球代繳稅）',
      'calc.morSub': '排除需自行報稅的 DIY Stripe',
      'calc.current': '對比目前使用的平台',
      'btn.share': '複製試算分享連結',
      'btn.copied': '分享連結已複製！',
      'btn.csv': '匯出 CSV 明細',
      'btn.print': '列印 PDF 報告',
      'kpi.gross': '月度總流水',
      'kpi.grossSub': '扣除金流與 MoR 費用前',
      'kpi.winner': '費率最低勝出者',
      'kpi.save': '切換年省費用',
      'th.prov': '平台',
      'th.eff': '真實綜合費率',
      'th.fees': '月扣手續費',
      'th.net': '月實際到手',
      'th.tax': '全球稅務處理',
      'calc.note': '客觀對比聲明：排名嚴格依公開費率公式計算，最終選型請同步權衡提現手續費與 B2B VAT 發票成熟度。',
      'aff.title': '推薦的 MoR 收款與跨境結匯組合',
      'aff.sub': '同時降低結帳扣點與匯損 — 合作夥伴連結讓本站保持免費。',
      'cmp.title': '主流 SaaS 金流與 MoR 一對一費率對比',
      'cmp.sub': '真實到手差額、跨境加收與全球稅務責任並排拆解。',
      'prc.title': '依常見 SaaS 客單價精確拆解費率',
      'prc.sub': '單筆 $0.30–$0.50 固定費對低價方案影響極大，直接查看您的定價。',
      'mkt.title': '全球主要出海市場稅務與收款指南',
      'mkt.sub': '歐盟/英國 €0/£0 VAT 起徵點與美國各州 Nexus 門檻速查。',
      'sister.tag': '姊妹工具 · AI API 成本',
      'sister.title': 'TokenMargin — AI Agent API 成本與 SaaS 毛利計算器',
      'sister.btn': '開啟 TokenMargin →',
      'nl.tag': '創辦人稅費變動簡報',
      'nl.title': '訂閱 MoR 費率變動與全球稅率提醒',
      'nl.desc': '每月追蹤各家 MoR 調價與各國 VAT 門檻變化。',
      'nl.btn': '免費訂閱',
      'mig.title': '2026 Lemon Squeezy 最佳替代方案與遷移省錢計算器',
      'mig.lead': '藉遷移機會將綜合費率從 ~7.5% 降至 4.5%–5.5%，按 4 步零停機清單平滑切換。',
      'mig.freeTag': '100% 免費遷移工具棧',
      'mig.freeTitle': '告別 Lemon Squeezy 的最快路徑',
      'footer.terms': '使用條款',
      'footer.privacy': '隱私權政策',
      'footer.disclosure': '聯盟與廣告揭露',
      'dyn.morYes': 'MoR 含全球稅',
      'dyn.morNo': 'DIY 自行報稅',
      'dyn.lowest': '費率最低',
      'dyn.sunset': '即將關閉',
      'dyn.effPrefix': '真實費率：',
      'dyn.switchPrefix': '從 '
    },
    ja: {
      'nav.calc': '手数料計算',
      'nav.migrate': 'Lemon Squeezy 移行',
      'nav.compare': 'プロバイダー比較',
      'nav.pricing': '価格帯別比較',
      'nav.markets': '各国税制ガイド',
      'alert.ls': '2026年重要アラート — Lemon Squeezy 決済終了：移行前に Creem・Paddle・Polar.sh・Dodo・Stripe の実質手数料を比較しましょう。',
      'alert.btn': '無料移行ガイドを見る →',
      'hero.title': 'SaaS 決済＆Merchant of Record (MoR) 実質手数料シミュレーター',
      'hero.lead': '表面上の手数料に注意。Stripe の 2.9%+$0.30 は海外カード・Billing・Tax 加算で実質 5.6% 超に上昇します。9 社の実質手取り額をリアルタイム比較。',
      'calc.title': 'SaaS 売上・顧客構成',
      'calc.price': '販売単価 ($)',
      'calc.orders': '月間注文数',
      'calc.intl': '海外購入者比率 %',
      'calc.subTitle': '定期課金（サブスク）',
      'calc.subSub': '一部プラットフォームで +0.5%–1.2% の追加手数料',
      'calc.morTitle': 'MoR（グローバル税務代行）のみ表示',
      'calc.morSub': '自社申告が必要な DIY Stripe を除外',
      'calc.current': '現在の決済サービスと比較',
      'btn.share': '試算リンクをコピー',
      'btn.copied': 'リンクをコピーしました！',
      'btn.csv': 'CSV 出力',
      'btn.print': 'PDF レポート印刷',
      'kpi.gross': '月間総売上',
      'kpi.grossSub': '決済・MoR 手数料控除前',
      'kpi.winner': '最安プロバイダー',
      'kpi.save': '年間削減見込み額',
      'th.prov': 'プロバイダー',
      'th.eff': '実質手数料率',
      'th.fees': '月間手数料',
      'th.net': '月間手取り額',
      'th.tax': 'グローバル税務',
      'calc.note': '公平な比較方針：公開料率の数式のみで順位付けしています。出金手数料や B2B VAT 請求書の要件も併せてご検討ください。',
      'aff.title': 'おすすめの MoR＆海外送金スタック',
      'aff.sub': '決済手数料と為替ロスを同時削減 — パートナーリンクで無料運営。',
      'cmp.title': '主要 SaaS 決済・MoR 1対1 比較',
      'cmp.sub': '実質手取り差額・海外加算・税務責任を並べて確認。',
      'prc.title': 'プラン単価別の実質手数料比較',
      'prc.sub': '$0.30–$0.50 の固定費は低単価プランほど負担が大きくなります。',
      'mkt.title': '主要市場の VAT / GST / 日本 JCT 税制ガイド',
      'mkt.sub': 'EU/UK の €0/£0 課税基準、米国 Nexus、日本インボイス制度を網羅。',
      'sister.tag': '姉妹ツール · AI API 粗利',
      'sister.title': 'TokenMargin — AI エージェント API コスト＆粗利シミュレーター',
      'sister.btn': 'TokenMargin を開く →',
      'nl.tag': '創業者向け税務・手数料速報',
      'nl.title': 'MoR 料金改定＆各国税制アラートを受け取る',
      'nl.desc': '月次で MoR 手数料変更、移行期限、VAT/GST 閾値変更を要約配信。',
      'nl.btn': '無料登録',
      'mig.title': '2026年 Lemon Squeezy 代替サービス＆移行削減シミュレーター',
      'mig.lead': '実質決済コストを ~7.5% から 4.5%–5.5% へ圧縮。年間削減額と無停止 4 ステップを確認。',
      'mig.freeTag': '完全無料移行スタック',
      'mig.freeTitle': 'Lemon Squeezy からの最短移行ルート',
      'footer.terms': '利用規約',
      'footer.privacy': 'プライバシー',
      'footer.disclosure': '広告・提携表記',
      'dyn.morYes': 'MoR 税務代行',
      'dyn.morNo': '自社税務申告',
      'dyn.lowest': '最安',
      'dyn.sunset': '提供終了予定',
      'dyn.effPrefix': '実質手数料: ',
      'dyn.switchPrefix': '切替: '
    },
    ko: {
      'nav.calc': '수수료 계산기',
      'nav.migrate': 'Lemon Squeezy 이전',
      'nav.compare': '플랫폼 비교',
      'nav.pricing': '가격대별 비교',
      'nav.markets': '글로벌 세무 가이드',
      'alert.ls': '2026 긴급 안내 — Lemon Squeezy 결제 종료: 기존 구독을 이전하기 전 Creem·Paddle·Polar.sh·Dodo·Stripe의 실제 수수료를 비교하세요.',
      'alert.btn': '무료 이전 가이드 →',
      'hero.title': 'SaaS 실제 결제 수수료 및 MoR 순수령액 계산기',
      'hero.lead': '표면 수수료에 속지 마세요. Stripe의 2.9%+$0.30는 해외 카드·Billing·Tax 추가 시 5.6%를 넘습니다. 9개 플랫폼의 실제 정산액을 즉시 비교하세요.',
      'calc.title': '내 SaaS 매출 및 결제 구성',
      'calc.price': '건당 가격 ($)',
      'calc.orders': '월 주문 건수',
      'calc.intl': '해외 구매자 비율 %',
      'calc.subTitle': '정기 구독 결제',
      'calc.subSub': '일부 플랫폼은 +0.5%–1.2% 구독 수수료 추가',
      'calc.morTitle': 'MoR (글로벌 세무 대행)만 표시',
      'calc.morSub': '직접 신고가 필요한 DIY Stripe 제외',
      'calc.current': '현재 사용 중인 플랫폼과 비교',
      'btn.share': '비교 링크 복사',
      'btn.copied': '링크 복사 완료!',
      'btn.csv': 'CSV 내보내기',
      'btn.print': 'PDF 보고서 인쇄',
      'kpi.gross': '월간 총매출',
      'kpi.grossSub': '결제 및 MoR 수수료 공제 전',
      'kpi.winner': '최저 수수료 플랫폼',
      'kpi.save': '연간 예상 절감액',
      'th.prov': '플랫폼',
      'th.eff': '실질 수수료율',
      'th.fees': '월 수수료',
      'th.net': '월 실수령액',
      'th.tax': '글로벌 세무',
      'calc.note': '객관적 비교 원칙: 공개된 거래·해외·구독·고정 수수료 수식으로만 순위를 매깁니다. 정산 송금 수수료와 B2B VAT 인보이스 성숙도도 함께 고려하세요.',
      'aff.title': '추천 MoR 및 글로벌 정산 스택',
      'aff.sub': '결제 수수료와 환전 손실을 동시에 절감하세요.',
      'cmp.title': '주요 SaaS 결제 및 MoR 1:1 비교',
      'cmp.sub': '실질 정산 차액, 해외 할증, 글로벌 세무 책임을 한눈에 비교.',
      'prc.title': '요금제 가격별 실질 수수료 분석',
      'prc.sub': '$0.30–$0.50 고정 수수료는 저가 플랜일수록 부담이 큽니다.',
      'mkt.title': '글로벌 주요 시장 세무 및 정산 가이드',
      'mkt.sub': 'EU/UK €0/£0 VAT 기준, 미국 주세 Nexus 및 아시아 창업자 가이드.',
      'sister.tag': '자매 도구 · AI API 마진',
      'sister.title': 'TokenMargin — AI 에이전트 API 비용 및 SaaS 마진 계산기',
      'sister.btn': 'TokenMargin 열기 →',
      'nl.tag': '창업자 세무·수수료 브리프',
      'nl.title': 'MoR 요금 변동 및 글로벌 세금 기준 알림',
      'nl.desc': '매월 MoR 수수료 변경, 이전 일정, VAT 기준 변화를 요약해 드립니다.',
      'nl.btn': '무료 구독',
      'mig.title': '2026 Lemon Squeezy 대안 및 이전 절감 계산기',
      'mig.lead': '실질 수수료를 ~7.5%에서 4.5%–5.5%로 낮추는 무중단 4단계 이전 체크리스트.',
      'mig.freeTag': '100% 무료 이전 스택',
      'mig.freeTitle': 'Lemon Squeezy에서 가장 빠르게 이전하기',
      'footer.terms': '이용약관',
      'footer.privacy': '개인정보처리방침',
      'footer.disclosure': '제휴·광고 고지',
      'dyn.morYes': 'MoR 세무 포함',
      'dyn.morNo': 'DIY 직접 신고',
      'dyn.lowest': '최저가',
      'dyn.sunset': '종료 예정',
      'dyn.effPrefix': '실질 수수료: ',
      'dyn.switchPrefix': '전환: '
    },
    es: {
      'nav.calc': 'Calculadora',
      'nav.migrate': 'Migrar de Lemon Squeezy',
      'nav.compare': 'Comparativas',
      'nav.pricing': 'Por Precio',
      'nav.markets': 'Impuestos Globales',
      'alert.ls': 'Alerta 2026 — Cierre de Pagos de Lemon Squeezy: compara tarifas reales entre Creem, Paddle, Polar.sh, Dodo y Stripe antes de migrar.',
      'alert.btn': 'Guía Gratuita de Migración →',
      'hero.title': 'Calculadora Real de Comisiones SaaS y Merchant of Record (MoR)',
      'hero.lead': 'Las tarifas anunciadas engañan. Stripe 2.9%+$0.30 supera el 5.6% con tarjetas internacionales, Billing y Tax. Simula tu ingreso neto real en 9 proveedores.',
      'calc.title': 'Tu Perfil de Facturación SaaS',
      'calc.price': 'Precio por Venta ($)',
      'calc.orders': 'Pedidos Mensuales',
      'calc.intl': '% Compradores Internacionales',
      'calc.subTitle': 'Suscripciones Recurrentes',
      'calc.subSub': 'Activa recargos de +0.5%–1.2% en algunos proveedores',
      'calc.morTitle': 'Exigir Impuestos Globales MoR',
      'calc.morSub': 'Excluir Stripe DIY donde tú declaras IVA/Sales Tax',
      'calc.current': 'Comparar Ahorro Frente a tu Proveedor Actual',
      'btn.share': 'Copiar Enlace de Auditoría',
      'btn.copied': '¡Enlace Copiado!',
      'btn.csv': 'Exportar CSV',
      'btn.print': 'Imprimir Informe PDF',
      'kpi.gross': 'Volumen Bruto Mensual',
      'kpi.grossSub': 'Antes de comisiones',
      'kpi.winner': 'Ganador Más Económico',
      'kpi.save': 'Ahorro Anual Estimado',
      'th.prov': 'Proveedor',
      'th.eff': 'Comisión Efectiva',
      'th.fees': 'Comisiones / Mes',
      'th.net': 'Neto Mensual',
      'th.tax': 'Impuestos Globales',
      'calc.note': 'Nota Objetiva: El ranking usa estrictamente las fórmulas publicadas. Evalúa también comisiones de retiro y facturación IVA B2B.',
      'aff.title': 'Stack Recomendado de MoR y Cobros Globales',
      'aff.sub': 'Reduce comisiones de checkout y pérdidas por cambio de divisa.',
      'cmp.title': 'Comparativas Directas de Pagos SaaS y MoR',
      'cmp.sub': 'Diferencias netas, recargos internacionales y responsabilidad fiscal.',
      'prc.title': 'Desglose de Comisiones por Precio de Plan',
      'prc.sub': 'Las comisiones fijas de $0.30–$0.50 impactan mucho más en planes de $9.',
      'mkt.title': 'Guías Globales de Impuestos SaaS y Cobros',
      'mkt.sub': 'Umbrales €0/£0 en UE/RU, nexo en EE. UU. y cobros transfronterizos.',
      'sister.tag': 'HERRAMIENTA HERMANA · COSTOS API IA',
      'sister.title': 'TokenMargin — Calculadora de Costos API IA y Margen SaaS',
      'sister.btn': 'Abrir TokenMargin →',
      'nl.tag': 'BOLETÍN FISCAL Y TARIFAS',
      'nl.title': 'Alertas de Cambios de Tarifas MoR e Impuestos',
      'nl.desc': 'Resumen mensual sobre cambios de precios MoR y umbrales de IVA.',
      'nl.btn': 'Suscribirse Gratis',
      'mig.title': 'Mejores Alternativas a Lemon Squeezy y Calculadora 2026',
      'mig.lead': 'Reduce tu comisión efectiva del ~7.5% al 4.5%–5.5% siguiendo nuestra lista de migración sin tiempo de inactividad.',
      'mig.freeTag': 'STACK DE MIGRACIÓN 100% GRATIS',
      'mig.freeTitle': 'La Ruta Más Rápida para Salir de Lemon Squeezy',
      'footer.terms': 'Términos',
      'footer.privacy': 'Privacidad',
      'footer.disclosure': 'Divulgación',
      'dyn.morYes': 'MoR Impuestos Incluidos',
      'dyn.morNo': 'Impuestos DIY',
      'dyn.lowest': 'Más Barato',
      'dyn.sunset': 'Cierre Próximo',
      'dyn.effPrefix': 'Comisión real: ',
      'dyn.switchPrefix': 'Cambiar de '
    },
    de: {
      'nav.calc': 'Gebührenrechner',
      'nav.migrate': 'Lemon Squeezy Migration',
      'nav.compare': 'Vergleiche',
      'nav.pricing': 'Nach Preisstufe',
      'nav.markets': 'Globale Steuern',
      'alert.ls': '2026 Warnung — Lemon Squeezy stellt Zahlungsabwicklung ein: Vergleichen Sie jetzt Creem, Paddle, Polar.sh, Dodo & Stripe.',
      'alert.btn': 'Kostenloser Migrations-Guide →',
      'hero.title': 'Echter SaaS-Zahlungs- & Merchant of Record (MoR) Gebührenrechner',
      'hero.lead': 'Listenpreise täuschen. Stripes 2,9%+$0,30 steigen mit Auslandskarten, Billing & Tax über 5,6%. Vergleichen Sie 9 Anbieter sofort.',
      'calc.title': 'Ihr SaaS-Umsatzprofil',
      'calc.price': 'Preis pro Verkauf ($)',
      'calc.orders': 'Bestellungen / Monat',
      'calc.intl': 'Internationale Käufer %',
      'calc.subTitle': 'Wiederkehrende Abos',
      'calc.subSub': 'Löst bei manchen Anbietern +0,5%–1,2% Aufschlag aus',
      'calc.morTitle': 'Nur MoR mit globaler Steuerabwicklung',
      'calc.morSub': 'DIY Stripe (eigene Steuerpflicht) ausblenden',
      'calc.current': 'Ersparnis gegen aktuellen Anbieter',
      'btn.share': 'Audit-Link kopieren',
      'btn.copied': 'Link kopiert!',
      'btn.csv': 'CSV exportieren',
      'btn.print': 'PDF-Bericht drucken',
      'kpi.gross': 'Monatl. Bruttovolumen',
      'kpi.grossSub': 'Vor Zahlungs- & MoR-Gebühren',
      'kpi.winner': 'Günstigster Anbieter',
      'kpi.save': 'Jährliche Ersparnis',
      'th.prov': 'Anbieter',
      'th.eff': 'Effektive Gebühr',
      'th.fees': 'Gebühren / Mo',
      'th.net': 'Netto-Auszahlung',
      'th.tax': 'Globale Steuer',
      'calc.note': 'Objektiver Hinweis: Die Rangliste basiert strikt auf veröffentlichten Formeln. Berücksichtigen Sie auch Auszahlungsgebühren und B2B-USt-Rechnungen.',
      'aff.title': 'Empfohlener MoR- & Auszahlungs-Stack',
      'aff.sub': 'Senken Sie Checkout-Gebühren und Wechselkursverluste.',
      'cmp.title': 'Direkte SaaS-Zahlungs- & MoR-Vergleiche',
      'cmp.sub': 'Netto-Unterschiede, Auslandszuschläge und Steuerpflicht im Vergleich.',
      'prc.title': 'Gebührenanalyse nach SaaS-Planpreis',
      'prc.sub': 'Fixgebühren von $0,30–$0,50 treffen $9-Pläne deutlich härter.',
      'mkt.title': 'Globale SaaS-Steuer- & Auszahlungs-Guides',
      'mkt.sub': 'EU/UK €0/£0 USt-Schwellen, US-Nexus und internationale Auszahlungen.',
      'sister.tag': 'SCHWESTER-TOOL · KI-API-MARGEN',
      'sister.title': 'TokenMargin — KI-Agent API-Kosten & SaaS-Margenrechner',
      'sister.btn': 'TokenMargin öffnen →',
      'nl.tag': 'STEUER- & GEBÜHREN-BRIEF',
      'nl.title': 'Updates zu MoR-Gebühren & Steuerschwellen',
      'nl.desc': 'Monatliches Briefing zu MoR-Preisen, Fristen und USt-Regeln.',
      'nl.btn': 'Kostenlos abonnieren',
      'mig.title': 'Beste Lemon Squeezy Alternativen & Migrationsrechner (2026)',
      'mig.lead': 'Senken Sie Ihre effektiven Gebühren von ~7,5% auf 4,5%–5,5% mit unserer 4-Schritte-Checkliste.',
      'mig.freeTag': '100% KOSTENLOSER MIGRATIONS-STACK',
      'mig.freeTitle': 'Schnellster Weg weg von Lemon Squeezy',
      'footer.terms': 'AGB',
      'footer.privacy': 'Datenschutz',
      'footer.disclosure': 'Hinweis',
      'dyn.morYes': 'MoR Steuer inkl.',
      'dyn.morNo': 'DIY Steuerpflicht',
      'dyn.lowest': 'Günstigster',
      'dyn.sunset': 'Wird eingestellt',
      'dyn.effPrefix': 'Effektivgebühr: ',
      'dyn.switchPrefix': 'Wechsel von '
    },
    fr: {
      'nav.calc': 'Calculateur',
      'nav.migrate': 'Migration Lemon Squeezy',
      'nav.compare': 'Comparatifs',
      'nav.pricing': 'Par Tarif',
      'nav.markets': 'Taxes Mondiales',
      'alert.ls': 'Alerte 2026 — Arrêt des Paiements Lemon Squeezy : comparez Creem, Paddle, Polar.sh, Dodo et Stripe avant de migrer.',
      'alert.btn': 'Guide de Migration Gratuit →',
      'hero.title': 'Calculateur Réel de Frais Paiement SaaS & Merchant of Record (MoR)',
      'hero.lead': 'Les tarifs affichés trompent. Stripe 2,9%+$0,30 dépasse 5,6% avec cartes internationales, Billing et Tax. Simulez votre net réel sur 9 plateformes.',
      'calc.title': 'Votre Profil de Facturation SaaS',
      'calc.price': 'Prix par Vente ($)',
      'calc.orders': 'Commandes / Mois',
      'calc.intl': '% Acheteurs Internationaux',
      'calc.subTitle': 'Abonnements Récurrents',
      'calc.subSub': 'Ajoute +0,5% à 1,2% chez certains prestataires',
      'calc.morTitle': 'Exiger la Gestion Fiscale MoR',
      'calc.morSub': 'Exclure Stripe DIY où vous déclarez la TVA',
      'calc.current': 'Comparer à Votre Prestataire Actuel',
      'btn.share': 'Copier le Lien d’Audit',
      'btn.copied': 'Lien Copié !',
      'btn.csv': 'Exporter CSV',
      'btn.print': 'Imprimer Rapport PDF',
      'kpi.gross': 'Volume Brut Mensuel',
      'kpi.grossSub': 'Avant frais de paiement & MoR',
      'kpi.winner': 'Gagnant le Moins Cher',
      'kpi.save': 'Économie Annuelle',
      'th.prov': 'Prestataire',
      'th.eff': 'Taux Effectif',
      'th.fees': 'Frais Mensuels',
      'th.net': 'Net Mensuel',
      'th.tax': 'Taxes Mondiales',
      'calc.note': 'Note Objective : Classement strictement mathématique. Tenez aussi compte des frais de virement et de la facturation TVA B2B.',
      'aff.title': 'Stack MoR & Encaissement International Recommandé',
      'aff.sub': 'Réduisez vos frais de checkout et vos pertes de change.',
      'cmp.title': 'Comparatifs Directs Paiement SaaS & MoR',
      'cmp.sub': 'Écarts nets, surcharges internationales et responsabilité fiscale.',
      'prc.title': 'Frais Détaillés par Prix d’Abonnement',
      'prc.sub': 'Les frais fixes de $0,30–$0,50 pèsent beaucoup plus sur un plan à $9.',
      'mkt.title': 'Guides Fiscaux SaaS & Paiements par Marché',
      'mkt.sub': 'Seuils TVA UE/RU à €0/£0, nexus US et paiements internationaux.',
      'sister.tag': 'OUTIL SŒUR · MARGES API IA',
      'sister.title': 'TokenMargin — Calculateur Coûts API IA & Marges SaaS',
      'sister.btn': 'Ouvrir TokenMargin →',
      'nl.tag': 'BRIEF FISCAL & TARIFS',
      'nl.title': 'Alertes sur les Tarifs MoR et Seuils Fiscaux',
      'nl.desc': 'Résumé mensuel des évolutions MoR et obligations TVA/GST.',
      'nl.btn': 'S’abonner Gratuitement',
      'mig.title': 'Meilleures Alternatives à Lemon Squeezy & Calculateur 2026',
      'mig.lead': 'Réduisez vos frais effectifs de ~7,5% à 4,5%–5,5% avec notre checklist de migration sans interruption.',
      'mig.freeTag': 'STACK DE MIGRATION 100% GRATUIT',
      'mig.freeTitle': 'Le Chemin le Plus Rapide hors de Lemon Squeezy',
      'footer.terms': 'Conditions',
      'footer.privacy': 'Confidentialité',
      'footer.disclosure': 'Transparence',
      'dyn.morYes': 'MoR Taxes Incluses',
      'dyn.morNo': 'Taxes DIY',
      'dyn.lowest': 'Moins Cher',
      'dyn.sunset': 'Arrêt Prévu',
      'dyn.effPrefix': 'Taux effectif : ',
      'dyn.switchPrefix': 'Passer de '
    }
  };

  const PHRASES = {
    'Home': { zh: '首页', 'zh-TW': '首頁', ja: 'ホーム', ko: '홈', es: 'Inicio', de: 'Start', fr: 'Accueil' },
    'Providers': { zh: '支付平台', 'zh-TW': '支付平台', ja: 'プロバイダー', ko: '플랫폼', es: 'Proveedores', de: 'Anbieter', fr: 'Prestataires' },
    'Comparisons': { zh: '平台对比', 'zh-TW': '平台對比', ja: '比較', ko: '비교', es: 'Comparativas', de: 'Vergleiche', fr: 'Comparatifs' },
    'Pricing Benchmarks': { zh: '客单价基准', 'zh-TW': '客單價基準', ja: '価格帯ベンチマーク', ko: '가격대 벤치마크', es: 'Referencias de Precio', de: 'Preis-Benchmarks', fr: 'Benchmarks Tarifaires' },
    'Global Tax': { zh: '全球税费', 'zh-TW': '全球稅費', ja: '各国税制', ko: '글로벌 세무', es: 'Impuestos Globales', de: 'Globale Steuern', fr: 'Taxes Mondiales' },
    'Includes Hidden +1.5% Intl & +0.5% Sub Add-Ons': { zh: '含隐藏 +1.5% 国际卡与 +0.5% 订阅加收', 'zh-TW': '含隱藏 +1.5% 國際卡與 +0.5% 訂閱加收', ja: '隠れた +1.5% 海外・+0.5% サブスク加算込み', ko: '숨은 +1.5% 해외·+0.5% 구독 수수료 포함', es: 'Incluye Recargos Ocultos +1.5% Intl y +0.5% Sub', de: 'Inkl. versteckter +1,5% Auslands- & +0,5% Abo-Gebühren', fr: 'Inclut Surcharges Cachées +1,5% Intl & +0,5% Abo' },
    'Global VAT / Sales Tax Comparison': { zh: '全球 VAT / 销售税合规对比', 'zh-TW': '全球 VAT / 銷售稅合規對比', ja: 'グローバル VAT・売上税比較', ko: '글로벌 VAT / 판매세 비교', es: 'Comparativa Global IVA / Sales Tax', de: 'Globaler USt- / Sales-Tax-Vergleich', fr: 'Comparatif Mondial TVA / Sales Tax' },
    'Quick Decision Matrix: Which Replacement Fits You?': { zh: '快速决策矩阵：你该选哪家替代平台？', 'zh-TW': '快速決策矩陣：您該選哪家替代平台？', ja: 'クイック選定マトリクス：最適な移行先は？', ko: '빠른 선택 매트릭스: 어떤 대안이 맞을까?', es: 'Matriz de Decisión Rápida: ¿Qué Reemplazo Elegir?', de: 'Entscheidungsmatrix: Welcher Ersatz passt zu Ihnen?', fr: 'Matrice de Décision : Quel Remplaçant Choisir ?' },
    '4-Phase Zero-Downtime Subscription Migration Checklist': { zh: '4 阶段零停机订阅迁移实操清单', 'zh-TW': '4 階段零停機訂閱遷移實操清單', ja: '無停止サブスク移行 4フェーズチェックリスト', ko: '4단계 무중단 구독 이전 체크리스트', es: 'Lista de Migración en 4 Fases Sin Inactividad', de: '4-Phasen-Checkliste für Zero-Downtime-Migration', fr: 'Checklist de Migration en 4 Phases Sans Coupure' },
    'Replacement Provider': { zh: '替代平台', 'zh-TW': '替代平台', ja: '移行先候補', ko: '대체 플랫폼', es: 'Proveedor Reemplazo', de: 'Ersatzanbieter', fr: 'Remplaçant' },
    'Effective Fee': { zh: '真实综合费率', 'zh-TW': '真實綜合費率', ja: '実質手数料率', ko: '실질 수수료율', es: 'Comisión Efectiva', de: 'Effektive Gebühr', fr: 'Taux Effectif' },
    'Monthly Fees': { zh: '月扣手续费', 'zh-TW': '月扣手續費', ja: '月間手数料', ko: '월 수수료', es: 'Comisiones / Mes', de: 'Gebühren / Mo', fr: 'Frais Mensuels' },
    'Annual Delta vs LS': { zh: '对比 LS 年差额', 'zh-TW': '對比 LS 年差額', ja: 'LS 比 年間差額', ko: 'LS 대비 연간 차액', es: 'Diferencia Anual vs LS', de: 'Jahresdifferenz vs. LS', fr: 'Écart Annuel vs LS' },
    'Global Tax': { zh: '全球税费', 'zh-TW': '全球稅費', ja: 'グローバル税務', ko: '글로벌 세무', es: 'Impuestos Globales', de: 'Globale Steuer', fr: 'Taxes Mondiales' },
    'Yes (MoR)': { zh: '是 (MoR 代缴)', 'zh-TW': '是 (MoR 代繳)', ja: '対応 (MoR)', ko: '지원 (MoR)', es: 'Sí (MoR)', de: 'Ja (MoR)', fr: 'Oui (MoR)' },
    'No (DIY Tax)': { zh: '否 (自行报税)', 'zh-TW': '否 (自行報稅)', ja: '非対応 (自社申告)', ko: '미지원 (DIY)', es: 'No (DIY)', de: 'Nein (DIY)', fr: 'Non (DIY)' },
    'Strengths': { zh: '核心优势', 'zh-TW': '核心優勢', ja: '強み', ko: '장점', es: 'Fortalezas', de: 'Stärken', fr: 'Points Forts' },
    'Trade-Offs & Limitations': { zh: '权衡与局限', 'zh-TW': '權衡與局限', ja: '注意点・制約', ko: '한계 및 주의점', es: 'Limitaciones', de: 'Einschränkungen', fr: 'Limites' },
    'Factor': { zh: '对比维度', 'zh-TW': '對比維度', ja: '比較項目', ko: '비교 항목', es: 'Factor', de: 'Faktor', fr: 'Facteur' },
    'Headline Pricing': { zh: '标称费率', 'zh-TW': '標稱費率', ja: '公開料率', ko: '기본 요율', es: 'Tarifa Base', de: 'Listenpreis', fr: 'Tarif Affiché' },
    'International Surcharge': { zh: '国际卡加收', 'zh-TW': '國際卡加收', ja: '海外カード加算', ko: '해외 카드 할증', es: 'Recargo Internacional', de: 'Auslandszuschlag', fr: 'Surcharge Internationale' },
    'Subscription Add-On': { zh: '订阅附加费', 'zh-TW': '訂閱附加費', ja: 'サブスク加算', ko: '구독 추가 수수료', es: 'Recargo Suscripción', de: 'Abo-Zuschlag', fr: 'Supplément Abonnement' },
    'Monthly Platform Fee': { zh: '平台月租费', 'zh-TW': '平台月租費', ja: '月額基本料', ko: '월 플랫폼 비용', es: 'Cuota Mensual', de: 'Monatsgebühr', fr: 'Frais Mensuels Fixes' },
    'Global Tax (MoR)': { zh: '全球税务 (MoR)', 'zh-TW': '全球稅務 (MoR)', ja: 'グローバル税務 (MoR)', ko: '글로벌 세무 (MoR)', es: 'Impuestos (MoR)', de: 'Steuer (MoR)', fr: 'Taxes (MoR)' },
    'Payout Terms': { zh: '提现结算条款', 'zh-TW': '提現結算條款', ja: '出金条件', ko: '정산 조건', es: 'Condiciones de Retiro', de: 'Auszahlung', fr: 'Conditions de Virement' },
    'Annual Fee Savings Across 12 Revenue Scenarios': { zh: '12 种营收规模下的年度费率省钱对比', 'zh-TW': '12 種營收規模下的年度費率省錢對比', ja: '12 売上シナリオ別 年間手数料削減額', ko: '12가지 매출 시나리오별 연간 절감액', es: 'Ahorro Anual en 12 Escenarios de Ingresos', de: 'Jährliche Ersparnis in 12 Umsatzszenarien', fr: 'Économies Annuelles sur 12 Scénarios' },
    'Run Your Exact Numbers': { zh: '按你的真实业务数据实算', 'zh-TW': '依您的真實業務數據試算', ja: '自社の数値で詳細試算', ko: '내 실제 수치로 계산하기', es: 'Calcula tus Cifras Exactas', de: 'Eigene Zahlen berechnen', fr: 'Calculez Vos Chiffres Exacts' },
    'Registration & Economic Nexus Threshold': { zh: '税务注册与经济关联起征点', 'zh-TW': '稅務註冊與經濟關聯起徵點', ja: '税務登録・エコノミックネクサス基準', ko: '세무 등록 및 과세 기준액', es: 'Umbral de Registro y Nexo Económico', de: 'Registrierungs- & Nexus-Schwelle', fr: 'Seuil d’Enregistrement et Nexus' },
    'B2B Reverse Charge & Local Tax Mechanics': { zh: 'B2B 反向征收与本地税务机制', 'zh-TW': 'B2B 反向徵收與本地稅務機制', ja: 'B2B リバースチャージ・現地税制', ko: 'B2B 역과세 및 현지 세무 구조', es: 'Inversión del Sujeto Pasivo B2B e Impuestos', de: 'B2B Reverse-Charge & lokale Steuerregeln', fr: 'Autoliquidation B2B & Règles Locales' },
    'Related Global SaaS Tax Guides': { zh: '其他热门出海市场税务指南', 'zh-TW': '其他熱門出海市場稅務指南', ja: '関連する各国 SaaS 税制ガイド', ko: '관련 글로벌 SaaS 세무 가이드', es: 'Otras Guías Fiscales SaaS', de: 'Weitere SaaS-Steuerguides', fr: 'Autres Guides Fiscaux SaaS' },
    'Terms of Use, Privacy Policy & Affiliate Disclosure': { zh: '使用条款、隐私政策与联盟披露', 'zh-TW': '使用條款、隱私權政策與聯盟揭露', ja: '利用規約・プライバシーポリシー・広告表記', ko: '이용약관, 개인정보처리방침 및 제휴 고지', es: 'Términos de Uso, Privacidad y Divulgación', de: 'Nutzungsbedingungen, Datenschutz & Hinweis', fr: 'Conditions, Confidentialité et Transparence' },
    '1. Terms of Use & Tax Disclaimer': { zh: '1. 使用条款与税务免责声明', 'zh-TW': '1. 使用條款與稅務免責聲明', ja: '1. 利用規約・税務免責事項', ko: '1. 이용약관 및 세무 면책 조항', es: '1. Términos y Aviso Fiscal', de: '1. Nutzungsbedingungen & Steuerhinweis', fr: '1. Conditions et Avis Fiscal' },
    '2. Privacy Policy': { zh: '2. 隐私政策', 'zh-TW': '2. 隱私權政策', ja: '2. プライバシーポリシー', ko: '2. 개인정보처리방침', es: '2. Política de Privacidad', de: '2. Datenschutzerklärung', fr: '2. Politique de Confidentialité' },
    '3. Affiliate & Advertising Disclosure': { zh: '3. 联盟与广告披露', 'zh-TW': '3. 聯盟與廣告揭露', ja: '3. アフィリエイト・広告表記', ko: '3. 제휴 및 광고 고지', es: '3. Divulgación de Afiliados', de: '3. Affiliate- & Werbehinweis', fr: '3. Divulgation d’Affiliation' },
    'Start with Creem →': { zh: '前往 Creem 开通 →', 'zh-TW': '前往 Creem 開通 →', ja: 'Creem を始める →', ko: 'Creem 시작하기 →', es: 'Empezar con Creem →', de: 'Mit Creem starten →', fr: 'Démarrer avec Creem →' },
    'Explore Paddle →': { zh: '了解 Paddle →', 'zh-TW': '了解 Paddle →', ja: 'Paddle を見る →', ko: 'Paddle 알아보기 →', es: 'Explorar Paddle →', de: 'Paddle entdecken →', fr: 'Découvrir Paddle →' },
    'Cut FX Payout Fees →': { zh: '降低跨境结汇损耗 →', 'zh-TW': '降低跨境結匯損耗 →', ja: '為替手数料を削減 →', ko: '환전 수수료 절감 →', es: 'Reducir Comisiones FX →', de: 'FX-Gebühren senken →', fr: 'Réduire les Frais FX →' },
    'Open Global Account →': { zh: '开通全球收款账户 →', 'zh-TW': '開通全球收款帳戶 →', ja: 'グローバル口座開設 →', ko: '글로벌 계좌 개설 →', es: 'Abrir Cuenta Global →', de: 'Globales Konto öffnen →', fr: 'Ouvrir un Compte Global →' },
    'Lemon Squeezy Migration Guide (2026)': { zh: 'Lemon Squeezy 迁移指南 (2026)', 'zh-TW': 'Lemon Squeezy 遷移指南 (2026)', ja: 'Lemon Squeezy 移行ガイド (2026)', ko: 'Lemon Squeezy 이전 가이드 (2026)', es: 'Guía Migración Lemon Squeezy (2026)', de: 'Lemon Squeezy Migrations-Guide (2026)', fr: 'Guide Migration Lemon Squeezy (2026)' },
    'Lemon Squeezy Sunset Action Guide': { zh: 'Lemon Squeezy 关停迁移实操指南', 'zh-TW': 'Lemon Squeezy 關閉遷移實操指南', ja: 'Lemon Squeezy 終了対応ガイド', ko: 'Lemon Squeezy 종료 대응 가이드', es: 'Guía de Acción por Cierre de Lemon Squeezy', de: 'Aktionsguide zum Lemon-Squeezy-Ende', fr: 'Guide d’Action Arrêt Lemon Squeezy' },
    'Zero-Downtime Playbook': { zh: '零停机平滑迁移手册', 'zh-TW': '零停機平滑遷移手冊', ja: '無停止移行プレイブック', ko: '무중단 이전 플레이북', es: 'Guía Sin Tiempo de Inactividad', de: 'Zero-Downtime-Playbook', fr: 'Playbook Sans Coupure' },
    'Legal & Policies': { zh: '条款与政策', 'zh-TW': '條款與政策', ja: '規約・ポリシー', ko: '약관 및 정책', es: 'Legal y Políticas', de: 'Rechtliches', fr: 'Mentions Légales' },
    '100% Free Tool · Partner & Ad Compliance': { zh: '100% 免费工具 · 联盟与广告合规', 'zh-TW': '100% 免費工具 · 聯盟與廣告合規', ja: '完全無料ツール · 提携・広告表記', ko: '100% 무료 도구 · 제휴·광고 준수', es: 'Herramienta 100% Gratis · Cumplimiento', de: '100% Kostenlos · Compliance', fr: 'Outil 100% Gratuit · Conformité' },
    'Start Free with Creem (3.9%) →': { zh: '免费开通 Creem (3.9%) →', 'zh-TW': '免費開通 Creem (3.9%) →', ja: 'Creem を無料で始める (3.9%) →', ko: 'Creem 무료 시작 (3.9%) →', es: 'Empezar Gratis con Creem (3.9%) →', de: 'Kostenlos mit Creem starten (3,9%) →', fr: 'Démarrer Gratuit avec Creem (3,9%) →' },
    'Explore Paddle (B2B MoR) →': { zh: '了解 Paddle (B2B MoR) →', 'zh-TW': '了解 Paddle (B2B MoR) →', ja: 'Paddle を確認 (B2B MoR) →', ko: 'Paddle 알아보기 (B2B MoR) →', es: 'Explorar Paddle (B2B MoR) →', de: 'Paddle ansehen (B2B MoR) →', fr: 'Découvrir Paddle (B2B MoR) →' }
  };

  const PATTERNS = [
    { re: /^Updated ([0-9-]+)$/, map: { zh: '更新于 $1', 'zh-TW': '更新於 $1', ja: '更新 $1', ko: '업데이트 $1', es: 'Actualizado $1', de: 'Stand $1', fr: 'MàJ $1' } },
    { re: /^Effective: ([0-9-]+)$/, map: { zh: '生效日期：$1', 'zh-TW': '生效日期：$1', ja: '発効日: $1', ko: '시행일: $1', es: 'Vigente: $1', de: 'Gültig ab: $1', fr: 'En vigueur : $1' } },
    { re: /^(\d+) Platforms Modeled$/, map: { zh: '已精确建模 $1 家平台', 'zh-TW': '已精確建模 $1 家平台', ja: '$1 プラットフォーム対応', ko: '$1개 플랫폼 모델링', es: '$1 Plataformas Modeladas', de: '$1 Anbieter modelliert', fr: '$1 Plateformes Modélisées' } },
    { re: /^Head-to-Head SaaS Payment & MoR Comparisons \((\d+) Matchups\)$/, map: { zh: '主流 SaaS 支付与 MoR 一对一费率对比（$1 组）', 'zh-TW': '主流 SaaS 金流與 MoR 一對一費率對比（$1 組）', ja: '主要 SaaS 決済・MoR 1対1 比較（$1 組合せ）', ko: '주요 SaaS 결제·MoR 1:1 비교 ($1개 조합)', es: 'Comparativas Directas de Pagos SaaS y MoR ($1 Cruces)', de: 'Direkte SaaS-Zahlungs- & MoR-Vergleiche ($1 Paare)', fr: 'Comparatifs Directs Paiement SaaS & MoR ($1 Duels)' } },
    { re: /^(.+) Fees & Net Profit Calculator \(2026\)$/, map: { zh: '$1 2026 真实费率与到手净利计算器', 'zh-TW': '$1 2026 真實費率與到手淨利計算器', ja: '$1 2026年 実質手数料＆手取り計算機', ko: '$1 2026 실제 수수료 및 순수령액 계산기', es: 'Calculadora de Comisiones y Neto de $1 (2026)', de: '$1 Gebühren- & Nettogewinnrechner (2026)', fr: 'Calculateur de Frais et Net $1 (2026)' } },
    { re: /^(.+): Payment & MoR Fee Comparison Across 9 Providers$/, map: { zh: '$1：9 家支付与 MoR 平台真实费率对比', 'zh-TW': '$1：9 家金流與 MoR 平台真實費率對比', ja: '$1：9社 決済＆MoR 実質手数料比較', ko: '$1: 9개 결제·MoR 플랫폼 수수료 비교', es: '$1: Comparativa de Comisiones en 9 Proveedores', de: '$1: Gebührenvergleich über 9 Anbieter', fr: '$1 : Comparatif des Frais sur 9 Plateformes' } },
    { re: /^Simulate (.+) International Fee Impact$/, map: { zh: '模拟 $1 跨境费率影响', 'zh-TW': '模擬 $1 跨境費率影響', ja: '$1 の海外カード手数料影響をシミュレーション', ko: '$1 해외 결제 수수료 영향 시뮬레이션', es: 'Simular Impacto de Comisiones en $1', de: 'Internationale Gebühren für $1 simulieren', fr: 'Simuler l’Impact des Frais pour $1' } },
    { re: /^Top Compliance & Margin Pitfalls in (.+)$/, map: { zh: '$1 市场最常见的税务合规与利润陷阱', 'zh-TW': '$1 市場最常見的稅務合規與利潤陷阱', ja: '$1 市場で注意すべき税務・利益の落とし穴', ko: '$1 시장 주요 세무·마진 함정', es: 'Principales Riesgos Fiscales y de Margen en $1', de: 'Häufigste Steuer- & Margenfallen in $1', fr: 'Principaux Pièges Fiscaux et de Marge ($1)' } },
    { re: /^Save (\$.+\/yr)$/, map: { zh: '年省 $1', 'zh-TW': '年省 $1', ja: '年間 $1 節約', ko: '연간 $1 절약', es: 'Ahorra $1', de: 'Spart $1', fr: 'Économise $1' } },
    { re: /^Costs (\$.+\/yr) more$/, map: { zh: '年多花 $1', 'zh-TW': '年多花 $1', ja: '年間 $1 増', ko: '연간 $1 추가', es: 'Cuesta $1 más', de: 'Kostet $1 mehr', fr: 'Coûte $1 de plus' } },
    { re: /^Tax Rate: (.+)$/, map: { zh: '税率：$1', 'zh-TW': '稅率：$1', ja: '税率: $1', ko: '세율: $1', es: 'Tasa: $1', de: 'Steuersatz: $1', fr: 'Taux : $1' } },
    { re: /^(\d+)% Cross-Border Benchmark$/, map: { zh: '$1% 跨境交易基准', 'zh-TW': '$1% 跨境交易基準', ja: '海外決済比率 $1% 基準', ko: '해외 결제 $1% 기준', es: 'Referencia $1% Internacional', de: '$1% Auslandsanteil-Benchmark', fr: 'Référence $1% International' } }
  ];

  function getLang() {
    return window.__MS_LANG__ || 'en';
  }

  function t(key, fallback) {
    const lang = getLang();
    if (lang === 'en') return fallback;
    return (KEYS[lang] && KEYS[lang][key]) || fallback;
  }

  function translateRawText(raw, lang) {
    if (lang === 'en') return raw;
    const trimmed = raw.trim();
    if (!trimmed) return raw;
    if (PHRASES[trimmed] && PHRASES[trimmed][lang]) {
      return raw.replace(trimmed, PHRASES[trimmed][lang]);
    }
    for (let i = 0; i < PATTERNS.length; i++) {
      const p = PATTERNS[i];
      if (p.re.test(trimmed) && p.map[lang]) {
        return raw.replace(trimmed, trimmed.replace(p.re, p.map[lang]));
      }
    }
    return raw;
  }

  function translateBreadcrumb(el, lang) {
    el.childNodes.forEach((node) => {
      if (node.nodeType === 3) {
        if (node.__enOrig === undefined) node.__enOrig = node.nodeValue;
        const orig = node.__enOrig;
        if (lang === 'en') {
          node.nodeValue = orig;
        } else {
          const m = orig.match(/^(\s*\/\s*)(.+?)(\s*)$/);
          if (m) node.nodeValue = m[1] + translateRawText(m[2], lang) + m[3];
        }
      }
    });
  }

  function translateElementFallback(el, lang) {
    if (el.hasAttribute('data-i18n')) return;
    if (el.classList.contains('breadcrumb')) {
      translateBreadcrumb(el, lang);
      return;
    }
    if (el.children.length > 0 && !el.matches('td[colspan]')) return;
    if (el.dataset.enOrig === undefined) {
      el.dataset.enOrig = el.textContent;
    }
    const orig = el.dataset.enOrig;
    const next = lang === 'en' ? orig : translateRawText(orig, lang);
    if (el.textContent !== next) {
      el.textContent = next;
    }
  }

  let applying = false;

  function applyI18n(lang, emitEvent = true) {
    const valid = SUPPORTED.includes(lang) ? lang : 'en';
    applying = true;
    window.__MS_LANG__ = valid;
    try { localStorage.setItem('ms_lang', valid); } catch {}
    document.documentElement.lang = valid === 'zh' ? 'zh-CN' : valid;
    const sel = document.getElementById('lang-switch');
    if (sel && sel.value !== valid) sel.value = valid;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      if (el.dataset.enText === undefined) el.dataset.enText = el.textContent;
      const key = el.getAttribute('data-i18n');
      const next = valid === 'en' ? el.dataset.enText : (KEYS[valid]?.[key] || el.dataset.enText);
      if (el.textContent !== next) el.textContent = next;
    });

    document.querySelectorAll('header span, header a, main h1, main h2, main h3, main p, main th, main td, main span, main a, main button, main div, main option, footer a').forEach((el) => {
      if (el.closest('script, style, code')) return;
      translateElementFallback(el, valid);
    });

    applying = false;
    if (emitEvent) {
      window.dispatchEvent(new Event('ms:langchange'));
    }
  }

  function initI18n() {
    const qsLang = new URLSearchParams(window.location.search).get('lang');
    let saved = 'en';
    try { saved = localStorage.getItem('ms_lang') || 'en'; } catch {}
    const initial = SUPPORTED.includes(qsLang) ? qsLang : (SUPPORTED.includes(saved) ? saved : 'en');
    const sel = document.getElementById('lang-switch');
    sel?.addEventListener('change', (e) => applyI18n(e.target.value, true));
    applyI18n(initial, true);

    let timer = null;
    const obs = new MutationObserver(() => {
      if (applying || getLang() === 'en') return;
      clearTimeout(timer);
      timer = setTimeout(() => applyI18n(getLang(), false), 30);
    });
    const mainEl = document.querySelector('main');
    if (mainEl) obs.observe(mainEl, { childList: true, subtree: true });
  }

  window.__MS_I18N__ = { t, getLang, applyI18n, initI18n };
})();
`;
