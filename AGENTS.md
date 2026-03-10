# AGENTS.md

이 저장소에서 작업할 때 다음 사실을 먼저 전제로 둘 것.

## 프로젝트 형태

- 이 저장소는 `Expo Router + React Native` 앱이다.
- `Next.js` 프로젝트로 가정하면 틀린다.

## 네이버 지도 관련 불변 조건

- `@mj-studio/react-native-naver-map` 는 네이티브 모듈이다.
- `Expo Go`만으로는 검증할 수 없다.
- 반드시 `dev build` 또는 네이티브 빌드 환경에서 확인해야 한다.

## 현재 알려진 값

- Android package: `com.anonymous.damoun`
- Naver Client ID: `71uquzet33`

## 현재 저장소에 이미 들어간 보정

- `app.json`에 `@mj-studio/react-native-naver-map` plugin 등록됨
- `app.json`에 `./plugins/withNaverMapMaven` plugin 등록됨
- `plugins/withNaverMapMaven.js` 가 네이버 Maven 저장소를 Android gradle에 주입함
- `app/(tabs)/map.tsx` 는 `NaverMapView` 단독 사용으로 수정됨

## 네이버 지도 문제를 볼 때 우선순위

1. Expo Go로 열고 있는지 먼저 확인
2. dev build 앱으로 열었는지 확인
3. Metro URL 연결 상태 확인
4. Android package가 네이버 콘솔에 등록됐는지 확인
5. 로그에서 `Authorization failed: [401] Unauthorized client` 여부 확인

## 재현/검증 명령

```bash
npx expo run:android
npx expo start --dev-client --host lan
npx tsc --noEmit
npx expo-doctor
```

## 증상별 해석

- 회색 바둑판 타일:
  - 지도 뷰 생성은 됐지만 네이버 타일 인증 실패 가능성이 높음
- `Unauthorized client`:
  - 코드 문제가 아니라 네이버 콘솔 인증 설정 문제
- Expo 첫 화면에서 `Enter URL`만 보임:
  - 앱이 dev client 연결 대기 상태임

## 패키지명 변경 시 주의

- `app.json`의 Android package를 바꾸면
- 네이버 클라우드 Maps 콘솔의 Android 앱 패키지명도 반드시 같이 바꿔야 한다.
