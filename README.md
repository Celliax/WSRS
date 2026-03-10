# 창고 분류 로봇 시뮬레이션

A* 경로 탐색을 사용한 창고 정렬 로봇 인터랙티브 시뮬레이션 웹앱입니다.

## 기능

### 창고 그리드 (10×10)
- 각 셀에 **빈칸**, **장애물**, **아이템**, **로봇**, **정렬 존** 배치
- 그리드 클릭으로 객체 배치 및 삭제

### 사용자 상호작용
- **도구 선택**: 아이템 배치, 장애물 배치, 정렬 존 배치, 지우기
- **아이템/존 타입**: A, B, C (타입별 색상 구분)

### 시뮬레이션
- **시작**: 로봇이 가장 가까운 아이템을 A* 경로로 수거 후, 해당 타입의 정렬 존으로 배치
- **초기화**: 창고 상태 초기화
- **랜덤 아이템**: 빈 칸에 아이템 8개 랜덤 배치

### 로봇 동작
1. 가장 가까운 아이템 탐색
2. A*로 최단 경로 계산 (장애물 회피)
3. 단계별 이동 애니메이션
4. 아이템 수거 후 해당 타입 정렬 존으로 이동 및 배치
5. 모든 아이템 정렬 완료까지 반복

### 시각화
- 로봇 위치, 아이템(A/B/C), 정렬 존, 장애물 표시
- 이동 경로 미리보기
- 로봇이 아이템을 들고 있는 상태 표시

### 통계
- 정렬 완료 아이템 수
- 이동 거리

## 기술 스택

- React (함수형 컴포넌트, Hooks)
- JavaScript
- CSS
- A* 경로 탐색 알고리즘

## 실행 방법

```bash
npm install
npm start   # 또는 npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 으로 접속합니다.

---

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
