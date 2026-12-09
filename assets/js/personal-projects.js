(() => {
  const projectList = document.querySelector(".personal-project-section .undergrad-grid");
  const homeList = document.querySelector(".home-project-grid");
  if (!projectList && !homeList) return;

  const template = document.createElement("template");
  template.innerHTML = `
<button class="undergrad-card project-image-preview" type="button"
          data-dialog="project-my-homepage" aria-haspopup="dialog"><span class="project-cover-image"
            aria-hidden="true"><img src="assets/images/project/myhomepage/Django구조.png" alt=""
              loading="lazy"></span><span class="project-card-year">개인 프로젝트</span><strong>MyHomePage — Django 기반 개인
            홈페이지</strong><span class="project-card-summary">Django의 앱 구조와 실시간 통신, 웹 배포를 학습한 개인 웹사이트</span><span
            class="project-card-arrow" aria-hidden="true">↗</span></button><button
          class="undergrad-card project-image-preview" type="button" data-dialog="project-mqtt-desktop"
          aria-haspopup="dialog"><span class="project-cover-image" aria-hidden="true"><img
              src="assets/images/project/mqtt_program/mqtt_program1.png" alt="" loading="lazy"></span><span
            class="project-card-year">개인 프로젝트</span><strong>MQTT 기반 원격 컴퓨터 종료 프로그램</strong><span
            class="project-card-summary">원격 화면 접속 없이 집·회사 데스크톱의 상태를 확인하고 전원을 제어하는 프로그램</span><span
            class="project-card-arrow" aria-hidden="true">↗</span></button><button
          class="undergrad-card project-image-preview" type="button" data-dialog="project-mqtt-application"
          aria-haspopup="dialog"><span class="project-cover-image" aria-hidden="true"><img
              src="assets/images/project/mqtt_application/Application%20%EB%A9%94%EC%9D%B8%20%ED%99%94%EB%A9%B4.jpg"
              alt="" loading="lazy" style="object-position:center 28%"></span><span class="project-card-year">개인
            프로젝트</span><strong>MQTT 기반 원격 컴퓨터 종료 앱</strong><span class="project-card-summary">휴대폰에서 집·회사 컴퓨터의 상태를 확인하고
            전원을 제어하는 모바일 앱</span><span class="project-card-arrow" aria-hidden="true">↗</span></button><button
          class="undergrad-card project-image-preview" type="button" data-dialog="project-firealarm"
          aria-haspopup="dialog"><span class="project-cover-image" aria-hidden="true"><img
              src="assets/images/project/firealarm/ip%20%EC%B9%B4%EB%A9%94%EB%9D%BC%EB%A5%BC%20%ED%86%B5%ED%95%B4%20%ED%98%84%EC%9E%AC%20%ED%99%94%EC%9E%AC%EA%B0%90%EC%A7%80%EA%B8%B0%20%EC%83%81%ED%83%9C%20%EC%B2%B4%ED%81%AC.png"
              alt="" loading="lazy"></span><span class="project-card-year">개인 프로젝트</span><strong>실시간 화재감지기 상태 확인
            프로그램</strong><span class="project-card-summary">카메라 영상에서 화재감지기의 빨간 경고등을 감지하고 이미지와 함께 이메일로 알리는
            프로그램</span><span class="project-card-arrow" aria-hidden="true">↗</span></button><button
          class="undergrad-card project-image-preview" type="button" data-dialog="project-server-routing"
          aria-haspopup="dialog"><span class="project-cover-image routing-cover" aria-hidden="true"><span>DNS → HTTPS →
              Nginx</span><span>DOMAIN TO CONTAINER</span><span>화면과 API가 연결되는 과정</span></span><span
            class="project-card-year">구조 학습</span><strong>도메인부터 컨테이너까지 — 서버 연결 구조</strong><span
            class="project-card-summary">DNS, HTTPS, 두 Nginx와 Docker 포트 연결을 예시로 따라가는 배포 구조 안내</span><span
            class="project-card-arrow" aria-hidden="true">↗</span></button><button
          class="undergrad-card project-image-preview" type="button" data-dialog="project-naver-cafe-clone"
          aria-haspopup="dialog"><span class="project-cover-image" aria-hidden="true"><img
              src="assets/images/project/navercafeclone/%EB%A9%94%EC%9D%B8%ED%99%94%EB%A9%B4.png" alt="" loading="lazy"
              style="object-position:center 25%"></span><span class="project-card-year">개인 프로젝트</span><strong>네이버 카페 클론
            코딩</strong><span class="project-card-summary">네이버 카페의 주요 기능을 직접 구현하며 DB 설계부터 웹 개발까지 실습한 프로젝트</span><span
            class="project-card-arrow" aria-hidden="true">↗</span></button><button
          class="undergrad-card project-image-preview" type="button" data-dialog="project-docker-practice"
          aria-haspopup="dialog"><span class="project-cover-image" aria-hidden="true"><img
              src="assets/images/project/docker-practice/cover.svg" alt="" loading="lazy"></span><span
            class="project-card-year">구조 학습</span><strong>Docker Practice — Docker로 웹·DB·모델 배포하기</strong><span
            class="project-card-summary">웹·API·DB와 모델 서버를 연결하고 pgvector·파일 볼륨·모델 경로 마운트와 서비스 이름 기반 통신·healthcheck를 구성한
            Docker 실습</span><span class="project-card-arrow" aria-hidden="true">↗</span></button><button
          class="undergrad-card project-image-preview classification-labs-card" type="button"
          data-dialog="project-transformer-classification-labs" aria-haspopup="dialog"><span class="project-cover-image"
            aria-hidden="true"><img
              src="assets/images/project/simple-classification/%ED%85%8D%EC%8A%A4%ED%8A%B8%20%EB%8D%B0%EC%9D%B4%ED%84%B0%20%EC%85%8B%20%ED%98%95%ED%83%9C.PNG"
              alt="" loading="lazy"></span><span class="project-card-year">교육용 실습 프로젝트</span><strong>Transformer 기반
            텍스트·이미지·소리 분류 실습</strong><span class="project-card-summary">BERT와 ViT를 활용해 서로 다른 입력의 전처리와 분류 모델 학습 흐름을 익히는 세
            가지 실습</span><span class="project-card-arrow" aria-hidden="true">↗</span></button><button
          class="undergrad-card project-image-preview" type="button" data-dialog="project-text-to-sql"
          aria-haspopup="dialog"><span class="project-cover-image" aria-hidden="true"><img
              src="assets/images/project/texttosql/%ED%95%99%EC%8A%B5%20%EA%B7%B8%EB%9E%98%ED%94%84.PNG" alt=""
              loading="lazy"></span><span class="project-card-year">교육용 실습 프로젝트</span><strong>BERT·GPT-2 기반 Text-to-SQL
            실습</strong><span class="project-card-summary">영어 질문을 SQL로 변환하며 인코더–디코더 학습과 토큰 단위 생성을 익히는 실습</span><span
            class="project-card-arrow" aria-hidden="true">↗</span></button><button
          class="undergrad-card project-image-preview" type="button" data-dialog="project-pdf-rag"
          aria-haspopup="dialog"><span class="project-cover-image" aria-hidden="true"><img
              src="assets/images/project/rag_system/rag_system.png" alt="" loading="lazy"></span><span
            class="project-card-year">교육용 실습 프로젝트</span><strong>PDF 기반 AI 지식 질의응답 RAG 시스템</strong><span
            class="project-card-summary">학생들이 PDF 전처리부터 검색·답변 생성까지 RAG 흐름을 실습할 수 있도록 구현한 예제</span><span
            class="project-card-arrow" aria-hidden="true">↗</span></button><button
          class="undergrad-card project-image-preview" type="button" data-dialog="project-image-classification"
          aria-haspopup="dialog"><span class="project-cover-image" aria-hidden="true"><img
              src="assets/images/project/classification_project/%EC%8B%A4%EC%8A%B51.png" alt=""
              loading="lazy"></span><span class="project-card-year">교육용 실습 프로젝트</span><strong>과일 이미지 분류·유사 이미지 검색·스타일 변환
            실습</strong><span class="project-card-summary">분류 모델 학습·임베딩 검색과 Magenta 스타일 전이를 연결하는 교육용 실습</span><span
            class="project-card-arrow" aria-hidden="true">↗</span></button><button
          class="undergrad-card project-image-preview" type="button" data-dialog="project-kubernetes-lab"
          aria-haspopup="dialog"><span class="project-cover-image" aria-hidden="true"><img
              src="assets/images/project/kubernetes-lab/single-node-replicas-3-dashboard.png" alt="" loading="lazy"></span><span
            class="project-card-year">구조 학습</span><strong>쿠버네티스 구조 학습 — Nginx 배포·확장·버전 교체</strong><span
            class="project-card-summary">Deployment로 파드를 늘리고 Service로 연결한 뒤 페이지 버전을 바꿔 본 로컬 실습</span><span
            class="project-card-arrow" aria-hidden="true">↗</span></button><button
          class="undergrad-card project-image-preview" type="button" data-dialog="project-reply-studio"
          aria-haspopup="dialog"><span class="project-cover-image" aria-hidden="true"><img
              src="assets/images/project/reply-studio/%EB%A6%AC%ED%94%8C%EB%9D%BC%EC%9D%B4%20%EB%A9%94%EC%9D%B8%ED%99%94%EB%A9%B4.png"
              alt="" loading="lazy" style="object-position:center 23%"></span><span class="project-card-year">개인
            프로젝트</span><strong>Reply Studio — 상황과 의도를 반영한 AI 답장 작성 서비스</strong><span class="project-card-summary">받은
            메시지와 원하는 의도·말투를 바탕으로 답장 후보를 생성하고 관리하는 AI 웹 서비스</span><span class="project-card-arrow"
            aria-hidden="true">↗</span></button><button class="undergrad-card project-image-preview" type="button"
          data-dialog="project-visual-object-explorer" aria-haspopup="dialog"><span class="project-cover-image"
            aria-hidden="true"><img
              src="assets/images/project/visual-object-explorer/%EB%A9%94%EC%9D%B8%ED%99%94%EB%A9%B4.png" alt=""
              loading="lazy" style="object-position:center 30%"></span><span class="project-card-year">개인
            프로젝트</span><strong>Visual Object Explorer — 이미지 객체 탐지 및 영역 탐색 도구</strong><span
            class="project-card-summary">YOLO와 Grounding DINO로 객체를 탐지하고, 선택 영역과 좌표를 추출하는 웹 도구</span><span
            class="project-card-arrow" aria-hidden="true">↗</span></button><button
          class="undergrad-card project-image-preview voice-project-card" type="button"
          data-dialog="project-voice-notepad" aria-haspopup="dialog"><span class="project-cover-image"
            aria-hidden="true"><img src="assets/images/project/voice-notepad/%EC%B2%AB%ED%99%94%EB%A9%B4.PNG" alt=""
              loading="lazy" style="object-position:center 12%"></span><span class="project-card-year">개인
            프로젝트</span><strong>말로 푸는 교실 — Whisper·멀티 에이전트 기반 음성 판서 도구</strong><span class="project-card-summary">음성 설명을 문장
            정리·물리 검토·학생 수준의 설명으로 연결해, 선생님 단독 풀이와 전문가 협업을 비교하는 수업 도구</span><span class="project-card-arrow"
            aria-hidden="true">↗</span></button><button class="undergrad-card project-image-preview" type="button"
          data-dialog="project-avatar-tracker" aria-haspopup="dialog"><span class="project-cover-image"
            aria-hidden="true"><img src="assets/images/project/avatar-tracker/%EC%B2%AB%ED%99%94%EB%A9%B4.PNG" alt=""
              loading="lazy" style="object-position:center 20%"></span><span class="project-card-year">개인
            프로젝트</span><strong>Avatar Tracker — 얼굴 추적 테스트</strong><span class="project-card-summary">MediaPipe로 얼굴 특징점과
            표정을 읽고, Three.js로 만든 3D 얼굴에 눈·입·고개 움직임을 반영하는 웹 실습</span><span class="project-card-arrow"
            aria-hidden="true">↗</span></button><button class="undergrad-card project-image-preview" type="button"
          data-dialog="project-dayplan" aria-haspopup="dialog"><span class="project-cover-image" aria-hidden="true"><img
              src="assets/images/project/day_plan/%EC%B5%9C%EC%B4%88%20%ED%99%94%EB%A9%B4.PNG" alt="" loading="lazy"
              style="object-position:center top"></span><span class="project-card-year">개인 프로젝트</span><strong>DayPlan —
            Agent·MCP 기반 가족 여행 플래너</strong><span class="project-card-summary">기획·검토 에이전트가 공공 API를 조회하고 수정하며 두 가지 가족 여행
            일정을 제안하는 웹 서비스</span><span class="project-card-arrow" aria-hidden="true">↗</span></button>
        <button class="undergrad-card project-image-preview" type="button" data-dialog="project-human-tracking"
          aria-haspopup="dialog">
          <span class="project-cover-image" aria-hidden="true">
            <img src="assets/images/project/human-tracking/tracking-cover.png" alt="" loading="lazy">
          </span>
          <span class="project-card-year">개인 프로젝트</span>
          <strong>Human Tracking — 영상 속 사람 추적</strong>
          <span class="project-card-summary">웹캠과 MP4에서 몸의 관절을 찾고, 선택한 사람의 움직임을 따라가는 데스크톱 데모</span>
          <span class="project-card-arrow" aria-hidden="true">↗</span>
        </button>
        <button class="undergrad-card project-image-preview" type="button" data-dialog="project-unity-walker"
          aria-haspopup="dialog">
          <span class="project-cover-image" aria-hidden="true">
            <img src="assets/images/project/unity-walker/cumulative-reward.png" alt="" loading="lazy">
          </span>
          <span class="project-card-year">개인 프로젝트</span>
          <strong>Unity ML-Agents — 사람형 보행 강화학습 실험</strong>
          <span class="project-card-summary">공식 Walker 예제를 PPO로 훈련하고, 보상과 에피소드 길이의 변화를 TensorBoard로 확인한 실습</span>
          <span class="project-card-arrow" aria-hidden="true">↗</span>
        </button>
        <button class="undergrad-card project-image-preview" type="button" data-dialog="project-robot-arm-twin"
          aria-haspopup="dialog">
          <span class="project-cover-image" aria-hidden="true">
            <img src="assets/images/project/robot-arm-twin/shoulder-trace.png" alt="" loading="lazy">
          </span>
          <span class="project-card-year">개인 프로젝트</span>
          <strong>SO-100 — 실측 로그 기반 로봇팔 디지털 트윈 프로토타입</strong>
          <span class="project-card-summary">실제 로봇팔 동작을 Unity에서 재현하고, 같은 자세에서 속도와 관절 각도를 바꿔 비교하는 시뮬레이션</span>
          <span class="project-card-arrow" aria-hidden="true">↗</span>
        </button>
`;

  if (projectList) {
    projectList.append(template.content);
    return;
  }

  const cards = [...template.content.querySelectorAll("button[data-dialog]")];
  for (const card of cards.slice(-2).reverse()) {
    const link = document.createElement("a");
    link.className = card.className;
    link.href = `project.html#${card.dataset.dialog}`;
    link.append(...card.childNodes);
    homeList.append(link);
  }
})();
