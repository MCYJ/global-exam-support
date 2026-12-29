(() => {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("app");
  const app = raw && /^[a-z0-9-]{1,40}$/.test(raw) ? raw : null;
  if (!app) return;

  const iosListings = {
    "glb-0007": {
      name: "PBA Business Analysis Prep",
      url: "https://apps.apple.com/us/app/pba-business-analysis-prep/id6795573749",
      linkLabel: "View on the US App Store",
    },
    "glb-2463": {
      name: "Finland Hunting Exam Prep",
      url: "https://apps.apple.com/fi/app/finland-hunting-exam-prep/id6801895338",
      linkLabel: "View on the Finnish App Store",
    },
    "glb-2464": {
      name: "GQ ESOL Reading E2",
      url: "https://apps.apple.com/gb/app/gq-esol-reading-e2/id6801917236",
    },
    "glb-2465": {
      name: "NCFE EL 1 Functional Skills",
      url: "https://apps.apple.com/gb/app/ncfe-el-1-functional-skills/id6801920142",
    },
    "glb-2466": {
      name: "ESB Speech Grade 8 Prep",
      url: "https://apps.apple.com/gb/app/esb-speech-grade-8-prep/id6801923388",
    },
    "glb-2487": {
      name: "WSET Level 1 Award in Beer",
      url: "https://apps.apple.com/us/app/wset-level-1-award-in-beer/id6807272310",
      linkLabel: "View on the US App Store",
    },
    "glb-2489": {
      name: "Carta de Caçador Portugal",
      url: "https://apps.apple.com/pt/app/carta-de-ca%C3%A7ador-portugal/id6801904047",
      linkLabel: "Ver na App Store de Portugal",
    },
    "glb-2510": {
      name: "Dance Grade 6 Companion",
      url: "https://apps.apple.com/us/app/dance-grade-6-companion/id6807275950",
      linkLabel: "View on the US App Store",
    },
    "glb-2512": {
      name: "SIAS L2 Nuclear Industry",
      url: "https://apps.apple.com/us/app/sias-l2-nuclear-industry/id6807276557",
      linkLabel: "View on the US App Store",
    },
    "glb-2665": {
      name: "Solo Grade 3 Study",
      url: "https://apps.apple.com/gb/app/solo-grade-3-study/id6829988691",
    },
    "glb-2683": {
      name: "Solo Dance G5 Evidence Study",
      url: "https://apps.apple.com/gb/app/solo-dance-g5-evidence-study/id6829989008",
    },
    "glb-2692": {
      name: "Musical Theatre Entry 3 Study",
      url: "https://apps.apple.com/gb/app/musical-theatre-entry-3-study/id6829991437",
    },
    "glb-3009": {
      name: "ボイラー整備 学習ノート",
      url: "https://apps.apple.com/jp/app/%E3%83%9C%E3%82%A4%E3%83%A9%E3%83%BC%E6%95%B4%E5%82%99-%E5%AD%A6%E7%BF%92%E3%83%8E%E3%83%BC%E3%83%88/id6826655478",
      linkLabel: "View on the Japan App Store",
    },
  };
  const listing = Object.prototype.hasOwnProperty.call(iosListings, app)
    ? iosListings[app]
    : null;

  const reference = document.querySelector("#app-reference");
  if (reference) {
    reference.textContent = app === "kor-0258"
      ? "청소년상담사 1급 필기·면접 (KOR-0258) · app.mcyj.examprep.kor0258"
      : listing ? `${listing.name} (${app.toUpperCase()})` : app;
  }

  const intro = document.querySelector("#support-intro");
  if (intro) intro.textContent = listing
    ? `Help for ${listing.name} by RushLabs.`
    : `Help for RushLabs app ${app}.`;

  // Start paid download support
  if (intro && !listing) {
    const paid = {
  "kor-0331": [
    "TAT 1급 원가공방",
    {
      "ko": "전표의 금액은 만원 단위입니다. 기초 재고와 당기 증가액을 더하고 기말 재고를 빼세요. 숫자판에서 결과를 입력한 뒤 계산 확인을 누르세요. 제조업에서는 다음 단계로 이동할 때 금액이 자동 반영됩니다. 계산법에서 가정을 확인하고 장부의 오답에서 다시 도전할 수 있습니다."
    }
  ],
  "glb-1122": [
    "Parcel Radio: Entry 1 English",
    {
      "en": "Tap Listen to hear the call. Tap Normal to switch to Slow and listen again. Show text displays the instruction if you cannot hear it. Choose the parcel and town, then tap Send parcel. Use Log and Retry to revisit a mistake."
    }
  ],
  "glb-0743": [
    "Letter Loft: Entry 3 English",
    {
      "en": "Drag a word onto a row or tap the up and down arrows. Compare the highlighted letters from top to bottom. Check order explains the first pair that needs attention. Open Shelves and select Retry to revisit a missed set. Turn off Highlight letters to practise without colour hints."
    }
  ],
  "glb-0626": [
    "Metric Wharf: Entry 3 Maths",
    {
      "en": "Read the first scale mark and the tick value. In Match, set the scale to the requested amount. In Add, add the delivery to the initial reading. Drag the pointer or use plus and minus, then choose Check reading. Reset restores the initial reading. Open Jobs and select Retry to revisit mistakes."
    }
  ],
  "glb-0836": [
    "Tenfold Grove: Entry 1 Maths",
    {
      "en": "Tap an empty space to add one apple or tap a fruit to remove one in Pack and Pick. The plus and minus buttons do the same. In Sort, tap just the round red apples. In Compare, count apples first and choose fewer, equal or more. Use Tasks and choose Retry to revisit mistakes."
    }
  ],
  "kor-0006": [
    "빅데이터분석기사 분포 실험실",
    {
      "ko": "민트색 막대 아래의 숫자를 선택하고 더하기나 빼기 버튼으로 빈도를 바꾸세요. 막대를 직접 끌어도 됩니다. 세 개의 통계량이 모두 목표에 도달하면 정답 확인을 누르세요. 자유 실험에서는 고정된 막대 없이 모든 값을 바꿀 수 있습니다."
    }
  ],
  "glb-0775": [
    "Quarter Stop: Entry 2 Maths",
    {
      "en": "Use Hour to change the hour and drag the long red hand to a quarter. Check AM or PM before tapping Check ticket. In Read clock tickets the dial stays still while the buttons change your digital answer. For calendar practice, open All tickets and select Dates. Entered dates use day/month/year order."
    }
  ],
  "kor-0106": [
    "실내건축기사 평면공방",
    {
      "ko": "설계대에서 빈칸을 누르거나 가구를 끌어 이동하세요. 민트색 벽에 긴 변을 붙이고 회색 고정물과 화살표 통로를 피하세요. 회전과 위치 힌트를 활용해 세 조건을 맞힌 뒤 배치 검사를 누르세요. 축척은 실제 길이를 축척 분모로 나누고, 면적은 가로와 세로를 각각 m로 바꿔 곱합니다."
    }
  ],
  "kor-0335": [
    "ADsP 노트 - 분류 실험실",
    {
      "ko": "분류 기준을 움직여 보세요. 예측이 바뀐 표본을 찾아 혼동 행렬의 숫자와 비교하세요."
    }
  ],
  "kor-0333": [
    "SQLD 노트 - 집계 실험실",
    {
      "ko": "주문표의 빈칸을 찾고 COUNT(*)와 COUNT(price)의 결과를 비교하세요. 오류를 신고할 때는 선택한 열과 예상한 행 수를 알려 주세요."
    }
  ],
  "kor-0336": [
    "ADP 분석실 - 교차검증",
    {
      "ko": "검증용 표본을 바꿔 가며 오차를 비교하세요. 같은 결과를 재현하려면 선택한 표본을 함께 기록해 주세요."
    }
  ],
  "kor-0334": [
    "SQLP 튜닝랩 - 실행 계획",
    {
      "ko": "주문 검색 조건과 인덱스를 바꾸고 실행 계획을 비교하세요. 문의할 때는 검색 범위와 선택한 인덱스를 함께 알려 주세요."
    }
  ],
  "kor-0337": [
    "DAsP 모델링 공방",
    {
      "ko": "업무 규칙을 읽고 두 대상이 반드시 연결돼야 하는지 판단해 보세요. 헷갈리는 경우 연결이 하나도 없는 경우를 떠올려 보세요."
    }
  ],
  "kor-0039": [
    "전자기사 회로 실험실",
    {
      "ko": "회로 그림에서 입력과 출력을 먼저 구별하세요. 결과가 예상과 다르면 계산에 쓴 값과 단위를 함께 알려 주세요."
    }
  ],
  "kor-0077": [
    "정밀측정산업기사 눈금랩",
    {
      "ko": "버니어와 마이크로미터 중 하나를 고르세요. 먼저 눈금을 읽은 뒤 영점 오차를 빼세요. 음수라면 보정값의 부호에 유의하세요."
    }
  ],
  "kor-0100": [
    "승강기산업기사 계산 연습실",
    {
      "ko": "승객 질량을 바꿔 빈 카와 승객의 질량을 더한 값이 균형추 질량과 얼마나 다른지 살펴보세요. 문제를 신고할 때는 층과 입력값을 적어 주세요."
    }
  ],
  "kor-0330": [
    "FAT 2급 오늘의 분개장",
    {
      "ko": "거래 내용을 읽고 계정을 고르세요. 이미 발생한 외상매출금을 회수하는 거래인지 새로 매출이 발생하는 거래인지 구별해 보세요."
    }
  ],
  "kor-0328": [
    "전산회계 2급 전표수리소",
    {
      "ko": "거래 내역에서 수량과 단가를 곱한 뒤 전표의 금액과 대조하세요. 오류 신고에는 실제 장부나 고객 정보를 첨부하지 마세요."
    }
  ],
  "kor-0293": [
    "사이연습 - 한국어 띄어쓰기",
    {
      "ko": "연습에서 새 문장 풀기를 누르세요. 표시된 위치에서 붙여 쓰기 또는 띄어 쓰기를 선택하면 해설이 보입니다. 틀린 문장은 오답에서 다시 맞히면 사라져요. 이미 맞힌 문장은 XP가 다시 쌓이지 않습니다."
    }
  ],
  "kor-0348": [
    "GTQ 2급 레이어 공방",
    {
      "ko": "레이어 효과를 하나씩 바꿔 포스터를 비교하세요. 원하는 결과가 나오지 않으면 선택한 레이어와 효과를 확인하세요.",
      "en": "Change one layer effect at a time. If the poster looks different than expected, check which layer you selected before adjusting its hue or shadow."
    }
  ],
  "kor-0187": [
    "미용사 실기 스튜디오",
    {
      "ko": "슬라이더로 커트 선을 돌리거나 색상환에서 색을 고르세요. 대칭 문제에서는 세로 중심선 양쪽의 방향을 비교하세요.",
      "vi": "Kéo thanh trượt để xoay đường cắt hoặc chọn màu trên vòng màu. Với bài đối xứng, hãy so sánh hai bên của trục dọc.",
      "zh": "拖动滑块旋转剪发线，或在色环上选择颜色。练习镜像时，请比较垂直中轴线两侧的方向。"
    }
  ],
  "glb-1173": [
    "Recital Run: Grade 5",
    {
      "en": "Enter four titles in Plan and tap Start run. Alternate End piece and Begin next piece, then tap Finish run. Runs shows the three transitions separately. There is no recording or microphone access."
    }
  ],
  "glb-1256": [
    "Chronicle: UK History Practice",
    {
      "cy": "Trefnwch y digwyddiadau yn ôl amser. Os oes problem, nodwch y ddau ddigwyddiad a’r blynyddoedd a ddangosir.",
      "gd": "Cuir na tachartasan ann an òrdugh ùine. Ma tha duilgheadas ann, innis dhuinn dè an dà thachartas agus dè na bliadhnaichean a nochd.",
      "en": "Compare the events in chronological order. If you get an unexpected result, check the years shown and include the two events in your report."
    }
  ],
  "glb-0307": [
    "Fieldwork Core Maths",
    {
      "en": "Start with the quantities in the scenario. Check that your units agree before comparing answers. Include the scenario name and units when reporting a problem."
    }
  ],
  "glb-0349": [
    "Orbit Further Maths",
    {
      "en": "Check the direction of rotation and the starting coordinates before moving the point. For help, tell us the starting point and the transformation."
    }
  ],
  "glb-0667": [
    "Proof Desk: Level 1 English",
    {
      "en": "Choose a text, read the whole sentence, then try an edit. Compare your choice with the explanation before moving to the next passage."
    }
  ],
  "glb-1413": [
    "Poštni izziv A2–B1",
    {
      "sl": "Odpri sporočilo in poišči podatke o času in kraju. Če želiš prijaviti napako, navedi naslov vaje in opiši težavo."
    }
  ],
  "glb-1779": [
    "Evidence Lab for MYP",
    {
      "en": "Choose an investigation and compare the evidence. Check which variable changed and whether another factor might explain the result.",
      "fr": "Choisissez une enquête et comparez les données. Repérez la variable qui a changé et cherchez une autre explication possible.",
      "es": "Elige una investigación y compara los datos. Identifica qué variable cambió y busca otra posible explicación del resultado."
    }
  ],
  "glb-0812": [
    "Prep Board: Food Handler",
    {
      "en": "In Boards, assign each ingredient to a board. For help, include the ingredient and board you selected.",
      "ko": "도마 연습에서 각 재료에 맞는 도마를 고르세요. 문의할 때는 재료와 선택한 도마를 알려 주세요.",
      "vi": "Chọn thớt cho từng nguyên liệu. Khi cần trợ giúp, hãy ghi tên nguyên liệu và thớt đã chọn.",
      "es": "Elige una tabla para cada ingrediente. Si necesitas ayuda, indica el ingrediente y la tabla seleccionada.",
      "zh": "为每种食材选择砧板。需要帮助时，请说明食材和你选择的砧板。"
    }
  ],
  "jp-boki3": [
    "仕訳日和 - 簿記3級の練習帳",
    {
      "ja": "取引の前と後で何が増えたかを確認してから、借方と貸方を選びましょう。お問い合わせには選んだ勘定科目をお書きください。"
    }
  ],
  "jp-cost": [
    "焼き菓子の原価ノート - 原価計算初級",
    {
      "ja": "販売数や単価を一つずつ変えて、焼き菓子の利益を比べてください。計算結果については、入力した数量と金額をお知らせください。"
    }
  ],
  "jp-boki2": [
    "決算パズル 簿記2級の計算練習",
    {
      "ja": "計算の前に、どの会社の取引かを確認してください。お問い合わせには、選んだ論点と計算に使った数値をお書きください。"
    }
  ],
  "jp-ipa-ip": [
    "IT路線図 - ITパスポート用語と実践",
    {
      "ja": "身近な場面から練習を始め、用語とその使い方を結び付けてみましょう。お問い合わせには場面と用語をお知らせください。"
    }
  ],
  "glb-0699": [
    "Tilewright: Level 2 Maths",
    {
      "en": "Tap solid squares to count tiles. Choose the floor area, then tap Measure trim and follow every gold edge. Open the grid counter at the top to choose a room or retry a missed plan."
    }
  ],
  "glb-1543": [
    "Spin Atlas: Level 1 Maths",
    {
      "en": "Count the gold dots and all equal slices on wheel A. Set the fraction with the plus and minus controls, tap Check, then repeat for B. Choose A, Equal or B and compare the bars. Tap the grid counter to revisit pairs."
    }
  ],
  "glb-0983": [
    "Ink Verdict: Level 2 English",
    {
      "en": "Choose a line in a letter. Mark it as a fact, judgement or proposal. Tap Next line to continue. After both letters, compare the views. Use the top counter to retry an issue and the book to review definitions."
    }
  ],
  "glb-1542": [
    "Word Shift: Level 1 English",
    {
      "en": "Read the underlined word in its sentence. Reveal a clue, then choose the matching noun or verb meaning. Tap the bookmark to save both uses. The books counter opens My words, with search, Saved and Retry filters."
    }
  ],
  "kor-0256": [
    "물류관리사 발주연구소",
    {
      "ko": "막대나 더하기·빼기 버튼을 눌러 연간 관련 비용이 가장 낮은 주문량을 고르세요. 주문량 확인 후 하루 출고량에 입고 소요일을 곱하고 안전재고를 더하세요. 상단의 함수 버튼은 계산 원리, 목록 버튼은 오답과 전체 사례를 엽니다."
    }
  ],
  "kor-0020": [
    "무선설비기사 파형실",
    {
      "ko": "분홍 곡선이 민트색 파형의 바깥선을 따라가도록 슬라이더를 조절한 뒤 변조도 확인을 누르세요. 측파대 문제에서 주파수를 고르면 두 단계의 풀이를 확인할 수 있습니다. 함수 버튼은 공식, 격자 버튼은 신호 목록과 다시 도전을 엽니다."
    }
  ],
  "glb-0996": [
    "Stall Street: Break-Even Lab",
    {
      "en": "Drag the sales slider until revenue first covers total cost. Use plus or minus for single units. Check sales, then use the new closing quantity to calculate profit or loss. Tap the progress count to revisit stalls or Cymraeg to switch to Welsh.",
      "cy": "Llusgwch y llithrydd nes bod y refeniw yn talu cyfanswm y gost am y tro cyntaf. Defnyddiwch y botymau plws a minws i newid y nifer fesul uned. Dewiswch Gwirio gwerthiant, yna defnyddiwch y nifer wrth gau i gyfrifo elw neu golled. Tapiwch y rhif cynnydd i ailymweld â stondinau."
    }
  ],
  "glb-1229": [
    "Cash Current: Forecast Lab",
    {
      "en": "Add the customer receipt and supplier payment in the months when cash changes hands. The bars update as you go. Add each month’s net flow to the previous balance, then select the lowest closing amount. Tap the progress count to retry forecasts.",
      "cy": "Cofnodwch y derbyniad gan y cwsmer a’r taliad i’r cyflenwr yn y misoedd pan fydd yr arian yn newid dwylo. Mae’r bariau’n newid wrth i chi weithio. Adiwch lif net pob mis at y balans blaenorol, yna dewiswch y balans cau isaf."
    }
  ],
  "glb-0454": [
    "Reply Studio: Listening Lab",
    {
      "en": "Read the message or tap the speaker to hear it. Tap Normal to slow down the next reading. Choose a reply and identify the skill it uses. The bookmark saves a scene and the progress counter opens Saved, Retry and All scenes. Speech is optional and uses the device voice."
    }
  ],
  "kor-0326": [
    "전산세무 2급 공정노트",
    {
      "ko": "생산 기록에서 기초·기말 재공품의 가공 완성도를 읽으세요. 재료비와 가공비 환산량을 차례로 고른 뒤 다른 방법과 비교를 켜면 같은 자료를 다른 방식으로 계산합니다. 책 버튼은 계산 원리, 진행 숫자는 다시 풀기와 공정 목록을 엽니다."
    }
  ],
  "glb-1341": [
    "Flux Bench: Logic Gates",
    {
      "en": "In Drill, read A and B and choose LOW or HIGH. For two gates, solve X first, then use it to find Y. In Lab, tap any input to flip it, or select a truth table row and tap Practise selected row. Guide opens a working example of each gate. Retry mistakes appears after an incorrect answer and clears as you solve those rows."
    }
  ],
  "glb-0700": [
    "Limit Line: Tolerance Lab",
    {
      "en": "Read the nominal width, subtract the lower allowance and add the upper allowance. Pick both limits before checking five measured parts. Choose Within at either exact boundary. The summary lists each difference. Notebook opens a fresh example of each type. Retry flagged prints reopens an unfinished drawing after a mistake."
    }
  ],
  "jp-intro": [
    "簿記初級 月末の試算表",
    {
      "ja": "仕訳の借方と貸方を確認し、試算表の空欄に金額を数字だけで入力します。迷ったら「ヒント」で計算式を確認できます。「完了」でキーボードを閉じ、「答え合わせ」を押します。間違えた問題は「復習」から解き直せます。"
    }
  ],
  "jp-ipa-fe": [
    "基本情報 科目B アルゴリズムトレース",
    {
      "ja": "「累積和」などのテーマを選び、「進む」で配列や変数の変化を確認します。前のステップに戻って値を見比べ、最後に結果を選んでください。一覧に戻るにはグリッドのボタンを使います。"
    }
  ],
  "glb-0884": [
    "Cuecraft: Stage Directions",
    {
      "en": "Look at the stage from the audience. Stage right is on your left. Downstage is near you. Tap a mark for each of the four cues. Show labels adds position codes and Playbill explains them. Tap Replay after the fourth cue to see the sequence. Revisit missed scenes takes you back to an unfinished exercise."
    }
  ],
  "glb-2778": [
    "Subnet Loom: IPv4 Lab",
    {
      "en": "Tap the lower row to change the fourth octet. For the first /26, turn off 16, 4 and 1, then tap Check address. Use Continue for broadcast and the two hosts. Open Prefix lab to compare masks. Finish a missed block to review it.",
      "ja": "下の段で第4オクテットを変更します。最初の /26 では16、4、1をオフにして「答え合わせ」を押します。「次へ」で残りのアドレスを求め、「実験室」でマスクを比較できます。間違えた問題は最後まで解いてから復習できます。"
    }
  ],
  "glb-2868": [
    "Span Trail: Critical Path",
    {
      "en": "Use plus and minus to set the finish day and tap Check days. Next, tap every zero-float task, including both branches if they tie. In Delay studio extend one task to compare the baseline and new finish. Choose Back to plan to continue. Complete a missed plan to review it."
    }
  ],
  "glb-2880": [
    "Driftboard: Kanban Lab",
    {
      "en": "Tap all matching cards and choose Check answer. On day 8, Print, Cut and Frame are active. Use Next challenge to practice throughput, age and cycle time. Drag the Time machine slider to replay each day. Return with Back to challenge. Finish a board to retry mistakes."
    }
  ],
  "glb-1377": [
    "Rayplot: Algebra Lines",
    {
      "en": "Use plus and minus to aim the line through both gold points. Each gradient tap changes m by 0.5. On the first line set m to 1 and c to 1, then tap Check line. Move P to y = 5 and tap Check point. Show steps explains the rise and run. Finish the line to retry mistakes."
    }
  ],
  "glb-0737": [
    "Rootkiln: Quadratic Forge",
    {
      "en": "Choose the number of distinct real roots and tap Check count. In the first puzzle choose 2, then use tiles 2 and 3 to match sum 5 and product 6. Tap Check factors. For a repeated factor tap a tile twice. For no real roots, complete the square to find the minimum. Use Show hint or Undo while solving."
    }
  ],
  "glb-0839": [
    "Slipmatch: Bookkeeping Lab",
    {
      "en": "Match entries by name and signed amount. In Case 1 tap Fee and Interest in Bank and check. Tap Deposit and Cheque in Cash book and check. Choose £738 and check the receipt. How it works explains each step. Tap a selected entry again to remove it, or finish a case to revisit mistakes."
    }
  ],
  "glb-0840": [
    "Paperpress: Invoice Practice",
    {
      "en": "Choose Invoice for a sale on credit and Credit note for a return. Enter amounts without a currency symbol. In Job 1 check Invoice, then enter 54, 10.80 and 64.80 in order. Use backspace to edit a number. Show hint explains the calculation and Next job moves on after the total."
    }
  ],
  "glb-0876": [
    "Bitloom: Binary and BCD",
    {
      "en": "The first target is 42. Light 32, 8 and 2 and tap Check binary. For BCD, light 4 in TENS and 2 in ONES, then tap Check BCD. Next pair opens 79. Use Show hint to see the weights. Retry missed pairs at the end of the run."
    }
  ],
  "glb-1090": [
    "Quillshift: Apostrophe Lab",
    {
      "en": "Tap the letter just before the missing apostrophe. On line one, tap r in bakers and then Check edit. Tap Next line and choose the first e in Were. If the word needs no apostrophe, choose No mark needed. Use Show clue for a rule. Retry missed lines at the end."
    }
  ],
  "glb-0704": [
    "Pivotdeck: Joint Motion",
    {
      "en": "Drag the timeline to the left to see the start angle, then use the play triangle. For Elbow choose Flexion and 70°. Tap Next motion, then choose Adduction and 60° for Shoulder. Show clue explains the direction. Revisit missed motions after the 60 cases."
    }
  ],
  "glb-0756": [
    "Playlens: Case Notes",
    {
      "en": "Read notes A and B. Choose Parallel for Blocks and Associative for Art table, then tap Check pair. Tap Next pair and try Onlooker for Sand tray and Co-operative for Music. Use Guide to compare the stage descriptions. Tap either note to change a tag. Retry missed pairs after pair 25."
    }
  ],
  "glb-0831": [
    "Pawtrace: Activity Budgets",
    {
      "en": "On Rabbit, tap the Rest samples at 00:00, 01:30, 02:30 and 03:30. Slide Your estimate to 40% and tap Check budget. Read the chart and tap Next watch. For Red fox, mark the four Feed samples and select 40%. Tap Ethogram for the observation key. Review missed watches after the final chart."
    }
  ],
  "kor-0291": [
    "한국사 흐름첩 - 한능검 심화 연습",
    {
      "ko": "첫 문제에서 3번 뗀석기를 선택하고 정답 확인을 누르세요. 다음 문제는 2번 간석기입니다. 다섯 문제를 푼 뒤 연표 잇기에서 뗀석기, 빗살무늬 토기, 비파형 동검 순으로 누르고 순서 확인을 선택하세요. 선택한 카드를 다시 누르면 취소됩니다. 마지막 장을 마치면 틀린 문제만 다시 풀 수 있습니다. 국사편찬위원회와 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0102": [
    "반력공방 - 건축기사 단순보 연습",
    {
      "ko": "첫 문제에서 아래 슬라이더나 더하기 버튼으로 오른쪽 반력 B를 4 kN으로 맞추고 평형 확인을 누르세요. 다음 문제에서는 B가 10 kN입니다. 하중 실험실에서 위치를 바꿔 양쪽 반력을 비교하세요. 문제로 복귀하면 이전 입력이 유지됩니다. 한국산업인력공단과 무관한 학습용 앱입니다."
    }
  ],
  "glb-0717": [
    "Slovopis: Slovak Interview",
    {
      "sk": "V časti Rozhovor odpovedzte nahlas a otvorte pomôcku. V časti Čítanie prečítajte jeden z dvoch príbehov. Spustite písanie, napíšte krátke zhrnutie a porovnajte ho so šiestimi bodmi. Výber iného textu vymaže predchádzajúce zhrnutie. Aplikácia nie je prepojená so štátnymi orgánmi.",
      "en": "In Rozhovor, answer aloud and reveal the hint. In Čítanie read one of two stories. Start writing with Začať písať, enter a summary and compare it with six points. Selecting another text clears your summary after confirmation. The app is in Slovak and independent of government authorities."
    }
  ],
  "glb-0405": [
    "Scatterdock: Lab Statistics",
    {
      "en": "Choose 15.00 mm for the first mean. Read the working below the answer and tap Next set. In Spread lab select a reading and move the slider to compare the mean and sample standard deviation. Reset readings restores the four original values. Missed sets are available after the round."
    }
  ],
  "glb-0381": [
    "Jointplay: Sport Anatomy",
    {
      "en": "In Phases label the three sections of Curl sequence as Concentric, Isometric and Eccentric. Tap Check sequence for the explanation. Key explains the index. Quiz opens the movement player and Atlas lets you compare opposites. Tap Retry traces after a miss."
    }
  ],
  "glb-0402": [
    "Caseweave: Applied Law",
    {
      "en": "In The pier gate, mark sentence B, tap Classify and select Distinguishing. Use the bookmark to save a file. Glossary explains all eight terms. At the end of the round, replay missed or saved files. All cases are invented for study and do not provide legal advice."
    }
  ],
  "glb-0414": [
    "Lifefold: PIES Revision",
    {
      "en": "Start with Mina at age 1. Select Emotional for the first story, then tap Next card. Use the name menu to switch people, or Compare to explore both lives at a single stage. Review missed cards reopens observations that need another attempt. These are fictional study examples, not developmental assessments."
    }
  ],
  "kor-0050": [
    "컷셋공방 - 건설안전기사 결함수",
    {
      "ko": "실험실에서 A만 켜고 조합 확인을 누른 뒤 B를 더 켜서 비교하세요. 풀이법에서 예제 직접 풀기를 누르고 A와 B를 함께 켜거나 C만 켜서 두 가지 최소 컷셋을 찾아보세요. 기록에서 틀린 결함수만 볼 수 있습니다. 정부 기관 및 한국산업인력공단과 무관한 학습용 앱입니다."
    }
  ],
  "kor-0339": [
    "원가항로 - ERP정보관리사 회계 1급",
    {
      "ko": "의자 공장에서 원재료를 선택하고 +10을 두 번 누르면 기말 원재료가 70만원이 되고 제품매출원가는 540만원으로 줄어듭니다. 초기값 복원으로 돌아가세요. 60문항에서 첫 문제를 풀고 기록에서 오답을 다시 풀 수 있습니다. 한국생산성본부와 무관한 학습용 앱입니다."
    }
  ],
  "kor-0343": [
    "순서직조 - ERP정보관리사 생산 1급",
    {
      "ko": "작업대에서 첫 과제의 B 오른쪽 아래 화살표를 누르면 순서가 A, C, B로 바뀝니다. 전체 완료 시각이 29분에서 25분이 되면 순서 채점을 누르세요. 풀이법에서 C의 대기 이유를 확인할 수 있습니다. 한국생산성본부와 무관한 독립 학습 앱입니다."
    }
  ],
  "glb-1403": [
    "Chordbay: Triad Studio",
    {
      "en": "In Studio, tap Target, then choose C, E and G for the first C major chord. The first pad sets the bass. In Listen, compare the three examples with In steps. Check Silent Mode and media volume if needed. Missed chords appear in Library under Revisit."
    }
  ],
  "glb-1015": [
    "Framefin: Shot Lab",
    {
      "en": "In Brief 1, tap the upper left crossing, choose 16:9 and keep Deep selected. Tap Check frame. For Brief 2, place the kite at the upper right, select 4:3 and try Shallow. Open Album to see completed frames or retry a missed brief. No camera is needed."
    }
  ],
  "glb-1321": [
    "Cellskate: Formula Lab",
    {
      "en": "For the first copy from C3 to D4, tap B2 and then E2. Select Check formula to compare both addresses. Under Locks, tap Reset lab and then Column to see why the letter stays fixed. Use Record and Revisit only to find missed copies."
    }
  ],
  "glb-0860": [
    "Tilltide: Cash Flow Practice",
    {
      "en": "Choose Open case and tap the largest adverse change. For Case 1 tap Sales, then Build plan. Switch on Early collection and Rent extension only. Test plan compares the two closes and fees. Use Home and Retry misses to revisit errors."
    }
  ],
  "glb-0768": [
    "Runvector: Motion Lab",
    {
      "en": "Choose Start shuttle, then play or drag along the track. On Shuttle 1 select 4 for speed and 2 for velocity. Tap Check motion for the calculations. From Home, use Motion notes for an example or Fix misses after an incorrect answer."
    }
  ],
  "kor-0075": [
    "단차공방 - 컴퓨터응용선반기능사",
    {
      "ko": "도면 풀기를 누르고 단면 보기로 두 원의 크기를 비교하세요. 도면 1은 B 구간 길이 24, A·B 사이 단차 8을 선택한 뒤 치수 확인을 누릅니다. 틀린 도면은 처음으로 돌아가 오답 다시 풀기에서 연습할 수 있습니다."
    }
  ],
  "kor-0030": [
    "위상노트 - 전기산업기사 회로이론",
    {
      "ko": "파형 실험실에서 공진 맞추기를 누르면 전압과 전류가 동상이 됩니다. 처음으로 돌아가 문제 풀기를 누르세요. 1번은 5 Ω, 2 A, 뒤짐을 고른 뒤 풀이 확인을 누릅니다. 틀린 회로는 오답 복습에서 다시 풀 수 있습니다."
    }
  ],
  "glb-0765": [
    "Stafflens: Turnover Lab",
    {
      "en": "Tap Compare teams. For Case 1 choose Jade, 8 and Jade, then Check comparison. Switch the chart from Rates to Leavers. In What if? select Jade and set Fewer leavers to 3 to see a revised rate of 12.5%. Home opens your progress and any missed cases."
    }
  ],
  "glb-0701": [
    "Cogtempo: Gear Lab",
    {
      "en": "Tap Start challenge. Drag through an input turn. For Train 1 choose 60 rpm and Anticlockwise, then tap Check train. Read the calculation and follow each change of direction. From Home open Gear bench to add an idler or reverse the input. Retry misses appears after an incorrect attempt."
    }
  ],
  "glb-1820": [
    "Turnchime: Listen & Navigate",
    {
      "en": "Tap Start listening and Listen. Turn on Slow to replay at a slower speed or use Show text. From Bank tap Hotel then Library, then Check route. Choose Speak the way back, describe the return trip aloud and tap Hear an example. Use Retry routes from Home after a missed route."
    }
  ],
  "glb-0838": [
    "PantryPair: Pack Planner",
    {
      "en": "Tap Build a basket. Add one Small and one Large pack of oats. Check basket shows 850 g for £3.10. Tap Compare packs and change Quantity to 1200 g. Both plans now use two large packs. Return with Back to results. After a missed order, tap Home and Retry orders."
    }
  ],
  "glb-0829": [
    "Quadfolio: Product Matrix",
    {
      "en": "Tap Sort a product. For Backpack, compare 36% with 24% and growth of 14% with the 10% exercise line. Choose Star and Check placement. Open Change the market and lower growth to 5% to see Cash cow. Use Reset values to restore the case. Missed cases are under Retry cards on Home."
    }
  ],
  "glb-0674": [
    "Cluepost: B1 Reading",
    {
      "en": "Tap Read a message. For Library choose B and tap Check meaning. Read the highlighted words and the explanation, then tap Save clue. In Saved clues tap Show answer to check your memory. Home lets you continue to the next message or Retry misses after a mistake."
    }
  ],
  "glb-0837": [
    "Callscope: Referee Review",
    {
      "en": "Tap Start review. In Report 1 set Correct calls to 5, choose Missed foul and tap Check report. Open Inspect incidents and select 7 to see an extra whistle. Use Cymraeg for Welsh.",
      "cy": "Tapiwch Dechrau adolygu. Yn Adroddiad 1 dewiswch 5 penderfyniad cywir a Camwedd a gollwyd. Tapiwch Gwirio’r adroddiad. Agorwch Archwilio digwyddiadau a dewiswch 7 i weld chwiban ddiangen."
    }
  ],
  "glb-0828": [
    "Rotapitch: Station Planner",
    {
      "en": "Tap Start planning. In Plan 1 use Rotate row once and set Minutes per round to 6. Tap Check plan then Time lab. Increase Change time to 2 to see the session reach 22 minutes. Tap Cymraeg for Welsh.",
      "cy": "Tapiwch Dechrau cynllunio. Yng Nghynllun 1 tapiwch Cylchdroi rhes unwaith a gosodwch 6 munud fesul rownd. Tapiwch Gwirio’r cynllun ac yna Lab amser. Newidiwch Amser newid i 2 i weld sesiwn 22 munud."
    }
  ],
  "glb-1353": [
    "Teamreach: Sport Access",
    {
      "en": "Tap Choose support. Select Kit loans and Travel pass in Club 1, then Check choices. Budget lab shows how £150 can include Late session. Tap Cymraeg to switch languages.",
      "cy": "Tapiwch Dewis cymorth. Dewiswch Benthyca cit a Tocyn teithio yng Nghlwb 1. Tapiwch Gwirio dewisiadau. Yn Lab cyllideb codwch y terfyn i £150 i gynnwys Sesiwn hwyr."
    }
  ],
  "glb-1005": [
    "Framecue: Shot Studio",
    {
      "en": "Tap Start directing. For Brief 1 choose Full, Left and Amber, then Check shot. After a miss toggle Show my shot to compare the framing. Tap Home and Retry briefs to try again. In Free framing change the view and toggle Thirds grid. No camera access is needed."
    }
  ],
  "glb-0780": [
    "PaybackArc: Cash Timeline",
    {
      "en": "Tap Start a case. For Print press drag the Month slider to 18 and tap Check month. Tap Change the cost, then press plus six times to compare £4,800 with £4,200. Use Reset cost to restore the original. Tap Home and Retry cases to revisit mistakes."
    }
  ],
  "glb-1004": [
    "Spanloom: Team Maps",
    {
      "en": "Tap Start mapping. Select Lea, Max and Ben below Sol, then Check team. Use Next map for a new chart or Home and Retry maps for mistakes. In Move staff tap Lea to change both spans, then Reset teams."
    }
  ],
  "glb-0727": [
    "Paceplot: Motion Lab",
    {
      "en": "Tap Start plotting. For each section multiply the mean of the two speeds by the time interval. On Run 1 enter 12, 18 and 8 metres. Choose Check distances and Replay motion. Drag the time slider or change a speed, then use Reset graph. Open Retry runs on the home screen for missed graphs."
    }
  ],
  "glb-0879": [
    "Massmosaic: Atom Builder",
    {
      "en": "Tap Build an atom. In O–16 set 8 neutrons, then use the electron controls to add 2 in Shell 1 and 6 in Shell 2. Tap Check atom and Compare isotopes. Select O–18 to see two extra neutrons. Use Home and Retry atoms to revisit missed models."
    }
  ],
  "glb-0725": [
    "Tidalgrid: Sport Graphs",
    {
      "en": "Choose Read a trace. Count complete waves and drag across a peak to read volume. Multiply the count by four, then by mL per breath and divide by 1000. For trace 1 enter 3 cycles and 500 mL. Tap 6 then 0 for 6.0 L/min. Choose Check trace and Compare curves. Use Retry traces on the home screen for missed graphs."
    }
  ],
  "kor-0109": [
    "표고노트 - 토목기사 수준측량",
    {
      "ko": "노선 1 연습하기를 누르고 후시와 전시의 가로선이 가리키는 눈금을 읽으세요. 한 눈금은 1 cm입니다. 출발 표고에 후시를 더하고 전시를 뺀 뒤 슬라이더와 1 cm 버튼으로 표고를 맞추세요. 표고 확인을 누르면 계산 결과가 나옵니다. 노선 목록의 측량 야장 읽는 법에서 각 지점의 계산을 확인할 수 있습니다. 한국산업인력공단·큐넷과 무관한 독립 학습 앱입니다. 실제 현장 측량용이 아닙니다."
    }
  ],
  "kor-0071": [
    "공차맞춤 - 기계설계산업기사 끼워맞춤",
    {
      "ko": "도면 1 열기를 누르고 위쪽 구멍과 아래쪽 축의 하한 또는 상한을 선택하세요. 구멍 하한과 축 상한을 고르면 치수 차가 가장 작습니다. 조합 확인을 누른 뒤 두 선택을 바꾸어 최대 차를 구하세요. 두 값의 부호로 끼워맞춤을 판단하면 해설이 나옵니다. 도면 목록에서 오답 다시 풀기와 허용차 읽는 법을 선택할 수 있습니다. 한국산업인력공단·큐넷과 무관한 독립 학습 앱입니다. 가상 도면이며 실제 제작용이 아닙니다."
    }
  ],
  "kor-0108": [
    "투시화실 - 실내건축기능사 투시도",
    {
      "ko": "장면 1 시작을 누르고 방 모서리가 안쪽으로 모이는 곳을 그림에 표시하세요. 보조선 보기를 켜면 교차점을 찾기 쉽습니다. 소실점 확인을 누른 뒤 벽의 빨간 점과 방 안쪽 소실점을 이은 선 위의 후보를 고르세요. 장면 목록의 시점 실험실 열기에서 눈높이를 움직이면 바닥이 보이는 범위가 달라집니다. 한국산업인력공단·큐넷과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0148": [
    "검량선연구실 - 화학분석기사 농도 계산",
    {
      "ko": "분석 1 시작을 눌러 노란 점을 분홍 점선에 맞추세요. 농도 확인을 누른 뒤 읽은 농도에 희석 배수를 곱해 원래 농도를 선택합니다. 두 선이 만나지 않으면 범위 밖을 선택하세요. 기록실의 오답 복습에서 틀린 문제를 다시 풀고 검량선 실험실에서 기울기와 절편을 바꿀 수 있습니다. 한국산업인력공단·큐넷과 무관한 독립 학습 앱입니다. 가상 수치로 연습하며 실제 분석용이 아닙니다."
    }
  ],
  "glb-0994": [
    "Beatweld: Rhythm Lab",
    {
      "en": "Tap Start bar 1 and Hear target. Tap the Kick pads under 1 and 3, then Play mine and Check pattern. Turn on Slow for 60 BPM playback. Show score reveals the target if sound is unavailable. Hide score to edit your version. From Library, use Retry missed bars or open Loop studio to programme and play your own repeating bar. Edits stop playback. Your progress and studio loop stay on this device."
    }
  ],
  "glb-1013": [
    "Baystack: Elevation Studio",
    {
      "en": "Open model 1 and tap Show height plan. For the front view, take the tallest stack in each column from left to right. Tap each number to cycle its height and select Check view. For the right view, compare rows from front to back. Models opens the library, where Retry models appears after an error. In Block studio tap a plan cell to change a stack or use Turn clockwise to rotate your model."
    }
  ],
  "glb-1016": [
    "Joulefork: Energy Lab",
    {
      "en": "Select Start case 1 and choose 50 J. Set the slider to 75% and tap Check efficiency. From Home, open Energy lab to change the input and useful share. Retry mistakes appears after an incorrect answer. Tap Cymraeg to switch to Welsh.",
      "cy": "Dewiswch Dechrau achos 1 a dewiswch 50 J. Gosodwch y llithrydd i 75% a dewiswch Gwirio effeithlonrwydd. O’r hafan, agorwch Lab egni i newid y mewnbwn a’r gyfran ddefnyddiol. Ar ôl ateb anghywir, gallwch roi cynnig arall arni. Dewiswch English i newid i’r Saesneg."
    }
  ],
  "glb-0789": [
    "Rowtrail: Data Filters",
    {
      "en": "Tap Start query 1, select A and E, then Check rows. Tap E then A for shortest first and select Check order. Home opens the list of queries. Use Filter lab to compare AND with OR and change the sort order. Tap Cymraeg on any screen for Welsh.",
      "cy": "Dewiswch Dechrau ymholiad 1, yna A ac E a Gwirio rhesi. Dewiswch E ac yna A ar gyfer y daith fyrraf yn gyntaf, yna Gwirio trefn. Dewiswch Hafan i weld yr ymholiadau. Yn y Lab hidlo, cymharwch AC a NEU a newidiwch y drefn. Dewiswch English i newid i’r Saesneg."
    }
  ],
  "glb-0803": [
    "Plotacre: Parcel Math",
    {
      "en": "Choose Study parcels and subtract the orange cutout from the whole rectangle. Divide by 43,560 and select the nearest hundredth of an acre. Use Retry for missed parcels or change dimensions in Corner lab. Independent practice, not affiliated with the North Carolina Real Estate Commission."
    }
  ],
  "glb-0745": [
    "Verbloom: Tense Workshop",
    {
      "en": "Tap Build a sentence and choose a helper and verb form. Tap Check sentence for a teaching point or a correction. Use Retry to revisit saved mistakes. Time lab compares twelve forms of each example. Independent practice, not affiliated with Qualifi or The TEFL Academy."
    }
  ],
  "glb-0813": [
    "Fillwake: Tank Levels",
    {
      "en": "Tap Start a tank. Set the water depth to match the target in US gallons, then tap Check level. Find the remaining cubic feet. Retry missed problems or compare tanks in Flow lab. Independent study only, not affiliated with MassDEP or WPI.",
      "es": "Pulsa Iniciar ejercicio. Ajusta el nivel y pulsa Comprobar nivel. Calcula el espacio libre. Elige Repasar para corregir errores o Laboratorio para comparar tanques. Práctica independiente sin afiliación con MassDEP ni WPI."
    }
  ],
  "kor-0292": [
    "유산우체국 - 한능검 기본 문화유산",
    {
      "ko": "엽서 배달하기에서 단서를 읽고 유산 이름과 받는 지역을 고른 뒤 소인 찍기를 누르세요. 틀린 엽서는 반송함에 보관해 다시 풀 수 있어요. 유산 도감에서는 주제를 선택하고 다음 유산으로 넘겨 보세요. 국사편찬위원회 및 국가유산청과 관련 없는 독립 학습 앱입니다."
    }
  ],
  "kor-0027": [
    "해사철자선 - 전파전자통신산업기사 영어",
    {
      "ko": "글자 수를 선택하고 수신 연습을 누르세요. 신호 듣기 또는 단어 보기로 확인하고 알파벳을 차례로 눌러 정답을 확인하세요. 철자 사전에서 각 단어를 다시 들을 수 있습니다. 한국방송통신전파진흥원 및 국제해사기구와 관련 없는 독립 학습 앱입니다."
    }
  ],
  "kor-0217": [
    "씨앗저울 - 산림 종묘 효율 계산",
    {
      "ko": "기록 비교하기에서 두 비율을 곱해 효율이 높은 쪽과 기준을 충족하는 기록을 각각 고르세요. 결과 확인 뒤 오답을 보관하거나 넓이 실험실에서 두 비율을 바꿔 보세요. 가상 수치로 학습하며 산림청 및 한국산업인력공단과 관련 없는 독립 앱입니다."
    }
  ],
  "glb-1133": [
    "Cueflare: Lighting Fades",
    {
      "en": "Choose Set a cue. Move both sliders to the levels at the given time and tap Check cue. Fade studio lets you replay the transition or drag through it. Use Cymraeg for Welsh. Independent practice, not affiliated with UAL.",
      "cy": "Dewiswch Gosod ciw. Symudwch y ddau lithrydd i osod y lefelau ar yr amser a roddwyd. Pwyswch Gwirio’r ciw. Defnyddiwch Stiwdio oleuo i chwarae’r newid eto. Ymarfer annibynnol heb gysylltiad ag UAL."
    }
  ],
  "glb-0999": [
    "Looprank: Waste Hierarchy",
    {
      "en": "Use Rank actions to order five choices. Check order explains errors. Save for later adds the site to Retry. Tap Looprank for Home. Independent of EAL.",
      "cy": "Dewiswch Trefnu camau i osod pum dewis mewn trefn. Mae Gwirio trefn yn esbonio camgymeriadau. Mae Cadw am wedyn yn ychwanegu’r safle at Ailgynnig. Annibynnol ar EAL."
    }
  ],
  "glb-1313": [
    "Toneweft: Mix by Ear",
    {
      "en": "Turn silent mode off and start at low volume. Compare Hear target and My mix. Select one level per tone. Check mix shows corrections. Use Show target for visual practice.",
      "cy": "Diffoddwch y modd tawel a dechreuwch gyda sain isel. Cymharwch y targed â’ch cymysgedd. Dewiswch lefel i bob tôn. Defnyddiwch Dangos y targed i weld y lefelau."
    }
  ],
  "glb-1212": [
    "Tickjaw: Vernier Lab",
    {
      "en": "Select a whole millimetre and the matching lower tick. Subtract the zero error if shown. Use 2× to zoom. Slide lab demonstrates the calculation. Independent of EAL.",
      "cy": "Dewiswch filimetr cyfan a’r marc isaf cyfatebol. Tynnwch y gwall sero. Defnyddiwch 2× i chwyddo. Mae’r labordy yn dangos y cyfrifiad. Annibynnol ar EAL."
    }
  ],
  "glb-1500": [
    "Spurspin: Gear Ratios",
    {
      "en": "Choose the blue gear speed and direction. Check answer explains the ratio. Use Spin or Step to trace the dots. In Gear bench, change either tooth count and toggle the middle gear.",
      "cy": "Dewiswch gyflymder a chyfeiriad y gêr glas. Defnyddiwch Troelli neu Cam i ddilyn y dotiau. Ar y Fainc gerau, newidiwch nifer y dannedd neu ychwanegwch gêr canol."
    }
  ],
  "glb-1177": [
    "Wingclock: Show Planner",
    {
      "en": "Tap two rows to swap their positions. Fit each task inside its time window. Check plan shows early starts or late finishes. Use Time studio to step through a solved plan.",
      "cy": "Tapiwch ddwy res i gyfnewid eu safleoedd. Rhaid i bob tasg ffitio yn ei chyfnod. Defnyddiwch Gwirio cynllun i weld camgymeriadau neu Stiwdio amser i archwilio cynllun cywir."
    }
  ],
  "glb-1312": [
    "Hemduet: Costume Studio",
    {
      "en": "Select Role A or Role B, then choose a colour, length and pattern. One feature must match across the pair. Check looks explains errors. Free design saves both cloaks on this device.",
      "cy": "Dewiswch rôl A neu B, yna lliw, hyd a phatrwm. Rhaid i un nodwedd fod yr un fath. Mae Dylunio rhydd yn cadw’r ddwy fantell ar y ddyfais hon."
    }
  ],
  "glb-1232": [
    "Shotfold: Court Stats",
    {
      "en": "Use Compare sessions to compare made shots divided by attempts. Find the largest percentage point gain and the lowest second rate. Shot tracker stores your own practice on the device.",
      "cy": "Defnyddiwch Cymharu sesiynau i gymharu cyfraddau llwyddo. Nodwch y cynnydd mwyaf a’r gyfradd isaf yn yr ail sesiwn. Mae Cofnodi ergydion yn cadw eich canlyniadau ar y ddyfais."
    }
  ],
  "glb-1320": [
    "Focaloom: Lens Lab",
    {
      "en": "Tap Aim a ray and choose a lens shape and focal distance to hit the ring. Check ray compares heights. Use Free lab to explore both shapes with a movable light source.",
      "cy": "Dewiswch Anelu pelydr a newid siâp y lens a’r pellter ffocal i daro canol y cylch. Mae Gwirio’r pelydr yn cymharu uchderau. Symudwch y pelydr yn y Lab rhydd."
    }
  ],
  "glb-0757": [
    "Crankora: Engine Cycle",
    {
      "en": "In Predict a turn, add the requested angle and wrap at 720 degrees. Select the resulting stroke and valve state. Cycle explorer lets you run and pause a working model or move it by hand.",
      "cy": "Yn Rhagfynegi tro, adiwch yr ongl a dechreuwch eto ar 720 gradd. Dewiswch y strôc a chyflwr y falfiau. Yn Archwilio’r cylch gallwch symud y llithrydd neu redeg y model."
    }
  ],
  "glb-1142": [
    "Thermbrick: Wall Lab",
    {
      "en": "Choose Size a layer and try the thinnest layer that keeps loss within the limit. Test wall compares nearby sizes. Use Heat sandbox to vary conductivity, area and temperature difference."
    }
  ],
  "glb-1714": [
    "Punchvale: Compass Trails",
    {
      "en": "Choose Start a course. Look for the orange ring, tap a compass direction and select the nearest metre. Punch control checks both choices. In Bearing lab drag B to explore grid bearings."
    }
  ],
  "glb-1213": [
    "Laneflick: Passing Lab",
    {
      "en": "Open Read the pitch and choose a receiver. Play pass shows where the ball stops. A pass touching either orange circle is blocked. Drag defenders on the Tactics board to test new layouts.",
      "cy": "Dewiswch Darllen y cae a dewiswch dderbynnydd. Mae Chwarae pas yn dangos ble mae’r bêl yn stopio. Mae cyffwrdd â chylch oren yn atal y pas. Symudwch yr amddiffynwyr ar y Bwrdd tactegau."
    }
  ],
  "glb-0578": [
    "Ramshift: Fluid Power",
    {
      "en": "Tap Size a piston and choose an output area that meets both targets. Run test shows the working. In Hydraulic lab change the input stroke and force to compare results."
    }
  ],
  "glb-1087": [
    "Shelfchat: A2 Picture Talk",
    {
      "en": "Use Compare shelves and Listen or Show script. Tap the two objects that changed places. Check pair reveals the other picture. Speak aloud before you open the example. No voice is recorded."
    }
  ],
  "glb-1443": [
    "Inkrelay: B1 Word Swap",
    {
      "en": "Open Around town and tap a word to preview the change. Check meaning reveals the answer and clue. Use Save to keep a sentence or open Retry misses on Home after a mistake."
    }
  ],
  "glb-0508": [
    "Byteberth: Storage Lab",
    {
      "en": "Open kB to B, adjust the number of blocks and tap Check load. Show rule gives a conversion hint. From Home use Compare kB and KiB to experiment with the same capacity in different units."
    }
  ],
  "glb-0418": [
    "Profitweave: Margin Lab",
    {
      "en": "Open Set 1. Enter gross and net percentages separately using the keypad. Tap Check both for the worked answer. Test expenses opens the chart. Use Zero net to find the point where expenses equal gross profit."
    }
  ],
  "glb-0483": [
    "Samplepark: Survey Lab",
    {
      "en": "Open Round 1, tap the people requested and choose Name the method. Tap a person again to undo a selection. Use Method cards to compare sampling rules and Retry misses after a wrong answer."
    }
  ],
  "glb-1099": [
    "Pulsepair: Social Metrics",
    {
      "en": "Tap Set 1. Select A or B and a metric, then Check pair. Change Counts to Rates to compare the chart. Use Metric guide for formulas or Retry misses to practise a pair again."
    }
  ],
  "glb-0587": [
    "Railrise: Energy Ramp",
    {
      "en": "Open Set 1, choose whether the block reaches the top and select the absolute energy gap. Tap Launch for the calculation. Ramp lab lets you change speed, mass and rise. With Reduce Motion, Launch shows the final position immediately."
    }
  ],
  "glb-0610": [
    "Ohmweave: Circuit Lab",
    {
      "en": "Open Set 1 and fit the missing resistor in the lower branch. Tap Test circuit to see the calculation. Use Retry misses for incorrect attempts. Open live bench to change the resistance from 1 to 40 ohms and compare both branch currents."
    }
  ],
  "glb-1560": [
    "Talkkite: A1 Story Timer",
    {
      "en": "Choose Daily life and tap Start 30 seconds. Use Speak now to skip preparation or Finish early to end the talk. Answer both questions aloud and tick Answered under each to unlock I feel ready. Save for practice puts the topic in Practise again. No microphone is used."
    }
  ],
  "glb-1613": [
    "Threadleaf: B2 Reading",
    {
      "en": "Open a story, choose a sentence from the shelf and tap Check fit. The two surrounding sentences and the context clue help you decide. Use Full text to read the whole story, or Revisit gaps on the home screen to return to a mistake."
    }
  ],
  "glb-1136": [
    "Purseplot: Budget Lab",
    {
      "en": "Tap a plan to pause it. Reach the Money left goal with the smallest total cut. Breakdown shows your starting balance. Tap Check budget to see the result. My weeks lets you resume or retry a missed challenge."
    }
  ],
  "glb-1019": [
    "Gridquill: Map References",
    {
      "en": "Read east first, then north. Select the first two digits of each group on the large grid. Check square opens the smaller grid. Match the last digits and tap Check pin. Field guide explains the current site and Field log lists missed locations."
    }
  ],
  "glb-0788": [
    "Roomripple: Planning Cycle",
    {
      "en": "Start with Observe. Tap a note to place it, then find the next stage. Tap a filled slot to change your choice. Check cycle keeps correct notes in place. Use Guide for clues or Case shelf to revisit a missed activity."
    }
  ],
  "kor-0238": [
    "카트트레이스 전자상거래관리사 2급",
    {
      "ko": "첫 주문서 노트 묶음 할인에서 5, 12000, 1200, 10800, 13300을 차례로 입력하고 매번 값 확인을 누르세요. 틀리거나 힌트를 본 주문서는 복습에서 확인할 수 있습니다. 처음부터 힌트 없이 모두 맞히면 복습 목록에서 사라집니다. 대한상공회의소 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0329": [
    "전표탐정 - FAT 1급 회계 연습",
    {
      "ko": "비용에서 통신 요금을 열고 차변을 눌러 통신비를 선택한 뒤 전표 검산을 누르세요. 틀린 전표는 정답을 확인한 뒤 재검토에서 다시 열어 첫 시도에 맞히면 표시가 사라집니다. 한국공인회계사회 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0145": [
    "탄소항로 - 온실가스관리기사",
    {
      "ko": "유리 공방에서 700, 2000, 1300, 1500을 차례로 입력하고 매번 배출량 확인을 누르세요. 난방 연료와 구매 열을 선택한 뒤 감축안 검증을 누르면 11점으로 750 kg을 줄입니다. 재도전은 처음부터 한 번에 맞히면 사라집니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0157": [
    "공정레이더 - 품질경영기사",
    {
      "ko": "필름 기포 검사하기를 열어 c를 고르고 6번을 누른 뒤 판독 확인을 선택하세요. 4번은 상한과 같아 제외합니다. 틀린 실습은 재점검만 보기에서 다시 풀 수 있습니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0009": [
    "문단공방 - 워드프로세서",
    {
      "ko": "봄 장터에서 가운데, 굵게, 들여쓰기, 넓게를 선택하고 교정 확인을 누르세요. 줄 간격만 좁게로 두면 해당 항목의 교정 설명이 표시됩니다. 대한상공회의소 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "glb-1050": [
    "Demandink — Economics SL",
    {
      "en": "Open Lemonade / 01. Choose Elastic and Falls, then Check predictions. Revenue falls from 2,000 to 1,760. Use Retry to revisit missed markets.",
      "fr": "Ouvrez Limonade / 01. Choisissez Élastique et Baisse, puis Vérifier. La recette passe de 2 000 à 1 760. Activez À revoir pour retrouver vos erreurs.",
      "ja": "レモネード / 01 で「弾力的」と「減少」を選び、「予測を確認」を押します。総収入は2,000から1,760に減少します。「復習」で間違えた問題を確認できます。",
      "pt": "Abra Limonada / 01. Escolha Elástica e Cai e toque em Conferir. A receita cai de 2.000 para 1.760. Use Revisar para treinar os erros.",
      "de": "Öffne Limonade / 01. Wähle Elastisch und Sinkt und tippe auf Prüfen. Der Erlös sinkt von 2.000 auf 1.760. Mit Üben wiederholst du Fehler.",
      "zh": "打开柠檬水 / 01，选择“富有弹性”和“下降”，再点“核对预测”。总收益从 2,000 降至 1,760。开启“重练”即可查看错题。",
      "ko": "레모네이드 / 01에서 탄력적과 감소를 고르고 예측 확인을 누르세요. 총수입은 2,000에서 1,760으로 감소합니다. 재도전을 켜면 틀린 사례만 모아 볼 수 있습니다.",
      "es": "Abre Limonada / 01. Elige Elástica y Baja y pulsa Comprobar. El ingreso baja de 2.000 a 1.760. Activa Repasar para volver a tus errores."
    }
  ],
  "kor-0069": [
    "응력궤도 - 일반기계기사",
    {
      "ko": "실험 01에서 중심 C를 20, 반지름 R을 10으로 맞춘 뒤 궤도 확인을 누르세요. 정답 화면에서 좌표축을 45°로 돌리면 원 위의 노란 점이 90° 이동합니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0067": [
    "빗금선 - 방재기사",
    {
      "ko": "기록 01에서 시작 시각을 3시로, 평균 강우강도를 10 mm/h로 맞춘 뒤 구간 채점을 누르세요. 03–06시의 합계는 30 mm입니다. 분석 노트에서 계산 방법을 확인하세요. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0033": [
    "별삼각 - 전기공사산업기사",
    {
      "ko": "문제 001에서 선간전압 381.1 V와 선전류 8 A를 선택하고 두 값 확인을 누르세요. 결선 실험실에서 Y결선과 Δ결선을 바꾸면 계산식도 바뀝니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0026": [
    "변조실 - 전파전자통신기사",
    {
      "ko": "신호 1에서 더하기를 여섯 번 눌러 변조도를 60%로 맞춘 뒤 채점을 누르세요. 최대 8.0 V, 최소 2.0 V로 계산한 식을 확인할 수 있습니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0079": [
    "피스톤랩 - 자동차정비기사",
    {
      "ko": "단면 실험에서 상사점과 하사점을 번갈아 눌러 한 기통의 체적을 비교하세요. 계산 훈련 첫 문제는 261.7 ㎤입니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0082": [
    "차체좌표 - 자동차차체수리기능사",
    {
      "ko": "도면 1에서 E를 누르면 E–F 구간이 노랗게 표시됩니다. 기준 1480 mm보다 측정값이 8 mm 크므로 더 김을 선택하세요. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0279": [
    "객실수첩 - 호텔관리사",
    {
      "ko": "근무 1에서 B와 E를 함께 고르면 금요일 객실이 한 칸 부족합니다. B를 빼고 A, C, D를 더한 뒤 배정 확인을 누르면 최대 매출과 점유율을 볼 수 있습니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0230": [
    "표본렌즈 - 소비자전문상담사 1급",
    {
      "ko": "조사 1에서 65%를 선택한 뒤 비중 실험에서 도심 비중을 20%로 옮겨 보세요. 긍정률이 40%로 바뀝니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0080": [
    "휠노트 - 자동차정비산업기사",
    {
      "ko": "첫 카드는 편평비 50%, 림 지름 18인치로 맞춘 뒤 규격 확인을 누르세요. 두 바퀴 비교에서 림 지름만 1인치 늘리면 한 바퀴 이동 거리 차이가 79.8 mm입니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0064": [
    "탭거리 - 인간공학기사",
    {
      "ko": "실험 1에서 같음을 고르면 두 지수가 모두 1.585로 표시됩니다. 직접 측정에서 왼쪽 원부터 시작해 여섯 번 번갈아 이동하세요. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "glb-1166": [
    "Twinbrief: ESOL Reading L1",
    {
      "en": "In The Saturday market, select the £12 line and then the £9 line. Tap Compare lines and choose Changed. Retry saves details you missed. Twinbrief is independent of English Speaking Board (International) Ltd."
    }
  ],
  "kor-0086": [
    "유압저울 - 건설기계정비기사",
    {
      "ko": "실험 1에서 +를 두 번 눌러 3 cm로 맞춘 뒤 부피 비교를 누르세요. 두 피스톤이 옮긴 부피가 각각 24 ㎤로 같아집니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "hrdk-0372": [
    "회생노트 - 그린전동자동차기사",
    {
      "ko": "코스 1에서 주행 후를 누르면 39400 Wh가 남습니다. 600 Wh를 고르고 도착 계산을 누른 뒤 39960 Wh를 선택하세요. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0089": [
    "엔탈피링 - 공조냉동기계기사",
    {
      "ko": "첫 사이클 시작을 누르고 냉동 효과 204와 압축 일 34를 고른 뒤 두 답 확인을 누르세요. 열수지 실험실에서는 냉동 효과와 압축 일을 바꿔 방열량을 비교합니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0101": [
    "층간곡선 - 승강기기능사",
    {
      "ko": "첫 그래프 풀기에서 가속, 등속, 감속을 모두 누른 뒤 16 m를 선택하세요. 세 구간의 이동 거리는 각각 2 m, 10 m, 4 m입니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "hrdk-0462": [
    "열곡선노트 - 열처리기능사",
    {
      "ko": "첫 기록 판독에서 둘 다 충족과 20℃/분을 선택하세요. 610℃는 허용 범위 안이며 유지 시간은 14분입니다. 가상 기록으로만 연습하세요. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "glb-1650": [
    "Draftloom: ESOL Writing L1",
    {
      "en": "In Library renewal, tap the deadline, the reason and the request. Check order reveals the model. In Edit choose are. Write saves your own draft locally. Use Notebook to return to drafts and retry missed items. Independent of Ascentis."
    }
  ],
  "glb-0854": [
    "Beatveil: Grade 8 Pulse",
    {
      "en": "Choose a piece, tap the sliders under the dial and set a tempo. Turn up the speaker, tap Start practice and listen for one bar before tapping through the silence. Logbook stores results locally. Reset logbook clears all saved patterns and scores after confirmation."
    }
  ],
  "kor-0303": [
    "文あやとり：N1語順と文法",
    {
      "ja": "札を順に押し、例文と比べるを選びます。選択した札をもう一度押すと外せます。文庫の復習から苦手な文を開き、例文の語順と意味が両方合うと復習から外れます。"
    }
  ],
  "glb-0759": [
    "Slopewake: Tangent Lab",
    {
      "en": "Move the slider to rotate the line and check its slope. Use Show derivative for a hint. Choose the y-intercept, then open Curves and Retry to practise missed problems. Reset progress in Curves clears local results after confirmation.",
      "es": "Mueve el control para girar la recta y comprueba la pendiente. Consulta la derivada si necesitas una pista. Elige la ordenada en el origen. Abre la lista de curvas para repetir los errores o borrar el progreso local previa confirmación.",
      "fr": "Déplacez le curseur pour faire pivoter la droite puis vérifiez la pente. Affichez la dérivée pour obtenir un indice. Choisissez l’ordonnée à l’origine. La liste des courbes permet de revoir les erreurs ou de réinitialiser la progression après confirmation.",
      "ja": "スライダーで直線を回し、傾きを確認します。ヒントが必要な場合は導関数を表示し、切片を選びます。曲線の一覧から間違えた問題を復習できます。進捗のリセットを確定すると端末の記録が消えます。",
      "de": "Drehe die Gerade mit dem Regler und prüfe die Steigung. Die Ableitung hilft dir weiter. Wähle den y-Achsenabschnitt. In der Kurvenliste kannst du Fehler wiederholen oder den lokalen Fortschritt nach Bestätigung zurücksetzen.",
      "ko": "슬라이더로 직선을 돌려 기울기를 확인하고 y절편을 고르세요. 막히면 도함수 보기를 누르세요. 곡선 목록에서 틀린 문제를 다시 풀 수 있습니다. 진도 초기화를 확인하면 기기에 저장된 기록이 지워집니다.",
      "zh": "移动滑块旋转直线，检查斜率，查看导函数提示并选择纵截距。曲线列表可用于复习错题，确认重置后会清除本机进度。 ／ 移動滑桿旋轉直線，檢查斜率，查看導函數提示並選擇截距。曲線清單可用來複習錯題，確認重設後會清除本機進度。",
      "pt": "Mova o controle para girar a reta e confira a inclinação. Consulte a derivada para obter uma dica. Escolha o intercepto no eixo y. Abra a lista de curvas para rever os erros ou apagar o progresso local após confirmação."
    }
  ],
  "glb-0596": [
    "VoroHarbor: Voronoi Maps",
    {
      "en": "Select the closest port and confirm. Predict the best of three new sites, then tap the numbers to compare the buoy counts. Open Charts and switch on Retry to review mistakes. Reset progress asks for confirmation before clearing the local results.",
      "ko": "가장 가까운 항구를 고른 뒤 확인을 누르세요. 새 항구 위치를 예측한 다음 숫자를 눌러 부표 수를 비교하세요. 해도에서 복습을 켜면 오답을 볼 수 있습니다. 진도 초기화를 확인하면 기기 기록이 삭제됩니다.",
      "ja": "最寄りの港を選んで決定します。新しい港の場所を予想し、番号を押してブイの数を比べます。海図で復習をオンにすると間違えた問題を確認できます。進捗の消去は確認後に実行されます。",
      "es": "Elige el puerto más cercano y confirma. Predice el mejor punto y toca los números para comparar las boyas. En Mapas, activa Repasar para volver a los errores. Borrar el progreso requiere confirmación.",
      "de": "Wähle den nächsten Hafen und prüfe deine Wahl. Tippe nach deiner Vorhersage auf die Zahlen, um die Bojen zu vergleichen. Aktiviere Wiederholen unter Karten. Das Löschen des Fortschritts erfordert eine Bestätigung.",
      "fr": "Validez le port le plus proche. Choisissez un site puis touchez les numéros pour comparer les bouées. Activez Revoir dans Cartes pour reprendre les erreurs. La réinitialisation demande confirmation.",
      "pt": "Confirme o porto mais próximo. Escolha o melhor local e toque nos números para comparar as boias. Ative Revisar em Mapas para refazer as questões. Apagar o progresso requer confirmação.",
      "zh": "确认最近的港口，预测最佳位置，再点数字比较浮标数。在海图中开启复习即可重做错题。确认重置后会清除本机进度。 ／ 確認最近的港口，預測最佳位置，再點數字比較浮標數。在海圖中開啟複習即可重做錯題。確認重設後會清除本機進度。"
    }
  ],
  "kor-0304": [
    "読み札：お知らせ読解",
    {
      "ja": "お知らせの根拠になる一文を選び、質問に答えます。答える前なら「根拠を選び直す」で変更できます。間違えたお知らせは最後に再登場します。根拠と答えが両方合うと読了です。"
    }
  ],
  "glb-0594": [
    "Clefpost: Grade 5 Transpose",
    {
      "en": "Select each note on the lower staff. Use the arrows to change its position and the accidental buttons to adjust the pitch. Check all four notes, compare the target by ear and queue missed phrases for review.",
      "zh": "点下方谱表上的音符，用箭头调整位置，再选变音记号。检查四个音，试听目标音，将错题加入复习。 ／ 點下方譜表上的音符，用箭頭調整位置，再選變音記號。檢查四個音，試聽目標音，將錯題加入複習。",
      "es": "Elige cada nota del pentagrama inferior. Ajusta su posición con las flechas y elige la alteración. Comprueba las cuatro notas, escucha la solución y añade los errores al repaso.",
      "it": "Tocca una nota sul pentagramma inferiore. Usa le frecce e scegli l’alterazione. Verifica le quattro note, ascolta la soluzione e aggiungi al ripasso le frasi da correggere."
    }
  ],
  "glb-0463": [
    "Turnleaf: Life Events",
    {
      "en": "For First bell choose Expected. Match making friends to Social, pride to Emotional, buttons to Physical and seasons to Intellectual. Scroll through your results and tap Next story or Save for retry. Tap Retry between stories. Turnleaf is independent of Pearson."
    }
  ],
  "glb-0459": [
    "Inkwick: C1 Word Formation",
    {
      "en": "Tap Start writing and change EXPECT to unexpected. Use Full article to see all eight prompts in context. Tap Check word, then Next gap or Save for retry. Revisit misses from the library between words. Inkwick is independent of Cambridge University Press & Assessment."
    }
  ],
  "glb-1971": [
    "Joinjay: ESOL Writing E2",
    {
      "en": "At Bus stop tap does, this bus, go and to town. Tap Capital, select the question mark and tap Check line. Use Undo to change a piece. Retry is available between messages. Joinjay is independent of Ascentis."
    }
  ],
  "glb-2025": [
    "Waypuff: ESOL Reading E1",
    {
      "en": "On the Market card tap Pears 60p, then choose 90p for plums. Scroll to read the clue and continue. After a mistake tap Save for retry. Open Retry before choosing a new line. Waypuff is independent of Ascentis."
    }
  ],
  "glb-1992": [
    "Quillbay: ESOL Writing E3",
    {
      "en": "In Late train tap Left home, Train cancelled and Reached college. Choose Write paragraph, then Compare. Only the outline is marked. Copy your draft before continuing. Quillbay is independent of Ascentis."
    }
  ],
  "glb-2026": [
    "Nibnest: ESOL Writing E1",
    {
      "en": "On Art club tap my and mia, then Full stop. Choose Open form and tap M, i and a. Tap Check card. You can reuse a letter or delete the last tile. Nibnest is independent of Ascentis."
    }
  ],
  "glb-2345": [
    "Tideclave: Grade 5 Rhythm",
    {
      "en": "On Phrase 1 choose Listen. Wait for the pad, then echo the low knocks. Your first tap starts the clock. Choose Change settings and Slow practice to reduce the tempo. Tideclave is independent of MTB Exams."
    }
  ],
  "kor-0045": [
    "띠공방 - 의료전자기능사",
    {
      "ko": "첫 부품은 노랑, 보라, 빨강, 금색을 차례로 선택한 뒤 조립 확인을 누르세요. 4935 Ω은 최댓값과 같으므로 범위 안입니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "kor-0305": [
    "星つぎ：N3文の組み立て",
    {
      "ja": "下の言葉を順にタップします。上の言葉を押すと戻せます。四つ並べたら「お手本を見る」で星の位置と語順を確認します。「もう一度練習する」でその文を最後に追加できます。"
    }
  ],
  "glb-2780": [
    "Nestpath: JSON Trails",
    {
      "en": "For Trail 1 select [\"nest\"], [1], [\"eggs\"], then int and Check path. Index 0 holds the string \"12\". Index 1 holds the integer 12.",
      "ja": "ルート1で [\"nest\"]、[1]、[\"eggs\"]、int の順に選び、答え合わせをタップ。先頭の [0] は文字列で、[1] に整数の 12 があります。"
    }
  ],
  "glb-2781": [
    "Arcspan: OSPF Maps",
    {
      "en": "On Map 1, choose B and tap Check routes. A → B → E costs 2 + 3 = 5. Tap the other route rows to compare them. On Map 2 select both B and D before checking.",
      "ja": "マップ1はBを選び「答え合わせ」をタップ。A → B → E のコストは 2 + 3 = 5 です。他の経路をタップして比較します。マップ2はBとDの両方を選びます。"
    }
  ],
  "glb-2784": [
    "Octetile: Subnet Studio",
    {
      "en": "In Pool 1 choose /26 and tap #1, then /27 and #7, then /28 and #11. Check layout explains why each block fits. Tap a team to edit its placement before checking.",
      "ja": "課題1は/26と#1、/27と#7、/28と#11の順に選びます。「配置を確認」で各区画の根拠を表示します。確認前はチームをタップして配置を変更できます。"
    }
  ],
  "glb-2785": [
    "Airpatch: Wireless Design",
    {
      "en": "In Reading room, tap zone 4 to trace its readings. Select A and E, then Check plan. To change a full selection, tap a selected row again before adding a different site.",
      "ja": "閲覧室で区画4をタップし、測定値の列を確認します。AとEを選び「設計を確認」を押します。選択が上限に達したら、選択済みの行をタップして解除できます。"
    }
  ],
  "glb-2787": [
    "Loopfin: Python Tracing",
    {
      "en": "Follow the fish. In Loop 1 choose 5, 3, 8 and 6, advancing after each answer. Skip means nothing is added. The out row always shows the correct list.",
      "ja": "魚が示す値を追います。問題1は5、3、8、6の順です。解答後に「次の反復」を押します。「追加なし」はリストに値を加えない場合です。outには正しい結果を表示します。"
    }
  ],
  "glb-2840": [
    "Rilltime: Stream Windows",
    {
      "en": "On Reading 1 tap [10, 20), then On time. Drag the watermark to 20 for Late • count or 25 for Expired. On Reading 2 choose [0, 10) and Late • count.",
      "ja": "問題1は [10, 20) と「時間内」を選びます。スライダーを20にすると「遅延・集計」、25にすると「期限切れ」になります。問題2は [0, 10) と「遅延・集計」が正解です。"
    }
  ],
  "glb-2842": [
    "Flarelay: Error Budget Lab",
    {
      "en": "On Shift 1 select A and C and tap Check plan. The 6 added failures leave zero remaining. On Shift 2 use C and D for 2100 requests within the limit.",
      "ja": "シフト1ではAとCを選び「判定する」を押します。追加失敗は6件で残りは0件です。シフト2はCとDの合計2100件が最適です。"
    }
  ],
  "glb-2845": [
    "Cutgrove: ML Metrics",
    {
      "en": "Pin the initial 50 on Crate 1, then tap 40. The green line includes the threshold itself. Choose Check threshold to see 8 true positives and an F1 of 72.7%.",
      "ja": "箱1で初期値50を固定し、40の列をタップします。緑の線はしきい値を含む範囲です。「判定する」で真陽性8個とF1の72.7%を確認します。"
    }
  ],
  "glb-2847": [
    "Rackroute: IT Ticket Lab",
    {
      "en": "Choose two responses and tap Check pair. Tap a selected option to remove it before checking. Close a solved ticket or requeue it for another attempt. With no choices selected, tap Queues to switch subjects."
    }
  ],
  "kor-0117": [
    "길점 - 측량및지형공간정보기사 트래버스 연습",
    {
      "ko": "한 칸이 10 m인 첫 야장에서는 가운데에서 왼쪽으로 두 칸 떨어진 점을 누르고 채점하기를 선택하세요. 채점 전에는 다른 점으로 바꿀 수 있습니다. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "glb-2838": [
    "Dawnvault: Recovery Lab",
    {
      "en": "On Incident 1 choose C at 09:50 and tap Check choice. The restore and check take 13 minutes. Try an RTO of 17 to preview D. On Incident 2 select None fit.",
      "ja": "障害例1では09:50のCを選び「答え合わせ」を押します。復元と検証は計13分です。RTOを17分にすると試算はDに変わります。障害例2では「該当なし」を選びます。"
    }
  ],
  "glb-2839": [
    "Stampwake: Event Lab",
    {
      "en": "On Batch 1 stamp rows 1, 2 and 5. A17 and B17 are different keys. Skip the second A17 and both B42 deliveries. Tap Check stamps for a total of 7 units.",
      "ja": "便1は1・2・5行目に押印します。A17とB17は別のキーです。2回目のA17と集計済みのB42は飛ばし、「採点する」で合計7個になることを確認します。"
    }
  ],
  "glb-2894": [
    "Barweft: Pareto Lab",
    {
      "en": "Choose the largest count, then the next largest, until the total reaches the target. Tap a chosen bar again to remove it. Check order explains the crossing and Continue moves to the next lot. Missed lots return after up to three others. Use Guide to reset local progress."
    }
  ],
  "glb-2893": [
    "Edgepair: Test Design",
    {
      "en": "Select neighboring integers with different expected outcomes. Run pair shows the recorded results when the boundary is correct. Identify the wrong result or choose Both match. Tap a selected value again to remove it. Guide explains comparisons and how to reset saved progress."
    }
  ],
  "glb-2886": [
    "Dialmint: Calibration Lab",
    {
      "en": "Count the needle ticks from the center value. Subtract the indicated value from the reference. Use minus or plus once per tick, then tap Check correction. A missed dial returns after up to three others. Guide has an example and a reset for local progress."
    }
  ],
  "glb-2885": [
    "Pinlot: Tolerance Lab",
    {
      "en": "Subtract the lower allowance and add the upper allowance to the nominal diameter. Hold only pins outside that interval. Tap a held pin again to release it. Check tray explains every pin and Next tray advances. Both limits pass. Missed trays return after up to three others."
    }
  ],
  "glb-2883": [
    "Foliofin: Audit Desk",
    {
      "en": "Pin two records about the same requirement. Tap again to remove a pin. Choose Met if the rule holds, Gap if it was breached, or Open if the evidence is incomplete. Tap File finding to check the reasoning and Next file to continue. Guide explains the controls and reset."
    }
  ],
  "glb-2889": [
    "Lotquay: Receiving Lab",
    {
      "en": "Mark each unit with one or more named defects once. Leave OK and ? unmarked. Select Hold for any missing inspection, otherwise Accept up to the limit and Reject above it. Tap Check lot and Next lot. Missed lots return after up to three others. Guide includes a worked example and reset."
    }
  ],
  "glb-2882": [
    "Loopkiln: Pilot Lab",
    {
      "en": "Compare faulty units divided by total units before and during the pilot. Pick Down, Flat or Up. Stop if the rate rises. Otherwise adopt if both limits are met, or adapt if either is exceeded. Check pilot reveals the rates and reasoning. Next pilot continues. Misses return after up to two other trials."
    }
  ],
  "glb-2876": [
    "Driftbrief: Outcome Lab",
    {
      "en": "Read the goal and obstacle, select one move and one result to track, then tap Check pair. Compare your choice with the explanation. Tap Next brief to continue. Misses return after up to two other cases. Guide includes a worked example and a confirmed reset."
    }
  ],
  "glb-2855": [
    "Tickweir: Counter Lab",
    {
      "en": "Move the highlighted window by dragging across the graph or tapping a start time. Pick the largest two-step gain. Count a drop as a reset to zero and add the new value. Check window reveals the breakdown. Next trace advances the queue. Misses return after up to three other traces. Guide explains the calculation and includes a confirmed reset."
    }
  ],
  "glb-2856": [
    "Spanwick: Trace Lab",
    {
      "en": "Match the trace letter first. Match the focus parent number to a span number for a direct parent, or compare parent numbers with the focus span for children. For time checks include the start and exclude the end. Tap all matching rows, then Check links and Next trace. The slider explores a time without changing the grade. Missed traces return after up to three other exercises."
    }
  ],
  "glb-1065": [
    "Fitverge: Clearance Lab",
    {
      "en": "Use the slider or the plus and minus buttons to move the shaft range. Keep the entire mint gap bar inside the gold target and tap Check fit. The question mark opens the formulas. A missed exercise will return automatically.",
      "ko": "슬라이더나 더하기·빼기 버튼으로 축의 치수 범위를 조절하세요. 민트색 간극 막대 전체가 금색 목표 구간 안에 들어오면 Check fit을 누르세요. 물음표를 누르면 공식이 표시됩니다. 틀린 문제는 자동으로 다시 나옵니다.",
      "ja": "スライダーまたは＋と−のボタンで軸の寸法範囲を調整します。ミント色のすきまバー全体が金色の目標範囲に入ったら、Check fit をタップします。疑問符を押すと計算式が表示されます。間違えた問題は自動的に再出題されます。",
      "zh": "用滑块或加减按钮调整轴的尺寸范围。将薄荷绿色的间隙条完全移入金色目标区间，然后轻点 Check fit。轻点问号可查看公式。答错的题目会自动再次出现。",
      "de": "Verschiebe den Maßbereich der Welle mit dem Regler oder den Plus- und Minustasten. Liegt der mintgrüne Balken für das Spiel ganz im goldenen Zielbereich, tippe auf „Check fit“. Das Fragezeichen zeigt die Formeln an. Falsch gelöste Aufgaben erscheinen automatisch erneut.",
      "fr": "Réglez la plage de dimensions de l’arbre avec le curseur ou les boutons + et −. Quand la barre vert menthe du jeu se trouve entièrement dans la zone dorée, touchez « Check fit ». Le point d’interrogation affiche les formules. Les exercices manqués reviennent automatiquement.",
      "es": "Ajusta el intervalo de medidas del eje con el control deslizante o los botones + y −. Cuando la barra verde menta de la holgura esté por completo dentro de la zona dorada, pulsa Check fit. El signo de interrogación muestra las fórmulas. Los ejercicios que falles volverán a aparecer.",
      "pt": "Ajuste a faixa de medidas do eixo com o controle deslizante ou os botões + e −. Quando a barra verde-menta da folga estiver totalmente dentro da área dourada, toque em Check fit. O ponto de interrogação mostra as fórmulas. Os exercícios que você errar voltarão automaticamente."
    }
  ],
  "glb-2833": [
    "Lossloom: Risk Decisions",
    {
      "en": "Compare each plan’s yearly loss with the limit. Multiply events per decade by impact and divide by ten. Add the fee only after checking the limit. Choose the lowest eligible total, tap Check choice, then Next. Find missed cases under Review mistakes."
    }
  ],
  "glb-2854": [
    "Wavepin: Workflow Lab",
    {
      "en": "Pick all unfinished tasks with no outstanding inputs. Check wave explains which tasks are missing or blocked. Tap Try again to change an incorrect group. Run wave completes a correct group. Finish all 48 flows to replay mistakes."
    }
  ],
  "glb-2881": [
    "Turncue: Facilitation Lab",
    {
      "en": "Choose an opening move for each room. Compare other moves explains the remaining choices. Tap Next room, then Review misses to revisit a decision. A correct replay clears the case when you move on. Guide lets you reset practice."
    }
  ],
  "glb-2879": [
    "Helmplot: Leadership Lab",
    {
      "en": "Choose who can act and which measure would reveal the outcome. Tap Check pair, read the explanation and continue. Red marks return in Review misses at the end. Match both choices to clear a case. Open the question mark for the field guide."
    }
  ],
  "glb-2878": [
    "Branchloom: Test Lab",
    {
      "en": "Choose an input from 0 to 5 that makes the code disagree with the rule. Tap Run test to compare both outputs. Open the question mark for notation. Continue through all 24 cases to retry misses."
    }
  ],
  "glb-2841": [
    "Restorebay: Recovery Lab",
    {
      "en": "Select a snapshot and adjust Stop at with plus and minus. In Incident 1 choose B and T09, then tap Test recovery. Open the question mark for the rules. Retry missed incidents after the last scenario.",
      "ja": "バックアップを選び、プラスとマイナスで復旧先を調整します。ケース1は B と T09 を選んで「復旧を試す」を押します。ルールは「？」から確認できます。全問終了後に間違えた問題に再挑戦できます。"
    }
  ],
  "glb-2871": [
    "Gainharbor: Program Lab",
    {
      "en": "Select projects to maximise benefits within the budget. On Board 1 select A and D, tap Check plan, then Compare plans. Use the question mark for rules and Review misses after all 48 boards.",
      "zh": "在预算内选择项目，使收益最大化。练习1中选择 A 和 D，点击「检查方案」，再点击「比较方案」。点击问号查看规则。完成48道练习后可以复习错题。"
    }
  ],
  "glb-1244": [
    "Inkquay: ESOL Reading L1",
    {
      "en": "Tap a numbered line and one answer, then Check reading. For Library notice choose line 2 and The café slot. Tap Save to bookmark a text. Use the bookmark count to open saved passages. Review misses after all 24 readings."
    }
  ],
  "glb-1401": [
    "Stopmint: Reading Entry 2",
    {
      "en": "Choose a place and a time, then tap Check ticket. On Train change select Platform 5 and 8:40. Next stop saves your route. At the end review any missed stops. Use the question mark for instructions."
    }
  ],
  "glb-0034": [
    "Parcelark: MD Lot Math",
    {
      "en": "Pick Area and try Cedar lot. Subtract the dashed corner to get 2100 square feet. Tap Next plan to advance. Each tab saves its own progress. Tap Hint before answering or Review misses after a set."
    }
  ],
  "glb-2796": [
    "Spinebay: Fabric Lab",
    {
      "en": "Connect each leaf to every spine. Vary the spine count, links per pair and link speed. Meet the capacity target after any marked failures while staying within both port limits. Test design checks the cost. Open Guide for credit rates and reset. Complete the round to retry missed designs."
    }
  ],
  "glb-2802": [
    "Dialfern: Route Studio",
    {
      "en": "Choose the longest matching prefix permitted by the access list and shift. X stands for one digit. Cut from the left and add new digits at the front. Enter the result on the practice keypad and tap Check digits. Open Guide for examples. After the round you can retry missed lines."
    }
  ],
  "glb-2782": [
    "Hopiris: Route Atlas",
    {
      "en": "Pick a first route and a backup, then tap Check pair. Each dot marks the destination. Skip AD 255 and ranges that miss it. Choose the longest matching prefix and then the lowest AD for that prefix. Remove your first choice and repeat. The question mark opens the guide.",
      "ja": "優先経路と代替経路を選び、「判定する」をタップします。点は宛先です。AD 255 と範囲外の候補を除外し、最長一致の中で AD が最小のものを選びます。その候補を除いてもう一度判定します。はてなマークでガイドを開けます。"
    }
  ],
  "glb-2799": [
    "Wattquay: AI Energy Lab",
    {
      "en": "Use plus or minus to schedule up to three jobs per hour. Minimize grid draw while respecting the stated limit. Check schedule explains the result. Preview best schedule lets you compare a missed attempt. Guide shows the calculation and reset controls."
    }
  ],
  "glb-2794": [
    "Tidelatch: API Practice",
    {
      "en": "Follow next until null, increase offsets by the returned rows or advance one numbered page. For 429 and 503 retry after the displayed delay. Select Guide for the rules and reset option. Missed routes return for review at the end."
    }
  ],
  "glb-2800": [
    "Larkmeter: RF Lab",
    {
      "en": "Set the output to the ceiling, pick the fastest mode that meets both limits, then lower output to the minimum. Check link explains the result. Add the margin to both limits. Guide contains the formulas and reset option."
    }
  ],
  "glb-2803": [
    "Cascadefin: Web Timing",
    {
      "en": "Tap a request to shorten it and watch later bars move. Each row lists its prerequisites. Choose the fastest page, then tap Check plan. Compare a missed attempt with Show best plan. Guide explains the timeline and reset option."
    }
  ],
  "glb-2808": [
    "Foldcrest: Route Summary",
    {
      "en": "Select blocks that cover all green routes without including extras. Overlapping blocks replace each other. Check summary tests the smallest exact set. Use Show best set after a miss. Guide explains alignment and reset."
    }
  ],
  "glb-2809": [
    "Tagferry: Route Targets",
    {
      "en": "Select every card sharing at least one complete route target. Ignore the RD and tap None if no card matches. Check match highlights eligible cards and explains mistakes. Guide contains the matching rules and reset control."
    }
  ],
  "glb-2807": [
    "Peervane: BGP Decisions",
    {
      "en": "Tap the first row that breaks the tie, then select the winning path below the table. Check decision explains both choices. Skip MED if the first AS numbers differ. Guide shows the rule order and reset option."
    }
  ],
  "glb-2801": [
    "Loomport: ACI Maps",
    {
      "en": "Tap an EPG card on the left and a bridge domain card on the right. Match the BD names, then tap Check links. In Shared VRF, connect the other group that reaches the same VRF. Open Guide for definitions and reset."
    }
  ],
  "glb-2804": [
    "Shiftglen: Call Windows",
    {
      "en": "Convert the incoming UTC time to the schedule offset. Pick the local day and time, then the partition status. Check call shows the result. Drag Explore to try nearby times. Guide explains the weekly schedule and reset."
    }
  ],
  "glb-2805": [
    "Keydove: Attendant Lab",
    {
      "en": "Pick an action for each highlighted key. Tap a key to change its action before choosing Check menu. Repair keys clears only incorrect assignments. Guide explains each action and lets you reset."
    }
  ],
  "glb-2806": [
    "Queuevale: Voice Routing",
    {
      "en": "Mark every ready agent who meets the skill requirement. Tap a name below the cards, then Check queue. Compare the other rule changes the phone marker without changing your grade. Open Guide for definitions and reset."
    }
  ],
  "glb-2810": [
    "Rackfin: VNF Placement",
    {
      "en": "Tap two hosts with enough resources and select Check pair. Tap a rack or feed under Test one outage to compare surviving copies. Tap again to restore it. Guide explains credits, capacity and reset."
    }
  ],
  "glb-2783": [
    "Jitterbay: SLA Lab",
    {
      "en": "Select all paths within the three limits or choose None. Tap Check paths. Red values exceed a limit. Adjust one metric after grading and use Restore to return to the original threshold. Guide includes a reset option.",
      "ja": "3つの上限をすべて満たす経路を選び、該当する経路がなければ「該当なし」を選んで「判定する」をタップします。上限を超えた値は赤くなります。判定後は上限を変更し、「元に戻す」で復元できます。進捗はガイドでリセットできます。"
    }
  ],
  "glb-2798": [
    "Branchkiln: EPG Atlas",
    {
      "en": "Select all EPGs matching the prompt and tap Check map. Follow each BD to its VRF below. A plus requires both conditions. After grading, tap a card to trace its links. Guide includes Reset progress."
    }
  ],
  "glb-2795": [
    "Bootbraid: Boot Order Lab",
    {
      "en": "Tap all five sources in priority order and choose Run tests. Tap a selected source again to remove it before grading. After grading, toggle devices to compare fallback choices. Guide explains the lab and includes Reset progress."
    }
  ],
  "kor-0171": [
    "간극수첩 - 농업기계정비기능사",
    {
      "ko": "두께를 선택해 틈새 확인을 누르세요. 최대 통과값을 찾은 뒤 양쪽 경계값을 포함해 판정합니다. 도움말에서 기록을 초기화할 수 있습니다. 가상 수치를 실제 정비에 사용하지 마세요. 한국산업인력공단 및 정부 기관과 무관한 독립 학습 앱입니다."
    }
  ],
  "glb-2797": [
    "Tracewisp: Startup Faults",
    {
      "en": "Compare the assignment with the target, then compare the active profile with the assignment. Check the storage path and boot image last. Select the first fault, tap Check diagnosis and apply the repair. Read the updated trace again. Guide contains Reset progress."
    }
  ],
  "glb-2772": [
    "Rowtide: SQL Join Lab",
    {
      "en": "For query 1 choose R1 and R2 for L1, R3 for L2, then Drop · ∅ for both L3 and L4. Tap Check join. In query 2 change both drops to Keep · NULL. COUNT(*) increases from 3 to 5 while COUNT(R.id) stays at 3.",
      "ja": "最初のクエリでは L1 に R1 と R2、L2 に R3 を選び、L3 と L4 は「除外 · ∅」にして「答え合わせ」を押します。次は両方を「残す · NULL」にすると COUNT(*) は 3 から 5 に増え、COUNT(R.id) は 3 のままです。",
      "ko": "첫 쿼리에서 L1은 R1과 R2, L2는 R3을 선택하세요. L3과 L4는 모두 ‘제외 · ∅’를 고르고 ‘채점하기’를 누르세요. 두 번째 쿼리에서는 둘 다 ‘유지 · NULL’로 바꾸세요. COUNT(*)는 3에서 5로 늘고 COUNT(R.id)는 3으로 유지됩니다.",
      "zh": "第一题给 L1 选 R1 和 R2，给 L2 选 R3，L3 和 L4 都选“舍弃 · ∅”，然后点“检查答案”。第二题将后两行改为“保留 · NULL”。COUNT(*) 从 3 增至 5，而 COUNT(R.id) 仍为 3。"
    }
  ],
  "glb-2774": [
    "Loadquay: Capacity Lab",
    {
      "en": "Set Committed to 2 in Plan 01 and tap Check cost. The six-hour total is 172. From Plan 13, move the batch by selecting a start hour.",
      "ja": "プラン01で固定枠を2にして「費用を確認」を押してください。6時間の合計は172です。プラン13からは開始時刻を選んでバッチを移動できます。",
      "ko": "계획 01에서 약정 용량을 2로 맞추고 ‘비용 확인’을 누르세요. 6시간의 합계는 172입니다. 계획 13부터는 시작 시간을 눌러 배치를 옮길 수 있습니다.",
      "zh": "在计划01中将承诺用量调到2，点“核对成本”。六小时总费用为172。从计划13开始，选择开始时间即可移动批次。",
      "pt": "No plano 01, ajuste o compromisso para 2 e toque em Verificar custo. O total de seis horas é 172. A partir do plano 13, escolha a hora inicial para mover o lote.",
      "es": "En el plan 01, ajusta el compromiso a 2 y toca Verificar costo. El total de seis horas es 172. Desde el plan 13, elige la hora de inicio para mover el lote."
    }
  ],
  "glb-2773": [
    "Cutlark: ML Threshold Lab",
    {
      "en": "On round 1 tap Check threshold at 50. Lower it to 40 with minus. Misses drop from five to three while false alarms rise from two to three. Check again for a cost of six. The globe menu changes language and resets progress only after confirmation.",
      "ja": "第1問で50のまま「しきい値を確認」を押し、マイナスで40に下げます。見逃しは5件から3件に減り、誤検出は2件から3件に増えます。再確認するとコストは6です。地球のメニューで言語を変更できます。",
      "ko": "첫 실습에서 50으로 기준값 확인을 누르고 빼기 버튼으로 40까지 낮추세요. 누락은 5개에서 3개로 줄고 오탐은 2개에서 3개로 늘어납니다. 다시 확인하면 비용은 6입니다. 지구본 메뉴에서 언어를 바꿀 수 있습니다.",
      "zh": "第一题在50时点“检查阈值”，再按减号降到40。漏报从5次降到3次，误报从2次增至3次。再次检查，成本为6。点地球图标可以切换语言。"
    }
  ],
  "glb-2775": [
    "Wavecrane: Rollout Lab",
    {
      "en": "Choose Expand on Canary 01. The preview moves from 10% to 25%. Tap Check plan. Both windows pass, including the one exactly at the limits. In the second exercise choose Hold because window A has only 90 requests.",
      "ja": "最初は「拡大」を選ぶと10%から25%に変わります。「判定する」を押してください。上限と同じ値でも合格です。次の問題では区間Aの件数が90しかないため「保留」を選びます。",
      "ko": "첫 실습에서 확대를 선택하면 새 버전의 비중이 10%에서 25%로 바뀝니다. 계획 확인을 누르세요. 한도와 같은 값도 통과입니다. 두 번째 실습에서는 A 구간의 요청이 90건뿐이므로 대기를 선택합니다.",
      "zh": "第一题选择“扩大”，占比从10%变成25%。点击“检查方案”。等于上限也算达标。第二题时段A仅有90次请求，应选择“等待”。"
    }
  ],
  "aws-genai-pro": [
    "Quillray: Retrieval Lab",
    {
      "en": "In Lab 01 tap row 02, then Check cutoff. The first two hits cost 150 tokens and cover two of five relevant passages. Row 03 adds an off-topic passage, breaking the 100% precision requirement.",
      "ko": "첫 실습에서 02행을 누르고 범위 확인을 선택하세요. 처음 두 문서는 총 150토큰이며 관련 문서 5개 중 2개를 찾습니다. 03행까지 포함하면 정밀도 100% 조건이 깨집니다.",
      "ja": "最初の演習で02行目を選び「判定する」をタップします。150トークンで関連文書5件のうち2件を取得します。03行目を含めると適合率100%の条件を満たせません。",
      "zh": "第一题点按第02行，再点按“检查范围”。前两篇共150个词元，覆盖5篇相关文档中的2篇。加入第03行后，精确率低于要求的100%。"
    }
  ],
  "glb-2788": [
    "Gatewren: Access Lab",
    {
      "en": "On the first pass choose Team before the change and Repair after it. Tap Check both. The badge stays valid, but the device needs an update. In Try changes switch Update to Ready to see Team.",
      "ja": "最初の入館証は変更前に「社内」、変更後に「修復」を選び「両方を判定」を押します。身分証は有効ですが端末は要更新です。「条件を試す」で端末を「適合」にすると「社内」に変わります。"
    }
  ],
  "glb-2789": [
    "Twinroost: Failover Lab",
    {
      "en": "For Drill 01 pick A, B, B, Off, A and tap Check route. B stays active when A returns in step 3. Both are down in step 4. Tap Replay route to walk through the changes.",
      "ja": "演習01では左から A、B、B、停止、A を選び「経路を判定」を押します。時点3で A が復帰しても担当は B のままです。時点4は両方が停止します。「経路を再生」で確認できます。"
    }
  ],
  "glb-0969": [
    "Basinray: WV Wastewater Math",
    {
      "en": "On Tank 01 pick 30 min to open Flow lab. Try 2× and drag the slider. At 80 gpm the same 1200 gallons pass in 15 minutes. Tap the question mark for formulas."
    }
  ],
  "glb-0886": [
    "Vinolume: Wine Term Cards",
    {
      "en": "In set 1 select Riesling and Chardonnay, then tap Check cards. Open the book to look up any term.",
      "zh-Hant": "第 1 組請選 Riesling 和 Chardonnay，再按「核對卡片」。點選書本可查詢術語。",
      "nl": "Kies in reeks 1 Riesling en Chardonnay en tik op Controleer. Open het boek om een term op te zoeken.",
      "fr": "Dans la série 1, choisissez Riesling et Chardonnay puis touchez Vérifier. Ouvrez le livre pour consulter le lexique.",
      "de": "Wähle in Runde 1 Riesling und Chardonnay und tippe auf Prüfen. Im Buch findest du das Glossar.",
      "el": "Στην ομάδα 1 επίλεξε Riesling και Chardonnay και πάτησε Έλεγχος. Άνοιξε το βιβλίο για το γλωσσάρι.",
      "it": "Nella serie 1 scegli Riesling e Chardonnay e tocca Verifica. Apri il libro per consultare il glossario.",
      "ja": "セット1で Riesling と Chardonnay を選び「答え合わせ」を押します。本のアイコンから用語を確認できます。",
      "ko": "첫 세트에서 Riesling과 Chardonnay를 고르고 정답 확인을 누르세요. 책 아이콘을 누르면 용어집이 열립니다.",
      "pt": "Na série 1 escolha Riesling e Chardonnay e toque em Verificar. Abra o livro para consultar o glossário.",
      "es": "En el grupo 1 elige Riesling y Chardonnay y pulsa Comprobar. Abre el libro para consultar el glosario.",
      "tr": "İlk grupta Riesling ve Chardonnay seçip Kontrol et düğmesine dokun. Terimler için kitabı aç.",
      "ru": "В первой группе выберите Riesling и Chardonnay и нажмите «Проверить». Нажмите на книгу для просмотра словаря.",
      "zh-Hans": "第 1 组请选择 Riesling 和 Chardonnay，然后点击“核对答案”。点击书本图标可查看术语表。"
    }
  ],
  "glb-2790": [
    "Badgefern: Identity Lab",
    {
      "en": "In case 01 choose A and PKI, then tap Check pair. A certificate chain points to PKI. The book opens the Field guide. If you miss, tap a different clue or badge before checking again.",
      "ja": "最初のケースではAとPKIを選び「組み合わせを判定」を押します。証明書チェーンがPKIの手がかりです。本のアイコンで用語ガイドを開けます。不正解の場合は手がかりかバッジを変更して再判定してください。"
    }
  ],
  "glb-0970": [
    "Fieldquill: PA Record Lab",
    {
      "en": "On File 01 flag Printable file and Separate site, then tap Check file. Leave Retention and Brand name clear. After Audit complete, tap a row to read its Rule card. Rules opens the reference."
    }
  ],
  "glb-0818": [
    "Relayfin: Report Studio",
    {
      "en": "In Night market choose Exact location for Clock arch, stall 12 and Access for Entry via the river gate. Open Field guide to compare the two E fields. Finish all seven lines and tap Next scene. Replay missed scenes until clear to switch direction. Progress stays on this device."
    }
  ],
  "kor-0261": [
    "표본정원 청소년지도사 1급 연구방법론",
    {
      "ko": "첫 번째 밭에서 답을 고르고 정답 확인을 누르세요. 15번부터는 화면의 숫자판으로 답을 입력하고 지우기로 끝자리를 수정할 수 있습니다. 한 밭을 마치면 틀린 문제만 다시 풀고 다음 밭으로 이동합니다."
    }
  ],
  "glb-2791": [
    "Skyweft: Cloud Access Lab",
    {
      "en": "In Cloud clinic, select Platform service and tap Confident to check your choice. Tap Unsure instead to save a case even if your answer is correct. After ten decisions, open See breakdown and select Replay saved cases. Progress is stored on this device."
    }
  ],
  "glb-0971": [
    "Bendloom: Pipe Path Lab",
    {
      "en": "Tap a dimension to highlight its pipe section. In Full route enter 54 and tap Check length. For a missing length subtract the known sections from the total. After the last drawing choose Review misses to practise mistakes. Español switches the display without resetting your work.",
      "es": "Pulsa una medida para resaltar su tramo. En Ruta completa escribe 54 y pulsa Comprobar. Para obtener la longitud faltante, resta del total las medidas conocidas. Al final, pulsa Revisar errores para repetir los ejercicios pendientes. English cambia el idioma sin borrar tu progreso."
    }
  ],
  "glb-2792": [
    "Archmint: Design Pairs",
    {
      "en": "Assign Site-to-site IPsec to A and MPLS Layer 3 VPN to B in Branch links. Check pair reveals both matches. Tap Next pair to continue. After 20 pairs, See results opens your Design report. Retry missed pairs appears when either slot was incorrect. Your progress stays on this device."
    }
  ],
  "glb-2874": [
    "Professional Scrum Master III",
    {
      "en": "Choose a chapter and write an answer. Review draft keeps your first version. Check the points you addressed, revise your answer and compare both versions. Finish review records your practice."
    }
  ],
  "glb-2870": [
    "PfMP Portfolio Management",
    {
      "en": "Pick two projects. Keep cost and risk within their limits and maximize total impact. Check pair explains your mix. Board update opens a follow-up question."
    }
  ],
  "glb-2872": [
    "Professional Scrum Master I",
    {
      "en": "Tap a stage on Sprint map. Choose Accountabilities and start a round. Pick the person responsible and tap Check answer. Use Retry misses to revisit difficult decisions.",
      "ja": "スプリントマップで各イベントを確認。「責任」から開始し、担当者を選んで「答え合わせ」をタップ。間違えた問題は「復習」から再挑戦できます。",
      "zh-Hans": "轻点路线图查看事件。选择职责并开始练习，选出负责的人后点核对答案。可以在重练错题中再次作答。"
    }
  ],
  "glb-2873": [
    "PSM II Coaching Cases",
    {
      "en": "Select a chapter and open a case. Choose an intervention, then the evidence that best tests it. Case review explains both decisions. The amber marks identify cases you can repeat in Revisit cases.",
      "zh-Hans": "选择章节并打开案例。先选辅导行动，再选择最能检验效果的证据。案例复盘会解释两次选择。橙色标记的案例可以在重练案例中再次练习。"
    }
  ],
  "glb-2884": [
    "ASQ CQE Quality Engineer",
    {
      "en": "Move the mean or change the spread. See how Cp and Cpk react as the normal curve approaches a specification limit. Review the calculation after each answer, retry mistakes and track daily practice over seven days. Switch among eight languages and work offline.",
      "de": "Verschiebe den Mittelwert oder ändere die Streuung. Verfolge, wie sich Cp und Cpk verändern, wenn die Normalverteilung eine Spezifikationsgrenze erreicht. Prüfe den Rechenweg nach jeder Antwort, wiederhole Fehler und sieh dir deine letzten sieben Lerntage an. In acht Sprachen offline nutzbar.",
      "es": "Mueve la media o cambia la dispersión. Observa qué ocurre con Cp y Cpk cuando la curva normal se acerca a un límite de especificación. Revisa los cálculos después de cada respuesta, repite los errores y consulta tu actividad de los últimos siete días. Practica sin conexión en ocho idiomas.",
      "pl": "Przesuń średnią lub zmień rozrzut i obserwuj, jak zmieniają się Cp i Cpk, gdy krzywa rozkładu normalnego zbliża się do granicy specyfikacji. Sprawdź obliczenia po każdej odpowiedzi. Powtórz błędne zadania i zobacz aktywność z ostatnich siedmiu dni. Ucz się offline w ośmiu językach.",
      "cs": "Posuňte průměr nebo změňte šířku křivky. Sledujte, jak se mění Cp a Cpk, když se křivka normálního rozdělení blíží k mezi specifikace. Po každé odpovědi si ověřte výpočet, zopakujte chybné úlohy a prohlédněte si aktivitu za posledních sedm dní. Procvičujte offline v osmi jazycích.",
      "sk": "Posuňte priemer alebo zmeňte šírku krivky. Sledujte, ako sa menia Cp a Cpk, keď sa krivka normálneho rozdelenia blíži k medzi špecifikácie. Po každej odpovedi si overte výpočet, zopakujte chybné úlohy a prezrite si aktivitu za posledných sedem dní. Cvičte offline v ôsmich jazykoch.",
      "zh-Hans": "调整均值或标准差，观察正态分布曲线接近规格限时 Cp 和 Cpk 如何变化。 每次作答后查看计算步骤，重练错题，回顾最近七天的答题记录。支持八种语言，可离线练习。",
      "ko": "평균과 표준편차를 움직여 보세요. 정규분포 곡선이 규격 한계에 가까워질 때 Cp와 Cpk가 어떻게 달라지는지 확인할 수 있습니다. 답을 고르면 계산 과정을 볼 수 있습니다. 틀린 문제를 다시 풀고 최근 7일의 풀이 기록을 확인하세요. 8개 언어로 오프라인에서 학습할 수 있습니다."
    }
  ],
  "glb-2887": [
    "ASQ CRE Reliability Engineer",
    {
      "en": "Tap A, B or C to switch a block off or on. Choose a chapter, calculate system reliability and inspect all eight possible states after checking your answer.",
      "zh-Hans": "轻点 A、B 或 C 模拟故障或修复。选择章节，计算系统可靠度，核对答案后查看全部八种状态。",
      "ko": "A, B, C를 눌러 부품 고장과 복구를 시험합니다. 챕터를 선택해 시스템 신뢰도를 계산하고 정답을 확인한 뒤 8가지 작동 상태를 살펴보세요."
    }
  ],
  "glb-2888": [
    "ASQ CMQ/OE Quality Manager",
    {
      "en": "Tap categories from largest to smallest. Stop at the first total that meets the target. Tap again to remove a category. Check order compares your selection with the Pareto chart.",
      "zh-Hans": "按贡献从高到低依次点选类别，累计占比首次达到目标时停止。再次轻点可移除选项。核对顺序后，可对照帕累托图查看答案。"
    }
  ],
  "glb-2896": [
    "ASQ CSSBB Six Sigma Black Belt",
    {
      "en": "Read A from left to right. The solid line represents low B and the dashed line represents high B. Select one number and tap Check value to inspect the calculation.",
      "zh-Hans": "从左到右读取 A 的水平。实线代表 B 的低水平，虚线代表高水平。选择数值后轻点“核对数值”查看计算步骤。"
    }
  ],
  "glb-2922": [
    "Sustainable Investing Cert.",
    {
      "en": "Drag the two limits to see which firms qualify. Choose a chapter and select all companies that meet its rule. Check screen compares your choices with the threshold. Retry mistakes keeps missed cases."
    }
  ],
  "glb-2923": [
    "Investment Foundations Cert.",
    {
      "en": "Adjust the price limit to see which levels fill. Pick a chapter, choose an answer and tap Check answer to see the trade at each price. Retry mistakes reopens missed orders."
    }
  ],
  "glb-2890": [
    "ASQ CPGP Pharmaceutical GMP",
    {
      "en": "Slide the day marker to see the active revision. Choose a chapter and tap Start practice. Select one answer, then tap Check record. Both dates count. Use Retry mistakes for missed files."
    }
  ],
  "glb-2924": [
    "CIPM Level I",
    {
      "en": "Move the deposit slider to see how cash affects gains. Open a chapter, compare the four balances and select a return. Check answer shows the calculation. Retry mistakes reopens missed cases."
    }
  ],
  "glb-2925": [
    "CIPM Level II",
    {
      "en": "Drag along the line to read a month. Choose Peak, Trough, Depth or Recovery. Tap Check answer to compare the index with its running high. Retry mistakes reopens missed charts."
    }
  ],
  "glb-2926": [
    "FRM Part I",
    {
      "en": "Slide the confidence level to change the orange tail. Select one answer and tap Check value. Retry mistakes reopens missed distributions.",
      "zh-Hans": "拖动置信水平滑块，查看橙色尾部的变化。选择答案后点击核对数值。点击重练错题可重新练习。"
    }
  ],
  "glb-2927": [
    "FRM Part II",
    {
      "en": "Slide the inflow amount to test the cap. Choose a chapter and tap Check value to see the calculation. Retry mistakes reopens missed cases.",
      "zh-Hans": "拖动流入量滑块，观察上限的影响。选择章节后点击核对数值，查看计算步骤。点击重练错题可再次作答。"
    }
  ],
  "glb-2928": [
    "SCR Climate Risk",
    {
      "en": "Compare Total and Per batch. Pick a chapter to calculate emissions change, intensity, a target cap or the cut needed. Use Check answer to see the calculation and Retry mistakes to return to missed cases."
    }
  ],
  "glb-2929": [
    "RAI Risk and AI",
    {
      "en": "Change the alert cutoff to compare false alerts and missed events. Select a chapter to practise counting errors, measuring precision or comparing penalties. Check answer reveals the calculations. Retry mistakes reopens missed cases."
    }
  ],
  "glb-2919": [
    "CFA Level I Cash Cycle Prep",
    {
      "en": "Move the slider to change supplier credit. Choose a chapter to practise the operating cycle, cash gap, peer comparison or payment terms. Check answer shows the calculation. Retry mistakes returns to missed cases."
    }
  ],
  "glb-2920": [
    "CFA Level II Prep",
    {
      "en": "Adjust the return slider to compare the equity charge with earnings per share. Use one issuer brief for four questions. Check answer reveals the calculation and Retry mistakes restores the facts needed for each missed question."
    }
  ],
  "glb-2921": [
    "CFA Level III Portfolio Prep",
    {
      "en": "Slide the equity weight to test the target band. Choose a policy and a case. Select Buy, Hold or Sell and write a reason. Review all three checks, revise your answer and compare drafts. Finish review records progress on this device."
    }
  ],
  "glb-2877": [
    "PSPO III Product Owner",
    {
      "en": "Tap a chart row to inspect the change. Write your first call and reveal the next fact. Decide whether to keep or change your recommendation, select a review point and update your answer."
    }
  ],
  "glb-2875": [
    "PSPO I Scrum Product Owner",
    {
      "en": "Change the goal in Value lab and tap an idea to compare its estimate. Start a chapter, check your answer and open Retry misses to revisit errors.",
      "ja": "価値ラボで目標を切り替え、案をタップして効果の予測を比較します。章を選んで解答し、間違えた問題は復習からやり直せます。",
      "zh-Hans": "在价值实验室中切换目标，轻点方案对比预期效果。选择章节并核对答案，在重练错题中再次挑战。"
    }
  ],
  "glb-2895": [
    "ASQ CSSGB Six Sigma Green Belt",
    {
      "en": "Move a slider to change the yield at one stage. Open a chapter, choose a value and tap Check metric. Retry mistakes keeps the cases you missed.",
      "zh-Hans": "拖动滑块调整各阶段通过率。选择章节和答案，轻点“核对结果”查看计算过程。在“重练错题”中复习。"
    }
  ],
  "glb-2826": [
    "ISSMP Contingency Prep",
    {
      "en": "Pick a chapter on the Recovery board. Tap tasks in the order one crew should handle them. Undo removes the last task. Check timing compares your schedule with the best plan. Retry missed plans revisits unresolved cases."
    }
  ],
  "glb-2831": [
    "CDPSE Privacy Engineering",
    {
      "en": "Read the recipient’s task and tap a field to send it. Tap again to lock it. Check selection shows missing and extra fields. Open Retry mistakes on Privacy routes to revisit a case."
    }
  ],
  "glb-2825": [
    "ISSEP Requirements Prep",
    {
      "en": "Open a chapter in Trace lab and tap Start round. Choose a design and one observation, then tap Check links. Green checks identify the matching choices. Repair links opens cases with a missed connection. Tap a day to see its case count."
    }
  ],
  "glb-2892": [
    "CMDA Medical Device Auditor",
    {
      "en": "Open Pareto cutoffs and tap a bar to include every bar to its left. Tap Start chapter to practise. In Time intervals, tap each interval separately. Select Check answer to see feedback. Use Chapters to return to your daily history. Missed cases come first when you resume."
    }
  ],
  "glb-2858": [
    "HFCP Hyperledger Fabric",
    {
      "en": "Open Exam guide to explore the four domains. Choose a chapter and tap a preview row for a hint. Tap Start chapter, select a row and choose Check answer. Use Chapters to return to daily attempts. Missed logs appear first when you resume."
    }
  ],
  "glb-2823": [
    "CSSLP Secure Software",
    {
      "en": "Open a chapter and use the preview to explore the dots. Tap Start chapter. Select one or more rows or tests, then Check answer. If no row lacks a passing test, select None. Use Chapters to review daily attempts. Missed cases return first."
    }
  ],
  "glb-2822": [
    "CGRC Compliance Monitoring",
    {
      "en": "Open a chapter and tap a month to flag it. Tap Start chapter to begin scoring. Select every exception or None, then Check answer. A dash means no entry. Missed cases return first."
    }
  ],
  "glb-2824": [
    "ISSAP Access Architecture",
    {
      "en": "Pick a chapter and try the preview. Tap Start chapter to score your answers. Combine roles for an exact match, flag conflicting roles or choose the rights that remain. Tap Check answer to see why."
    }
  ],
  "glb-2779": [
    "200-201 CCNACBR",
    {
      "en": "Choose a chapter and try a row in the preview. Start chapter saves attempts on this device. An alert on a benign event is a false positive. A missed incident is a false negative. Review missed cases first when you reopen a chapter."
    }
  ],
  "glb-2786": [
    "300-120 WLSI",
    {
      "en": "Read the DSCP row in the exercise policy and match its UP to the queue key. Divide payload bits by Mbps to obtain microseconds. Add all client times for Direct and compare with one Group transmission.",
      "ja": "演習の設定表で DSCP に対応する UP を探し、キューを選びます。ビット数を Mbps で割ると送信時間は µs になります。個別送信の合計時間を一斉送信1回の時間と比べましょう。"
    }
  ],
  "glb-2834": [
    "Cloud Fundamentals",
    {
      "en": "Choose a chapter and try the preview before tapping Start chapter. Count overlapping outages once and remove maintenance time. Check answer shows the calculation. Reopen a chapter to retry missed cases first."
    }
  ],
  "glb-2832": [
    "Cybersecurity Fundamentals",
    {
      "en": "Choose a chapter and try the preview before tapping Start chapter. In the access grid, a check means yes and a dash means no. Select every qualifying row. In Reduce risk, compare likelihood times impact for controls you can afford."
    }
  ],
  "glb-2859": [
    "Terraform Associate 004",
    {
      "en": "In Read a plan, tap R for the replacement rule. In Track state, select two outcomes. In Build an address, follow the module key and resource index. Check answer explains each result."
    }
  ],
  "glb-2853": [
    "KCSA Kubernetes Security",
    {
      "en": "Preview a chapter and tap Start chapter when ready. In Map permissions, match each verb to the namespace in its binding. In policy cases, evaluate the direct requests shown. Check answer explains the result."
    }
  ],
  "glb-2891": [
    "CFSQA Food Safety Auditor",
    {
      "en": "Tap a bin to highlight its shipments. In Check revisions, pick the latest effective date on or before the audit. In Rank findings, start with the largest category and stop when the total reaches the target."
    }
  ],
  "glb-2843": [
    "Cloud Network Engineer",
    {
      "en": "Tap a pair to read its address range. Subtract four reserved addresses from a primary range. For redundant links, disconnect one before comparing capacity with peak demand.",
      "ja": "ペアをタップして範囲を確認します。プライマリ範囲では予約済みの4個を引きます。回線を1本切断し、残りの容量とピークを比較しましょう。"
    }
  ],
  "glb-2844": [
    "Cloud Security Engineer",
    {
      "en": "Tap a project to inspect its folder. Switch between Before and After. A key on either the project or its folder grants access. Count each project only once.",
      "ja": "プロジェクトをタップして親フォルダを確認し、変更前後を切り替えます。自身か親に鍵があれば閲覧できます。重複は1回だけ数えます。"
    }
  ],
  "glb-2846": [
    "Google Workspace Administrator",
    {
      "en": "Tap a count for a hint. Find the free slots first, then the part of the request that will not fit. For two groups, subtract their overlap once.",
      "ja": "数字をタップするとヒントが出ます。空き枠を求めてから、追加できない数を選びます。2つのグループで重複する人数は1回だけ引きます。"
    }
  ],
  "glb-2793": [
    "300-440 ENCC",
    {
      "en": "Tap a bid to inspect its margin. Choose the cheapest qualifying bid and its remaining capacity or time.",
      "ja": "案をタップして余力を確認します。条件を満たす最安の案と、残りの速度または時間を選びます。"
    }
  ],
  "glb-2818": [
    "CC Certified in Cybersecurity",
    {
      "en": "Select the latest start and earliest end. If a room closes, keep the longer uninterrupted interval.",
      "ja": "最も遅い開始と最も早い終了を選びます。閉室時間を除き、長い方の時間帯を残します。",
      "de": "Wähle den spätesten Beginn und das früheste Ende. Bei einer Sperrzeit zählt der längere Abschnitt.",
      "es": "Elige el inicio más tardío y el final más temprano. Si hay un cierre, conserva el tramo más largo.",
      "zh-Hans": "选择最晚的开始时间和最早的结束时间。如有闭馆时段，请保留较长的连续时段。"
    }
  ],
  "glb-2819": [
    "SSCP",
    {
      "en": "Count arrivals during the outage, minus work done manually. After restart, subtract new arrivals from processing capacity. Round up the final minute.",
      "ja": "停止中の受付件数から手作業で処理した分を引きます。再開後は処理速度から新規受付を引き、最後の1分は切り上げます。",
      "es": "Resta el trabajo manual de las entradas durante la parada. Tras el reinicio, descuenta las nuevas entradas de la capacidad y redondea el último minuto hacia arriba."
    }
  ],
  "glb-2820": [
    "CISSP",
    {
      "en": "Pick the highest remaining level. Scan down each column for a team with a check on every included file.",
      "ja": "残った文書の最も高いレベルを選びます。各列を縦に見て、全てにチェックが付くチームを探します。",
      "de": "Wähle die höchste verbleibende Stufe. Suche die Spalte mit einem Haken für jede enthaltene Datei.",
      "es": "Elige el nivel más alto de los archivos incluidos. Busca la columna con una marca en cada fila válida.",
      "zh-Hans": "选择保留文件中的最高级别。逐列查看，找出在所有保留文件中都有勾选的团队。"
    }
  ],
  "glb-2821": [
    "CCSP",
    {
      "en": "Add inactivity to the last use day. Compare both retention limits and any hold. Choose the first run on or after the latest date.",
      "ja": "最終使用日に未使用期間を足します。2つの保存期限と保留解除日を比べ、最も遅い日以降の最初の処理日を選びます。",
      "de": "Addiere die Inaktivität zum letzten Nutzungstag. Vergleiche beide Fristen und die Freigabe. Wähle den ersten Lauf ab dem spätesten Termin.",
      "zh-Hans": "最后使用日加上闲置期即为归档日。比较两个保留期限与解除日期，选择不早于最晚日期的首次处理日。"
    }
  ],
  "glb-2827": [
    "CISA",
    {
      "en": "Count from one, skipping voids. Tap the first eligible receipt and move forward by the interval. Start over for each batch. Count only marked receipts with a missing approval.",
      "ja": "取消を除き、1から数えます。開始位置から一定間隔で明細をタップ。グループごとに数え直し、抽出した中の未承認件数を確認します。",
      "de": "Zähle ab eins ohne Stornos. Markiere Belege ab der Startposition im vorgegebenen Abstand. Beginne je Gruppe neu und zähle fehlende Freigaben in der Auswahl.",
      "es": "Cuenta desde uno sin anulados. Marca el primer recibo y avanza según el intervalo. Reinicia en cada lote y cuenta los recibos seleccionados sin aprobar.",
      "fr": "Comptez dès un sans les pièces annulées. Marquez la première pièce puis avancez du pas indiqué. Recommencez par lot et comptez les accords manquants dans la sélection.",
      "ko": "취소 건을 빼고 1부터 셉니다. 첫 위치에서 지정한 간격으로 전표를 눌러 보세요. 그룹마다 다시 세고 선택한 전표 중 승인 누락 건수를 확인하세요.",
      "zh-Hans": "跳过作废凭证，从 1 开始计数。从起始位置按指定间隔点选凭证。每批重新计数，统计样本中缺少审批的凭证。"
    }
  ],
  "glb-2836": [
    "Cloud Digital Leader",
    {
      "en": "Compare four monthly offers. A is flat, B bills each unit, C includes a quota and D discounts units above a threshold. Reset tiers each month. Add the setup fee once.",
      "ja": "Aは定額、Bは従量制、Cは基本枠を超えた分に追加料金、Dは一定量を超えると単価が下がります。月ごとに枠をリセットし、初期費用は一度だけ加算します。",
      "es": "A es fijo y B cobra por unidad. C incluye una cuota de uso y D rebaja el precio por encima de un umbral. Reinicia los tramos cada mes. Suma el coste inicial una vez.",
      "fr": "A est un forfait, B facture chaque unité, C inclut un quota et D réduit le prix au-delà du seuil. Reprenez les paliers chaque mois. Ajoutez les frais initiaux une seule fois.",
      "pt": "A é fixo, B cobra por unidade, C inclui uma franquia e D reduz o preço acima de um limite. Reinicie as faixas todo mês. Some a taxa de adesão só uma vez."
    }
  ],
  "glb-2837": [
    "Associate Cloud Engineer",
    {
      "en": "Use 600 mCPU per vCPU. For requests, tap the two bars and divide the larger average by 60% of the limit. Round each signal up before comparing them.",
      "ja": "1 vCPU あたり600 mCPUで計算します。棒をタップして平均を比べ、大きい方を上限の60%で割ります。各指標を切り上げてから比較します。",
      "es": "Usa 600 mCPU por vCPU. Toca las barras y divide la media mayor por el 60 % del límite. Redondea cada señal hacia arriba antes de compararlas.",
      "pt": "Use 600 mCPU por vCPU. Toque nas barras e divida a maior média por 60% do limite. Arredonde cada sinal para cima antes de comparar."
    }
  ],
  "glb-2848": [
    "LFCS",
    {
      "en": "Match complete directories. For a linear volume, divide the increase by the extent size. The last usable IPv4 address is one below broadcast in these subnets.",
      "ja": "ディレクトリ名全体を比較。リニア LV は増加分をエクステントサイズで割ります。演習の最終ホストはブロードキャストの1つ前です。",
      "de": "Ganze Verzeichnisnamen vergleichen. Den Zuwachs des linearen LV durch die Extent-Größe teilen. Der letzte Host liegt hier direkt vor der Broadcastadresse.",
      "zh-Hans": "逐级匹配完整目录名。线性逻辑卷的增量除以区段大小即可得到新增区段数。本练习中的最后一个主机地址是广播地址减一。"
    }
  ],
  "glb-2830": [
    "CGEIT",
    {
      "en": "Check the limit before ranking impact. A proposal needs enough votes or savings and must stay within staff time or risk tolerance. Open Review missed decisions to try again.",
      "zh-Hans": "先检查限制，再比较影响分。票数和节省额要达到下限，人日和剩余风险不能超过上限。在“复习错题”中重新作答。"
    }
  ],
  "glb-2849": [
    "CKA Kubernetes Administrator",
    {
      "en": "Compare the requested CPU and memory with each node’s unreserved amounts. Exclude other zones, then count whole Pods using the smaller resource ratio.",
      "ja": "各ノードの未予約量と CPU・メモリの要求を比較。対象外のゾーンを除き、両方の資源で収まる Pod 数を求めます。",
      "zh-Hans": "先匹配区域，再比较节点未预留的 CPU 和内存与 Pod 请求量。分别计算两种资源可容纳的完整 Pod 数，取较小值。"
    }
  ],
  "glb-2850": [
    "CKAD Kubernetes App Developer",
    {
      "en": "Round maxUnavailable down and maxSurge up. Count new Pods that are not yet available against the active limit. Check removals and additions separately.",
      "ja": "maxUnavailable は切り捨て、maxSurge は切り上げ。利用可能になる前の新版も稼働数に含め、削減と追加を別々に判定します。",
      "zh-Hans": "maxUnavailable 向下取整，maxSurge 向上取整。尚不可用的新版 Pod 也占用活动副本额度。分别计算移除和新增的上限。"
    }
  ],
  "glb-2851": [
    "CKS Kubernetes Security",
    {
      "en": "Read each binding separately. In each namespace count every verb and resource pair once, even when both bindings grant it. Use Grant map to compare the three totals.",
      "ja": "名前空間ごとに動詞とリソースの組を数えます。両方の規則で許可された組は1回だけ集計し、権限マップで比較します。",
      "zh-Hans": "按命名空间统计不同的动词和资源组合。两条规则授予的相同权限只计一次，在权限矩阵中比较三个命名空间。"
    }
  ],
  "glb-2852": [
    "KCNA Kubernetes Cloud Native",
    {
      "en": "Choose one term for the scenario and another for the definition. After checking both, tap a term to compare its meaning with the other three.",
      "ja": "場面と特徴に合う用語を1つずつ選択。答え合わせ後に用語をタップすると、4つの定義を比較できます。",
      "zh-Hans": "为场景和定义各选一个术语。检查答案后，点击任意术语，对照四个选项的含义。"
    }
  ],
  "glb-2857": [
    "FinOps Certified Practitioner",
    {
      "en": "Choose an amount and the activity it represents. Check the formula, then retry missed cases from Chapters.",
      "ja": "金額と関連する業務を選び、答え合わせで計算式を確認。間違えた問題は章内で再挑戦できます。"
    }
  ],
  "glb-2869": [
    "PMI-CP",
    {
      "en": "Choose a floor and tap its chapter button. Use the day counter in Notice window. After checking your answer, return to Site desk to review mistakes.",
      "ko": "층을 선택하고 아래 챕터 버튼을 누르세요. 통지 기한 사례에서는 대기 일수를 조절할 수 있습니다. 채점한 뒤 현장 보드에서 오답을 복습하세요.",
      "ar": "اختر طابقًا ثم اضغط على زر الفصل أسفله. غيّر مدة الانتظار في حالة مهلة الإخطار. بعد التحقق من الإجابة، عد إلى لوحة الموقع لمراجعة الأخطاء.",
      "de": "Wählen Sie eine Etage und tippen Sie auf die Schaltfläche darunter. Ändern Sie im Fall Meldefrist die Wartezeit. Über die Bauübersicht können Sie Fehler wiederholen.",
      "es": "Elige una planta y pulsa el botón del capítulo. Ajusta la espera en Plazo de aviso. Una vez comprobada la respuesta, vuelve al panel para repasar los errores.",
      "fr": "Sélectionnez un étage puis touchez le bouton du chapitre. Modifiez le délai dans le cas Délai de notification. Retrouvez vos erreurs dans le tableau de chantier.",
      "ja": "階を選び、その下の章ボタンを押します。「通知期限」では待ち日数を調整できます。解答を確認したら現場ボードから間違いを復習できます。",
      "pt-BR": "Escolha um andar e toque no botão do capítulo. Ajuste a espera no caso Prazo de notificação. Confira a resposta e volte ao painel da obra para rever os erros.",
      "zh-Hans": "选择楼层，再点下方的章节按钮。在通知期限案例中调整等待天数，检查答案后返回现场看板复习错题。",
      "zh-Hant": "選擇樓層，再點下方的章節按鈕。在通知期限案例中調整等待天數，核對答案後返回工地看板複習錯題。"
    }
  ],
  "glb-2829": [
    "CRISC",
    {
      "en": "Choose a response and tap Check. On the chart, drag the slider to the highest probability that keeps expected loss within the limit. For 80 points of impact and a limit of 12, try 15%. Tap Retry to correct a missed step.",
      "es": "Elige una respuesta y pulsa Comprobar. Mueve el control hasta la mayor probabilidad que no supere el límite de pérdida. Con un impacto de 80 puntos y un límite de 12, prueba el 15 %. Pulsa Reintentar para corregir un error.",
      "ja": "対応を選び「判定」を押します。予想損失が上限以下になる最大の発生確率にスライダーを合わせます。影響度80、上限12なら15％です。「再挑戦」で間違えた問題を解き直せます。"
    }
  ],
  "glb-1074": [
    "Highfield L2 Food Safety",
    {
      "en": "Compare the recipe with the label. Tap the missing or unhighlighted allergen, then compare the original and corrected text. Open Chapters to retry mistakes or select a day on the chart.",
      "lt": "Palygink receptūrą su etikete. Pasirink trūkstamą arba neišryškintą alergeną ir patikrink pataisytą etiketę. Skyrių lange pakartok klaidas arba pasirink dieną diagramoje.",
      "pl": "Porównaj recepturę z etykietą. Wskaż pominięty lub niewyróżniony alergen i sprawdź poprawioną etykietę. W widoku rozdziałów wróć do błędów lub wybierz dzień na wykresie.",
      "pt": "Compare a receita com o rótulo. Toque no alergénio em falta ou sem destaque e confira o rótulo corrigido. Em Capítulos, reveja os erros ou selecione um dia no gráfico.",
      "sk": "Porovnaj receptúru s etiketou. Vyber chýbajúci alebo nezvýraznený alergén a skontroluj opravenú etiketu. V kapitolách si zopakuj chyby alebo vyber deň v grafe.",
      "cy": "Cymharwch y rysáit â’r label. Dewiswch yr alergen sydd ar goll neu heb ei amlygu, yna gwiriwch y label wedi’i gywiro. Yn y penodau, adolygwch gamgymeriadau neu dewiswch ddiwrnod ar y siart."
    }
  ],
  "kor-0332": [
    "TAT 2급",
    {
      "ko": "당기 비용에서는 올해의 마지막 달을 선택하세요. 상품 문제에서는 기초 상품과 순매입액의 합계를 확인하세요. 만 원 단위로 금액을 입력하고 정답 확인을 누르세요. 결과 화면에서 틀린 단원을 누르면 오답만 다시 풀 수 있어요."
    }
  ],
  "hrdk-0553": [
    "의류기술사",
    {
      "ko": "단원에서 치수를 조절한 뒤 계산 확인을 누르세요. 구술 질문에 먼저 답하고 예시와 비교해 보세요. 결과 화면에서 누적 오답만 다시 풀 수 있어요."
    }
  ],
  "hrdk-0599": [
    "국가유산수리기능자(화공)",
    {
      "ko": "화첩에서 단원을 선택하고 실습 시작을 누르세요. 꽃띠와 겹꽃은 더하기와 빼기로 바꾸고, 대칭과 배색은 점이나 색을 누르세요. 도면 확인을 누르면 풀이가 나옵니다."
    }
  ],
  "glb-0032": [
    "Vermont Journeyman Electrician",
    {
      "en": "In Circuit lab, keep the voltage and resistance fixed and switch from series to parallel. Choose the total current to see the calculation. To continue a saved card round, tap Resume practice on the study plan.",
      "es": "En Laboratorio de circuitos, mantén el voltaje y la resistencia y cambia de serie a paralelo. Elige la corriente total para ver el cálculo. Para retomar una ronda guardada, toca Continuar práctica en el plan de estudio."
    }
  ],
  "kor-0297": [
    "TOEIC Speaking 연습",
    {
      "ko": "연습실에서 과일 가게를 고르고 준비 시작을 누르세요. 바로 답변하기를 누르면 30초 동안 말할 수 있습니다. 녹음하려면 시작 전에 내 답변 녹음을 켜고 마이크 사용을 허용하세요. 답변 끝내기에서 내 답변 듣기로 확인한 뒤 녹음 삭제를 누르세요. 저장하거나 나가도 녹음은 삭제됩니다. 녹음 없이도 모든 문제를 연습할 수 있습니다."
    }
  ]
};
    if (Object.prototype.hasOwnProperty.call(paid, app)) {
      const [name, tips] = paid[app];
      const labels = {
        lt: ["Pradžia","Mokamoje „iOS“ versijoje nereikia prisijungti ar pirkti papildomai. Norėdami atsisiųsti dar kartą, naudokite tą pačią „Apple“ paskyrą, su kuria pirkote programėlę.","Kitos versijos"],
        "pt-BR": ["Primeiros passos","A versão paga para iOS dispensa login e compras adicionais. Para baixar de novo, use a mesma Conta Apple da compra.","Outras versões"],
        ar: ["البدء","لا يتطلب إصدار iOS المدفوع تسجيل الدخول أو مشتريات إضافية. لإعادة التنزيل، استخدم حساب Apple الذي اشتريت التطبيق به.","الإصدارات الأخرى"],
        cs: ["Začínáme","Placená verze pro iOS nevyžaduje přihlášení ani další nákupy. Pro opětovné stažení použijte účet Apple, přes který jste aplikaci zakoupili.","Další verze"],
        pl: ["Pierwsze kroki","Płatna wersja na iOS nie wymaga logowania ani dodatkowych zakupów. Aby pobrać ją ponownie, użyj konta Apple użytego przy zakupie.","Inne wersje"],
        it: ["Come iniziare", "La versione iOS a pagamento non richiede accesso né altri acquisti. Per scaricarla di nuovo usa lo stesso Apple Account.", "Altre versioni"],
        nl: ["Aan de slag", "De betaalde iOS-versie werkt zonder account of extra aankopen. Download opnieuw met het Apple Account van de aankoop.", "Andere versies"],
        el: ["Πρώτα βήματα", "Η έκδοση iOS επί πληρωμή δεν απαιτεί σύνδεση ή επιπλέον αγορές. Για νέα λήψη χρησιμοποιήστε τον λογαριασμό Apple της αγοράς.", "Άλλες εκδόσεις"],
        tr: ["Başlarken", "Ücretli iOS sürümü giriş veya ek satın alma gerektirmez. Yeniden indirmek için satın aldığınız Apple Hesabını kullanın.", "Diğer sürümler"],
        ru: ["Начало работы", "Платная версия для iOS не требует входа или дополнительных покупок. Для повторной загрузки используйте Аккаунт Apple, с которого совершена покупка.", "Другие версии"],
        "zh-Hant": ["使用說明", "iOS 付費版無需登入或額外購買。重新下載時，請使用購買時的 Apple 帳號。", "其他版本"],
        "zh-Hans": ["使用说明", "iOS 付费版无需登录或额外购买。重新下载时，请使用购买时的 Apple 账户。", "其他版本"],
        sk: ["Ako začať", "Platená verzia pre iOS nevyžaduje prihlásenie ani ďalšie nákupy. Na opätovné stiahnutie použite pôvodný Apple účet.", "Iné verzie"],
        cy: ["Dechrau arni", "Nid oes angen mewngofnodi na phrynu dim arall yn y fersiwn taledig ar gyfer iOS. I’w lawrlwytho eto, defnyddiwch yr un cyfrif Apple.", "Fersiynau eraill"],
        gd: ["A’ tòiseachadh", "Chan fheum thu clàradh a-steach no dad eile a cheannach san tionndadh pàighte airson iOS. Cleachd an aon chunntas Apple gus a luchdachadh a-nuas a-rithist.", "Tionndaidhean eile"],
        ko: ["사용 방법", "iOS 유료판은 앱 설치 후 별도 결제나 로그인이 필요하지 않습니다. 다시 설치할 때는 구매한 Apple 계정을 사용하세요.", "이전 버전 및 다른 제품 안내"],
        ja: ["使い方", "iOS の買い切り版は追加購入やログインなしで使えます。再ダウンロードには購入時の Apple Account をお使いください。", "旧版などのご案内"],
        pt: ["Primeiros passos", "A versão paga para iOS não exige login nem compras adicionais. Para baixar novamente, use a Conta Apple usada na compra.", "Ajuda para outras versões"],
        de: ["Erste Schritte", "Die kostenpflichtige iOS-Version erfordert keine Anmeldung oder weiteren Käufe. Verwende für den erneuten Download den Apple Account, mit dem du die App gekauft hast.", "Hilfe zu anderen Versionen"],
        en: ["Getting started", "The paid iOS edition needs no sign-in or additional purchase. To download it again, use the Apple Account that bought it.", "Help for other editions"],
        es: ["Primeros pasos", "La edición de pago para iOS no requiere iniciar sesión ni compras adicionales. Para volver a descargarla, usa la cuenta de Apple con la que la compraste.", "Otras ediciones"],
        fr: ["Premiers pas", "La version payante pour iOS ne demande ni connexion ni achat supplémentaire. Pour la télécharger à nouveau, utilisez le compte Apple utilisé pour l’achat.", "Autres éditions"],
        sl: ["Prvi koraki", "Plačljiva različica za iOS ne zahteva prijave ali dodatnih nakupov. Za ponovni prenos uporabi isti račun Apple kot pri nakupu.", "Druge različice"],
        zh: ["使用说明", "iOS 付费版无需登录或额外购买。重新下载时，请使用购买时的 Apple 账户。", "其他版本"],
        vi: ["Bắt đầu", "Bản trả phí trên iOS không yêu cầu đăng nhập hay mua thêm. Để tải lại, hãy dùng Tài khoản Apple đã mua ứng dụng.", "Các phiên bản khác"]
      };
      const languages = Object.keys(tips);
      const preferred = (navigator.languages || []).flatMap(tag => {
        const base = tag.split("-")[0];
        if (base !== "zh") return [tag, base];
        return [tag, "zh-" + new Intl.Locale(tag).maximize().script, base];
      }).find(l => languages.includes(l));
      const card = document.createElement("section");
      card.style.cssText = "background:#f0f4ff;color:#15284b;padding:20px;border-radius:20px;line-height:1.65;word-break:keep-all;overflow-wrap:anywhere";
      const heading = document.createElement("h2");
      const tip = document.createElement("p");
      const access = document.createElement("p");
      const select = document.createElement("select");
      select.setAttribute("aria-label", "Language");
      select.style.cssText = "font:inherit;padding:8px;border-radius:8px";
      for (const l of languages) select.add(new Option(new Intl.DisplayNames([l], {type:"language"}).of(l),l));
      select.hidden = languages.length === 1;
      const other = document.createElement("details");
      const summary = document.createElement("summary");
      summary.style.cssText = "cursor:pointer;padding:12px 0;font-weight:600";
      other.append(summary);
      const render = () => {
        const l = select.value;
        card.lang = summary.lang = l;
        card.dir = summary.dir = l === "ar" ? "rtl" : "ltr";
        [heading.textContent, access.textContent, summary.textContent] = labels[l];
        tip.textContent = tips[l];
      };
      select.value = preferred || (languages.includes("en") ? "en" : languages[0]);
      select.addEventListener("change", render);
      render();
      card.append(select, heading, tip, access);
      document.title = name + " · RushLabs Support";
      intro.textContent = name;
      const sections = [...document.querySelectorAll("main.document > section")];
      const payment = sections.find(el => el.querySelector("h2")?.textContent === "Paid downloads and redownloads");
      if (payment) payment.before(card);
      else intro.after(card);
      const older = sections.filter(el => /^(Older subscription editions|Reset study progress|Lock Quiz)/i.test(el.querySelector("h2")?.textContent || ""));
      if (older.length) {
        older[0].before(other);
        other.append(...older);
      }
    }
  }
  // End paid download support
  const storeEntry = document.querySelector("#app-store-entry");
  const storeLink = document.querySelector("#app-store-link");
  if (listing && storeEntry && storeLink) {
    storeLink.href = listing.url;
    if (listing.linkLabel) storeLink.textContent = listing.linkLabel;
    storeEntry.hidden = false;
  }

  const supportEmail = document.querySelector("#support-email");
  if (supportEmail) {
    supportEmail.href = `mailto:june1012june@gmail.com?subject=${encodeURIComponent(
      `Support request for ${app}`,
    )}`;
  }
})();
