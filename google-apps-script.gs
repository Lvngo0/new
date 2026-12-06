/**
 * Google Sheets 연결용 Apps Script
 * 1) Google Sheets에서 확장 프로그램 > Apps Script를 엽니다.
 * 2) 아래 코드를 붙여 넣고 저장합니다.
 * 3) 웹 앱으로 배포하고, 실행 권한은 나, 액세스 권한은 모든 사용자로 설정합니다.
 * 4) 생성된 /exec URL을 script.js의 GOOGLE_SCRIPT_URL에 입력합니다.
 */
const SHEET_NAME = "퀴즈 결과";

function doPost(e) {
  try {
    const payloadText = e.parameter.payload;
    if (!payloadText) throw new Error("payload가 없습니다.");

    const data = JSON.parse(payloadText);
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      sheet.appendRow([
        "제출 시간", "이름 또는 학번", "점수", "전체 문항",
        "1번 답", "2번 답", "3번 답", "4번 답", "5번 답",
        "1번 정답 여부", "2번 정답 여부", "3번 정답 여부", "4번 정답 여부", "5번 정답 여부"
      ]);
      sheet.setFrozenRows(1);
    }

    const answers = data.answers || [];
    const selected = Array.from({length: 5}, (_, i) => answers[i] ? answers[i].selected : "");
    const correct = Array.from({length: 5}, (_, i) => answers[i] ? (answers[i].isCorrect ? "정답" : "오답") : "");
    sheet.appendRow([
      new Date(),
      data.studentName || "",
      data.score || 0,
      data.total || 5,
      ...selected,
      ...correct
    ]);

    return ContentService.createTextOutput(JSON.stringify({ok: true}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ok: false, error: error.message}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
