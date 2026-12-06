# Python 함수 마스터

파이썬 초보자를 위한 한국어 함수 학습 웹앱입니다.

## 포함된 내용
- 함수의 정의와 호출
- 두 변수의 값 교환(swap)
- 기본 매개변수(default parameter)
- 기본 매개변수 객관식 퀴즈 5문항 및 자동 채점
- Google Sheets 제출 기록 연동용 Apps Script

## 1. 로컬에서 확인하기
`index.html` 파일을 브라우저에서 열면 기본 학습 페이지와 퀴즈를 확인할 수 있습니다.
Google Sheets 연동 전에도 퀴즈 채점은 작동합니다.

## 2. Google Sheets 연동하기
1. Google Drive에서 새 Google 스프레드시트를 만듭니다.
2. 스프레드시트에서 **확장 프로그램 > Apps Script**를 엽니다.
3. `google-apps-script.gs` 파일의 코드를 편집기에 붙여 넣고 저장합니다.
4. **배포 > 새 배포 > 웹 앱**을 선택합니다.
5. 실행 권한은 **나**, 액세스 권한은 **모든 사용자**로 설정하고 배포합니다.
6. Google이 요청하는 권한을 승인합니다.
7. 배포된 웹 앱 URL(`/exec`로 끝나는 주소)을 복사합니다.
8. `script.js` 상단의 `GOOGLE_SCRIPT_URL` 빈 문자열 안에 URL을 붙여 넣습니다.
9. 변경된 `script.js`를 GitHub에 다시 업로드합니다.

주의: 웹 앱을 모든 사용자에게 공개하면 링크를 가진 사람이 제출할 수 있습니다. 공개 링크를 수업용으로 배포하기 전에 담당 교사와 공개 범위를 확인하세요. 스프레드시트 자체는 웹에 공개하지 말고 소유자와 필요한 담당자만 접근하도록 설정하세요.

## 3. GitHub Pages 배포하기
1. GitHub에 로그인하고 새 Repository를 만듭니다. 예: `python-function-master`
2. 이 폴더 안의 `index.html`, `style.css`, `script.js`를 저장소 최상위에 업로드합니다.
3. `google-apps-script.gs`와 `README.md`도 함께 올려도 됩니다. 단, Google Apps Script 코드는 별도로 Apps Script 편집기에도 붙여 넣어야 합니다.
4. 저장소의 **Settings > Pages**로 이동합니다.
5. **Deploy from a branch**를 선택합니다.
6. Branch는 `main`, Folder는 `/ (root)`로 설정하고 Save를 누릅니다.
7. 잠시 후 표시되는 `https://사용자명.github.io/저장소명/` 주소가 웹페이지 주소입니다.

## 제출 전 확인
- [ ] GitHub 저장소 주소
- [ ] 배포된 웹페이지 주소
- [ ] Google Sheets 주소
- [ ] 실제 테스트 제출 행이 Google Sheets에 생성되는지 확인
- [ ] 교사에게 제출할 때 시트 공유 권한을 확인

## 콘텐츠 범위
현재 버전은 제공된 수업 화면에서 확인된 `함수1`, `swap`, `디폴트 매개변수`를 바탕으로 만든 초안입니다. 실제 강의자료를 받으면 용어, 예제, 퀴즈 정답과 난이도를 수업 내용에 맞게 검토·수정할 수 있습니다.
