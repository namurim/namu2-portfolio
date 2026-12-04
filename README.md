# yerim_cv

한예림의 포트폴리오 웹사이트입니다. HTML·CSS·JavaScript로 구성되어 별도 빌드 없이 사용할 수 있습니다.

## 구성

- HTML: Home, About Me, Research Interest, Publication, Project, Paper Notes
- assets/css/: 스타일
- assets/js/: 팝업, 영상 재생 등 화면 기능
- assets/images/: 사진 및 프로젝트 이미지
- assets/documents/: CV 등 문서
- scripts/preview.py: 로컬 미리보기 서버

## 실행과 수정

start-preview.cmd를 실행하면 로컬 미리보기를 엽니다. Python이 필요합니다.
본문은 각 HTML에서, 디자인은 assets/css/에서 직접 수정합니다.
새 개인 프로젝트 카드는 `assets/js/personal-projects.js`의 목록 맨 끝에 추가하고,
상세 팝업은 `project.html`에 같은 ID로 추가합니다.
홈은 목록의 마지막 두 프로젝트를 최신순으로 표시합니다.
홈 카드에서 Projects 페이지의 해당 상세 팝업을 열 수 있으며, HTML 파일을 직접 열어도 목록이 표시됩니다.
예전 페이지 생성·수정용 일회성 스크립트는 삭제했습니다.
