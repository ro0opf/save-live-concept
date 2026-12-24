# SAVE 라이브 콘셉트 (비공식)

미국 주식 뉴스 앱 SAVE에 "라이브 방송을 앱 안으로" 기능을 제안하려고 만든 데모입니다. SAVE나 Fivelines와 관계없는 개인 작업이며, 화면의 회사·뉴스·수치는 모두 지어낸 것입니다.

**데모: https://ro0opf.github.io/save-live-concept/**

React Native(Expo)로 만들었고, 지금은 웹 버전을 기준으로 확인했습니다.

## 볼 수 있는 것

1. **방송 시작 알림**: 맨 위 `방송 시작하기`를 누르면 푸시 모양의 알림이 뜨고, 알림이 사라지면 모든 화면 상단에 "방송 중" 줄이 남습니다.
2. **앱 안에서 시청**: 플레이어 아래에서 속보와 오늘 캘린더를 함께 봅니다. 방송 중에는 9초마다 새 속보가 올라옵니다.
3. **소리만 듣기**: 다른 메뉴로 옮겨도 하단 미니 플레이어에서 소리가 이어집니다.

## 구현 메모

- 재생기는 화면이 아니라 앱 최상단(`src/live.tsx`)에 둡니다. 그래서 화면이 바뀌어도 소리가 끊기지 않습니다.
- 소리만 듣기는 YouTube 소리를 쓰지 않습니다. YouTube 정책이 영상과 소리를 분리하거나 보이지 않는 플레이어로 재생하는 것을 금지하기 때문에, 실제 서비스에서는 별도 오디오 스트림이 필요합니다. 데모 음원은 직접 합성했습니다.
- 푸시 알림은 화면으로 흉내 낸 것이고 실제로 보내지 않습니다.
- iOS·Android의 YouTube 플레이어와 화면이 꺼진 뒤의 재생은 아직 구현하지 않았습니다.

## 실행

Node 22.13 이상 또는 24.3 이상이 필요합니다.

```bash
npm install
npm run web
```

방송 영상을 넣으려면 실행하거나 빌드할 때 영상 ID를 지정합니다.

```bash
EXPO_PUBLIC_YOUTUBE_VIDEO_ID=영상ID npm run build:web
```

빌드 결과는 `dist/`에 생기며, `/save-live-concept/` 경로에 올리는 것을 기준으로 합니다(`app.json`의 `baseUrl`).

## 배포

`main`에 올리면 GitHub Actions가 타입 검사와 웹 빌드를 거쳐 GitHub Pages에 배포합니다. 저장소 Settings → Pages의 Source를 **GitHub Actions**로 한 번 설정해야 합니다.

배포판의 방송 영상은 저장소 Actions 변수 `YOUTUBE_VIDEO_ID`로 바꿉니다.
