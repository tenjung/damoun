# damoun

Expo Router 기반 React Native 앱이다.

## 핵심 사실

- 이 프로젝트는 `Next.js`가 아니라 `Expo + React Native + Expo Router` 구조다.
- 네이버 지도는 `@mj-studio/react-native-naver-map` 네이티브 모듈을 사용한다.
- 따라서 `Expo Go`만으로는 동작하지 않는다.
- 지도 확인에는 `dev build` 또는 정식 네이티브 빌드가 필요하다.

## 네이버 지도 실행 조건

지도 타일이 정상적으로 보이려면 아래 조건이 모두 맞아야 한다.

- `app.json`에 네이버 지도 플러그인이 등록되어 있어야 한다.
- Android 빌드에 네이버 Maven 저장소가 포함되어 있어야 한다.
- 네이버 클라우드 Maps 콘솔에 현재 앱 패키지명이 등록되어 있어야 한다.
- 현재 Android 패키지명은 `com.anonymous.damoun` 이다.
- 현재 네이버 `Client ID`는 `71uquzet33` 이다.

## 이미 반영된 설정

- `app.json`
  - `@mj-studio/react-native-naver-map` plugin 등록
  - `./plugins/withNaverMapMaven` plugin 등록
- `plugins/withNaverMapMaven.js`
  - Android project build.gradle에 `https://repository.map.naver.com/archive/maven` 저장소를 주입
- `app/(tabs)/map.tsx`
  - 잘못된 `CameraProvider` 제거
  - `NaverMapView` 단독 사용으로 수정
- 의존성 정리 완료
  - `@expo/vector-icons`
  - `expo-font`
  - `react-native-worklets`
  - `expo-splash-screen`
  - `react-dom`

## 개발 중 실행 방법

### 1. Android dev build 생성 또는 갱신

```bash
npx expo run:android
```

### 2. Metro 실행

```bash
npx expo start --dev-client --host lan
```

### 3. 에뮬레이터/디바이스에서 앱 열기

- 설치된 개발 빌드 앱을 연다.
- 앱 이름이 일반 앱 이름 대신 Expo 형태로 보일 수 있다.
- 앱이 자동 연결되지 않으면 `Enter URL`에 Metro가 출력한 URL을 넣는다.

예시:

```text
exp+damoun://expo-development-client/?url=http://192.168.0.30:8082
```

## 자주 헷갈리는 점

### 1. Expo Go가 열림

이건 네 앱이 아니라 Expo 앱 화면이다.
네이버 지도 네이티브 모듈 확인용 화면이 아니다.

### 2. 회색 바둑판 타일만 보임

렌더링 실패가 아니라 인증 실패일 가능성이 높다.
실제로 확인된 로그:

```text
Authorization failed: [401] Unauthorized client
```

이 경우 확인할 것:

- 네이버 클라우드 Maps 콘솔에서 `Android 앱 패키지 이름`에 `com.anonymous.damoun` 등록 여부
- 등록 후 저장 완료 여부
- `Client ID`가 앱에 들어간 값과 일치하는지

### 3. 앱은 뜨는데 dev client 첫 화면만 보임

Metro URL로 다시 연결해야 한다.
`Enter URL`에 dev client URL을 넣는다.

## 검증 이력

아래는 현재 저장소에서 실제 확인된 항목이다.

- `npx tsc --noEmit` 통과
- `npx expo-doctor` 17/17 통과
- `./gradlew app:assembleDebug` 성공
- Android APK 설치 성공
- dev client 실행 성공
- 네이버 지도 SDK 로딩 성공
- 네이버 지도 타일 인증 실패 로그 확인 (`401 Unauthorized client`)

## 운영상 권고

- `com.anonymous.damoun` 은 임시 패키지명이다.
- 실제 서비스 전에는 고유 패키지명으로 변경하는 것이 맞다.
- 패키지명을 바꾸면 네이버 콘솔의 Android 앱 패키지 이름도 같이 바꿔야 한다.
