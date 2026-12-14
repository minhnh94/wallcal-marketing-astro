import type { Locale } from '../i18n';

// FAQ shown on every home page. Edit all languages together.
// Menu and settings names match the app's localized strings and macOS 26.
type QA = { question: string; answer: string };
export type FAQEntry = { id: string } & Record<Locale, QA>;

export const faq: FAQEntry[] = [
  {
    id: 'restore-purchase',
    en: {
      question: 'Why can’t I restore my purchase although I did make the purchase before?',
      answer: 'Please verify if you’re signing in to the Mac App Store with the Apple ID you used to make the in-app purchase.',
    },
    de: {
      question: 'Warum kann ich meinen Kauf nicht wiederherstellen, obwohl ich ihn bereits getätigt habe?',
      answer: 'Bitte prüfe, ob du im Mac App Store mit der Apple-ID angemeldet bist, mit der du den In-App-Kauf getätigt hast.',
    },
    fr: {
      question: 'Pourquoi ne puis-je pas restaurer mon achat alors que je l’ai déjà effectué ?',
      answer: 'Vérifiez que vous êtes bien connecté au Mac App Store avec l’identifiant Apple utilisé lors de l’achat intégré.',
    },
    es: {
      question: '¿Por qué no puedo restaurar mi compra aunque ya la hice anteriormente?',
      answer: 'Comprueba que hayas iniciado sesión en el Mac App Store con el mismo Apple ID que usaste para hacer la compra dentro de la app.',
    },
    ja: {
      question: '以前に購入したのに、購入を復元できないのはなぜですか？',
      answer: 'App内課金を行ったときと同じApple IDで、Mac App Storeにサインインしているかご確認ください。',
    },
    ko: {
      question: '이전에 구매했는데 구매 복원이 되지 않는 이유는 무엇인가요?',
      answer: '앱 내 구매를 진행했던 동일한 Apple ID로 Mac App Store에 로그인되어 있는지 확인해 주세요.',
    },
    zh: {
      question: '我之前已经购买过，为什么无法恢复购买？',
      answer: '请确认你在 Mac App Store 登录的 Apple ID 与进行 App 内购买时使用的是同一个。',
    },
    'zh-hant': {
      question: '我之前已經購買過，為什麼無法回復購買項目？',
      answer: '請確認你在 Mac App Store 登入的 Apple ID 與當時進行 App 內購買的是同一個帳號。',
    },
  },
  {
    id: 'google-outlook',
    en: {
      question: 'How can I get WallCal to display my Google/Outlook calendars?',
      answer: 'Please go to System Settings > Internet Accounts and sign in to your Google/Microsoft account, and enable Calendar/Reminder inside each account afterwards.',
    },
    de: {
      question: 'Wie zeigt WallCal meine Google-/Outlook-Kalender an?',
      answer: 'Öffne Systemeinstellungen > Internetaccounts, melde dich mit deinem Google-/Microsoft-Account an und aktiviere anschließend in jedem Account Kalender/Erinnerungen.',
    },
    fr: {
      question: 'Comment afficher mes calendriers Google ou Outlook dans WallCal ?',
      answer: 'Ouvrez Réglages Système > Comptes Internet, connectez-vous à votre compte Google ou Microsoft, puis activez Calendriers et Rappels dans chaque compte.',
    },
    es: {
      question: '¿Cómo puedo hacer que WallCal muestre mis calendarios de Google u Outlook?',
      answer: 'Ve a Ajustes del Sistema > Cuentas de internet, inicia sesión en tu cuenta de Google o Microsoft y activa Calendarios y Recordatorios en cada cuenta.',
    },
    ja: {
      question: 'Google/OutlookのカレンダーをWallCalに表示するには？',
      answer: '「システム設定」>「インターネットアカウント」でGoogle/Microsoftアカウントにサインインし、各アカウントでカレンダー/リマインダーを有効にしてください。',
    },
    ko: {
      question: 'Google/Outlook 캘린더를 WallCal에 표시하려면 어떻게 해야 하나요?',
      answer: '시스템 설정 > 인터넷 계정으로 이동해 Google 또는 Microsoft 계정에 로그인한 뒤, 각 계정에서 캘린더 및 미리 알림을 켜 주세요.',
    },
    zh: {
      question: '如何让 WallCal 显示我的 Google/Outlook 日历？',
      answer: '请前往“系统设置”>“互联网账户”，登录你的 Google/Microsoft 账户，然后在每个账户中启用日历/提醒事项。',
    },
    'zh-hant': {
      question: '如何讓 WallCal 顯示我的 Google/Outlook 行事曆？',
      answer: '請前往「系統設定」>「網際網路帳號」，登入你的 Google 或 Microsoft 帳號，接著在各個帳號中開啟行事曆與提醒事項。',
    },
  },
  {
    id: 'subscription',
    en: {
      question: 'Is WallCal a subscription or one-time purchase?',
      answer: 'Currently, WallCal offers features as distinct add-ons, which necessitate a one-time in-app purchase for lifetime access. New features may be introduced as separate add-ons and sold individually. For Setapp users, WallCal is available at no extra cost.',
    },
    de: {
      question: 'Ist WallCal ein Abo oder ein Einmalkauf?',
      answer: 'Derzeit bietet WallCal Funktionen als einzelne Add-ons an, die per einmaligem In-App-Kauf dauerhaft freigeschaltet werden. Neue Funktionen können als separate Add-ons erscheinen und einzeln verkauft werden. Für Setapp-Nutzer ist WallCal ohne Aufpreis enthalten.',
    },
    fr: {
      question: 'WallCal fonctionne-t-il par abonnement ou par achat unique ?',
      answer: 'Actuellement, WallCal propose des fonctionnalités sous forme d’extensions distinctes, accessibles à vie via un achat intégré unique. De nouvelles fonctionnalités pourront être proposées dans des extensions séparées vendues individuellement. Pour les abonnés Setapp, WallCal est inclus sans frais supplémentaires.',
    },
    es: {
      question: '¿WallCal es una suscripción o un pago único?',
      answer: 'Actualmente, WallCal ofrece funciones como complementos independientes mediante una compra única dentro de la app con acceso de por vida. Las nuevas funciones pueden lanzarse como complementos aparte y venderse por separado. Para usuarios de Setapp, WallCal está incluido sin coste adicional.',
    },
    ja: {
      question: 'WallCalはサブスクリプションですか？買い切りですか？',
      answer: '現在WallCalは、機能ごとに個別の拡張として提供しており、一度きりのApp内課金で永久に利用できます。新しい機能は別の拡張として追加され、個別に販売される場合があります。Setappユーザーは追加料金なしでWallCalを利用できます。',
    },
    ko: {
      question: 'WallCal은 구독형인가요, 일회성 구매인가요?',
      answer: '현재 WallCal은 기능을 개별 애드온 형태로 제공하며, 한 번의 앱 내 구매로 평생 이용할 수 있습니다. 향후 새로운 기능은 별도의 애드온으로 출시되어 개별 판매될 수 있습니다. Setapp 구독자라면 추가 비용 없이 WallCal을 이용하실 수 있습니다.',
    },
    zh: {
      question: 'WallCal 是订阅制还是一次性购买？',
      answer: '目前 WallCal 以独立插件的形式提供功能，只需一次性 App 内购买即可永久使用。新功能可能会以单独的插件推出并单独销售。Setapp 用户无需额外付费即可使用 WallCal。',
    },
    'zh-hant': {
      question: 'WallCal 是訂閱制還是一次性買斷？',
      answer: '目前 WallCal 以獨立附加功能的方式提供進階功能，只需一次性 App 內購買即可終身使用。未來的新功能可能會作為獨立附加功能推出並分開販售。Setapp 會員則無須額外付費即可完整使用 WallCal。',
    },
  },
  {
    id: 'no-events',
    en: {
      question: 'I don’t see any events or reminders being shown on WallCal?',
      answer: 'Please check if you already granted calendar or reminder access permission to WallCal in System Settings > Privacy & Security > Calendars (or Reminders).',
    },
    de: {
      question: 'In WallCal werden keine Termine oder Erinnerungen angezeigt?',
      answer: 'Bitte prüfe unter Systemeinstellungen > Datenschutz & Sicherheit > Kalender (bzw. Erinnerungen), ob du WallCal den Zugriff erlaubt hast.',
    },
    fr: {
      question: 'Aucun événement ni rappel n’apparaît dans WallCal ?',
      answer: 'Vérifiez que vous avez autorisé l’accès de WallCal dans Réglages Système > Confidentialité et sécurité > Calendriers (ou Rappels).',
    },
    es: {
      question: '¿No veo ningún evento ni recordatorio en WallCal?',
      answer: 'Comprueba que hayas concedido permiso de acceso a WallCal en Ajustes del Sistema > Privacidad y seguridad > Calendarios (o Recordatorios).',
    },
    ja: {
      question: 'WallCalに予定やリマインダーが表示されません。',
      answer: '「システム設定」>「プライバシーとセキュリティ」>「カレンダー」（または「リマインダー」）で、WallCalへのアクセスを許可しているかご確認ください。',
    },
    ko: {
      question: 'WallCal에 이벤트나 미리 알림이 표시되지 않아요.',
      answer: '시스템 설정 > 개인정보 보호 및 보안 > 캘린더(또는 미리 알림)에서 WallCal의 접근 권한이 허용되어 있는지 확인해 주세요.',
    },
    zh: {
      question: 'WallCal 上没有显示任何事件或提醒事项？',
      answer: '请在“系统设置”>“隐私与安全性”>“日历”（或“提醒事项”）中确认已授予 WallCal 访问权限。',
    },
    'zh-hant': {
      question: 'WallCal 上沒有顯示任何行程或提醒事項？',
      answer: '請前往「系統設定」>「隱私權與安全性」>「行事曆」（或「提醒事項」），確認已授予 WallCal 取用權限。',
    },
  },
  {
    id: 'free-trial',
    en: {
      question: 'Do you offer add-on function’s free trial?',
      answer: 'For now we cannot offer in-app free trial, but you can take a look at each add-on’s feature description and preview before making purchase! Alternatively you can try WallCal for free through Setapp (please scroll up to see the Setapp link). Please contact us at support@wallcal.app if you still have any question or concern.',
    },
    de: {
      question: 'Gibt es eine kostenlose Testversion der Add-ons?',
      answer: 'Eine Testphase in der App können wir derzeit leider nicht anbieten. Du kannst dir aber vor dem Kauf die Funktionsbeschreibung und Vorschau jedes Add-ons ansehen! Alternativ kannst du WallCal kostenlos über Setapp testen (den Setapp-Link findest du weiter oben). Bei weiteren Fragen oder Anliegen schreib uns an support@wallcal.app.',
    },
    fr: {
      question: 'Proposez-vous un essai gratuit des extensions ?',
      answer: 'Nous ne pouvons pas encore proposer d’essai gratuit intégré, mais vous pouvez consulter la description et l’aperçu de chaque fonctionnalité avant d’acheter ! Vous pouvez aussi essayer WallCal gratuitement via Setapp (le lien se trouve en haut de cette page). N’hésitez pas à nous écrire à support@wallcal.app pour toute question.',
    },
    es: {
      question: '¿Ofrecen una prueba gratuita de los complementos?',
      answer: 'Por ahora no podemos ofrecer una prueba gratuita dentro de la app, pero puedes revisar la descripción y vista previa de cada función antes de comprar. También puedes probar WallCal gratis a través de Setapp (encontrarás el enlace más arriba). Si tienes cualquier otra duda, escríbenos a support@wallcal.app.',
    },
    ja: {
      question: '拡張機能の無料トライアルはありますか？',
      answer: '現在、App内での無料トライアルは提供していませんが、購入前に各拡張の機能説明とプレビューをご確認いただけます。また、Setappを通じてWallCalを無料でお試しいただくこともできます（Setappのリンクはこのページの上部にあります）。ご不明な点があれば support@wallcal.app までお問い合わせください。',
    },
    ko: {
      question: '애드온 기능의 무료 체험을 제공하나요?',
      answer: '현재 앱 내 무료 체험은 제공하지 않지만, 구매 전에 각 애드온의 기능 설명과 미리보기를 확인해 보실 수 있습니다. 또는 Setapp을 통해 WallCal을 무료로 체험해 보실 수도 있습니다(페이지 상단의 Setapp 링크 참고). 궁금한 점이 있으시면 support@wallcal.app으로 문의해 주세요.',
    },
    zh: {
      question: '插件功能提供免费试用吗？',
      answer: '目前我们无法提供 App 内免费试用，但你可以在购买前查看每个插件的功能介绍和预览！你也可以通过 Setapp 免费试用 WallCal（Setapp 链接见本页上方）。如仍有任何疑问，请发邮件至 support@wallcal.app。',
    },
    'zh-hant': {
      question: '附加功能有提供免費試用嗎？',
      answer: '目前尚未提供 App 內免費試用，但你可以在購買前先瀏覽每項附加功能的介紹與預覽！你也可以透過 Setapp 免費試用 WallCal（Setapp 連結在本頁上方）。若仍有任何疑問，歡迎寄信至 support@wallcal.app。',
    },
  },
  {
    id: 'edit-events',
    en: {
      question: 'Does WallCal support adding new events/reminders, or editing existing events/reminders?',
      answer: 'Yes. Double-click a day on the desktop (or click once while WallCal is in front) to add an event or to-do, and click an existing one to edit it. You can try the panel for free; saving and deleting need the Expert Calendar add-on. The pencil switch next to Today turns desktop clicks off.',
    },
    de: {
      question: 'Kann ich in WallCal neue Termine/Erinnerungen hinzufügen oder bestehende bearbeiten?',
      answer: 'Ja. Doppelklicke auf dem Schreibtisch auf einen Tag (oder klicke einmal, wenn WallCal im Vordergrund ist), um einen Termin oder ein To-do hinzuzufügen, und klicke auf einen bestehenden Eintrag, um ihn zu bearbeiten. Das Fenster kannst du kostenlos ausprobieren; zum Speichern und Löschen brauchst du das Experten-Kalender-Add-on. Der Stift-Schalter neben „Heute“ schaltet Klicks auf dem Schreibtisch aus.',
    },
    fr: {
      question: 'Peut-on ajouter ou modifier des événements et rappels dans WallCal ?',
      answer: 'Oui. Double-cliquez sur un jour du bureau (ou cliquez une fois lorsque WallCal est au premier plan) pour ajouter un événement ou une tâche, et cliquez sur un élément existant pour le modifier. Vous pouvez essayer le panneau gratuitement ; l’enregistrement et la suppression nécessitent l’extension Calendrier Expert. Le bouton crayon à côté de « Aujourd’hui » désactive les clics sur le bureau.',
    },
    es: {
      question: '¿WallCal permite añadir nuevos eventos/recordatorios o editar los existentes?',
      answer: 'Sí. Haz doble clic en un día del escritorio (o un solo clic cuando WallCal esté en primer plano) para añadir un evento o tarea, y haz clic en uno existente para editarlo. Puedes probar el panel gratis; guardar y eliminar requieren el complemento Calendario Experto. El interruptor del lápiz junto a «Hoy» desactiva los clics en el escritorio.',
    },
    ja: {
      question: 'WallCalで予定やリマインダーを追加・編集できますか？',
      answer: 'はい。デスクトップで日付をダブルクリック（WallCalが最前面ならシングルクリック）すると予定やTo-doを追加でき、既存の項目をクリックすると編集できます。パネルは無料で試せますが、保存と削除にはExpert Calendar拡張が必要です。「今日」の横にあるペンのスイッチで、デスクトップでのクリックをオフにできます。',
    },
    ko: {
      question: 'WallCal에서 새 이벤트나 미리 알림을 추가하거나 기존 항목을 편집할 수 있나요?',
      answer: '네. 데스크탑에서 날짜를 이중 클릭하거나(WallCal이 맨 앞에 있을 때는 한 번 클릭) 이벤트나 할 일을 추가하고, 기존 항목을 클릭해 바로 편집할 수 있습니다. 패널은 무료로 체험할 수 있으며 저장 및 삭제에는 Expert 캘린더 애드온이 필요합니다. ‘오늘’ 옆의 연필 스위치로 데스크탑 클릭을 끌 수 있습니다.',
    },
    zh: {
      question: 'WallCal 支持添加新的事件/提醒事项，或编辑现有事件/提醒事项吗？',
      answer: '支持。在桌面上连按某一天（WallCal 置于最前时单击即可）即可添加事件或待办，点按已有项目即可编辑。面板可免费试用，保存和删除需要 Expert 日历插件。“今天”旁边的铅笔开关可关闭桌面点按。',
    },
    'zh-hant': {
      question: 'WallCal 支援新增或編輯行程與提醒事項嗎？',
      answer: '支援。在桌面上連按任一天（WallCal 置頂時按一下即可）就能新增行程或待辦事項，點按現有項目即可編輯。面板可免費試用，儲存與刪除則需要 Expert 行事曆附加功能。「今天」旁的鉛筆開關可關閉桌面點按。',
    },
  },
  {
    id: 'move-monitor',
    en: {
      question: 'Can I move WallCal to the monitor of my choice?',
      answer: 'Yes! When you reposition WallCal (see “How can I reposition WallCal?”) you can drag it to the destination monitor to place it there.',
    },
    de: {
      question: 'Kann ich WallCal auf einen Monitor meiner Wahl verschieben?',
      answer: 'Ja! Wenn du WallCal verschiebst (siehe „Wie kann ich WallCal verschieben?“), ziehst du es einfach auf den gewünschten Monitor.',
    },
    fr: {
      question: 'Puis-je déplacer WallCal sur le moniteur de mon choix ?',
      answer: 'Oui ! Lorsque vous déplacez WallCal (voir « Comment déplacer WallCal ? »), faites-le simplement glisser vers l’écran souhaité.',
    },
    es: {
      question: '¿Puedo mover WallCal al monitor que prefiera?',
      answer: '¡Sí! Cuando cambies la posición de WallCal (consulta «¿Cómo puedo mover WallCal?»), puedes arrastrarlo directamente al monitor donde quieras colocarlo.',
    },
    ja: {
      question: 'WallCalを好きなモニタに移動できますか？',
      answer: 'はい！WallCalの位置を変更するとき（「WallCalの位置を変更するには？」を参照）、移動先のモニタまでドラッグすれば、そこに配置できます。',
    },
    ko: {
      question: 'WallCal을 원하는 모니터로 옮길 수 있나요?',
      answer: '네! WallCal의 위치를 옮길 때(‘WallCal의 위치는 어떻게 옮기나요?’ 참고) 원하는 모니터로 드래그해 배치하면 됩니다.',
    },
    zh: {
      question: '可以把 WallCal 移到我想要的显示器上吗？',
      answer: '可以！调整 WallCal 位置时（参见“如何调整 WallCal 的位置？”），把它拖到目标显示器即可。',
    },
    'zh-hant': {
      question: '可以把 WallCal 移到我想要的顯示器嗎？',
      answer: '可以！調整 WallCal 位置時（參見「如何移動 WallCal 的位置？」），直接拖移到目標顯示器即可。',
    },
  },
  {
    id: 'reposition',
    en: {
      question: 'How can I reposition WallCal?',
      answer: 'After putting it in frontmost state (by using “Toggle frontmost state / Resize” in the menu bar), click anywhere inside the calendar and drag to reposition, like how you do to position windows.',
    },
    de: {
      question: 'Wie kann ich WallCal verschieben?',
      answer: 'Stelle WallCal zuerst in den Vordergrund (über „Kalender in den Vordergrund stellen / Anpassen“ in der Menüleiste). Klicke dann irgendwo in den Kalender und ziehe ihn an die gewünschte Stelle – wie bei einem Fenster.',
    },
    fr: {
      question: 'Comment déplacer WallCal ?',
      answer: 'Passez-le d’abord au premier plan (via « Mettre au premier plan / Redimensionner » dans la barre des menus), puis cliquez n’importe où dans le calendrier et faites-le glisser, comme une fenêtre classique.',
    },
    es: {
      question: '¿Cómo puedo mover WallCal?',
      answer: 'Primero tráelo al frente (usando «Traer al frente / Cambiar tamaño» en la barra de menús), luego haz clic en cualquier parte del calendario y arrástralo para colocarlo donde quieras, como cualquier ventana.',
    },
    ja: {
      question: 'WallCalの位置を変更するには？',
      answer: 'メニューバーの「カレンダーを画面の最前にする・サイズ変更」でWallCalを最前面にしたあと、カレンダー内の任意の場所をクリックしてドラッグすれば、ウインドウと同じように位置を変更できます。',
    },
    ko: {
      question: 'WallCal의 위치는 어떻게 옮기나요?',
      answer: '메뉴 막대에서 “캘린더 최상단 표시 전환 / 크기 조절”을 눌러 맨 앞으로 가져온 다음, 캘린더 안의 아무 곳이나 클릭해 일반 윈도우처럼 드래그해 옮기면 됩니다.',
    },
    zh: {
      question: '如何调整 WallCal 的位置？',
      answer: '先通过菜单栏中的“切换日历的最前显示状态/调整大小”将其置于最前，然后在日历内任意位置点击并拖动即可调整位置，就像移动窗口一样。',
    },
    'zh-hant': {
      question: '如何移動 WallCal 的位置？',
      answer: '先透過選單列中的「切換置頂狀態 / 調整大小」將它移到最前，接著點按行事曆內任意位置並拖移即可，就像移動一般視窗一樣。',
    },
  },
  {
    id: 'resize',
    en: {
      question: 'How can I resize WallCal?',
      answer: 'After putting it in frontmost state (by using “Toggle frontmost state / Resize” in the menu bar), hover over its edge and drag to resize, like how you do to resize windows.',
    },
    de: {
      question: 'Wie kann ich die Größe von WallCal ändern?',
      answer: 'Stelle WallCal zuerst in den Vordergrund (über „Kalender in den Vordergrund stellen / Anpassen“ in der Menüleiste). Bewege dann den Zeiger auf den Rand und ziehe, um die Größe zu ändern – wie bei einem Fenster.',
    },
    fr: {
      question: 'Comment redimensionner WallCal ?',
      answer: 'Passez-le d’abord au premier plan (via « Mettre au premier plan / Redimensionner » dans la barre des menus), placez le pointeur sur un bord et faites glisser, comme pour redimensionner une fenêtre.',
    },
    es: {
      question: '¿Cómo puedo cambiar el tamaño de WallCal?',
      answer: 'Primero tráelo al frente (usando «Traer al frente / Cambiar tamaño» en la barra de menús), sitúa el cursor sobre un borde y arrastra para ajustar su tamaño, como con cualquier ventana.',
    },
    ja: {
      question: 'WallCalのサイズを変更するには？',
      answer: 'メニューバーの「カレンダーを画面の最前にする・サイズ変更」でWallCalを最前面にしたあと、端にポインタを合わせてドラッグすれば、ウインドウと同じようにサイズを変更できます。',
    },
    ko: {
      question: 'WallCal의 크기는 어떻게 조절하나요?',
      answer: '메뉴 막대에서 “캘린더 최상단 표시 전환 / 크기 조절”을 눌러 맨 앞으로 가져온 다음, 가장자리에 포인터를 올리고 일반 윈도우처럼 드래그해 크기를 조절하세요.',
    },
    zh: {
      question: '如何调整 WallCal 的大小？',
      answer: '先通过菜单栏中的“切换日历的最前显示状态/调整大小”将其置于最前，然后将指针移到边缘并拖动即可调整大小，就像调整窗口大小一样。',
    },
    'zh-hant': {
      question: '如何調整 WallCal 的大小？',
      answer: '先透過選單列中的「切換置頂狀態 / 調整大小」將它移到最前，接著將指標移至邊緣並拖移即可調整大小，就像調整一般視窗一樣。',
    },
  },
  {
    id: 'settings',
    en: {
      question: 'Where can I access WallCal settings?',
      answer: 'Look for the WallCal icon in the menu bar. That is the entry to all WallCal settings.',
    },
    de: {
      question: 'Wo finde ich die Einstellungen von WallCal?',
      answer: 'Klicke auf das WallCal-Symbol in der Menüleiste. Dort erreichst du alle Einstellungen.',
    },
    fr: {
      question: 'Où trouver les réglages de WallCal ?',
      answer: 'Cliquez sur l’icône WallCal dans la barre des menus : tous les réglages y sont accessibles.',
    },
    es: {
      question: '¿Dónde puedo acceder a los ajustes de WallCal?',
      answer: 'Busca el icono de WallCal en la barra de menús. Desde ahí accedes a todos los ajustes.',
    },
    ja: {
      question: 'WallCalの設定はどこにありますか？',
      answer: 'メニューバーのWallCalアイコンをクリックしてください。すべての設定はそこから開けます。',
    },
    ko: {
      question: 'WallCal 설정은 어디에서 열 수 있나요?',
      answer: '메뉴 막대의 WallCal 아이콘을 클릭하세요. 모든 WallCal 설정에 바로 접근할 수 있습니다.',
    },
    zh: {
      question: '在哪里可以打开 WallCal 设置？',
      answer: '在菜单栏中找到 WallCal 图标，所有设置都从这里进入。',
    },
    'zh-hant': {
      question: '在哪裡可以打開 WallCal 設定？',
      answer: '在選單列找到 WallCal 圖示並點按，即可進入所有設定。',
    },
  },
];
