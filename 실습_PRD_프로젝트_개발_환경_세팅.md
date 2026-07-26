# 강의 실습 PRD: 프로젝트 개발 환경 세팅

## 1. 개요 (Overview)
* **모듈명:** 환경구축
* **교육 주제:** 프로젝트 개발 환경 세팅
* **핵심 학습 내용:** 파이썬 가상환경 구성, 필수 라이브러리 설치, 코드 에디터 설정하기
* **목적:** 수강생이 실제 AI/데이터 분석 프로젝트를 수행하기 위한 독립적이고 안정적인 파이썬 개발 환경을 스스로 구축할 수 있는 역량을 기른다.

## 2. 목표 (Goals)
* 수강생은 목적에 맞는 파이썬 가상환경을 생성하고 활성화할 수 있다.
* 수강생은 프로젝트에 필요한 패키지를 `requirements.txt`를 활용하거나 직접 설치 및 관리할 수 있다.
* 수강생은 VS Code 등 코드 에디터에서 가상환경을 연동하고, 린터/포매터를 설정하여 코딩 생산성을 높일 수 있다.

## 3. 사전 준비 (Prerequisites)
* PC(Windows/Mac)에 Python(3.9 이상 권장)이 설치되어 있어야 함
* VS Code(Visual Studio Code)가 설치되어 있어야 함
* 인터넷 연결 환경

## 4. 실습 요구사항 (Requirements)

### 4.1. 기능적 요구사항 (Functional Requirements)

**REQ-1: 파이썬 가상환경 구성 (Python Virtual Environment Setup)**
* **기능:** 프로젝트 폴더 내에 독립적인 파이썬 가상환경(`venv` 또는 `conda`) 생성
* **세부 항목:**
  * 프로젝트 전용 디렉토리 생성 (예: `ai_project_env`)
  * 터미널을 통한 가상환경 생성 명령어 실행 (예: `python -m venv venv`)
  * OS별(Windows/Mac) 가상환경 활성화 및 비활성화 테스트
* **성공 기준:** 터미널 프롬프트 앞에 `(venv)`가 표시되고, `python --version` 실행 시 정상 출력됨

**REQ-2: 필수 라이브러리 설치 (Essential Libraries Installation)**
* **기능:** 실습 및 프로젝트에 필요한 데이터/AI 관련 기본 패키지 설치
* **세부 항목:**
  * `pip` 버전 업데이트 (`python -m pip install --upgrade pip`)
  * 개별 라이브러리 설치: `numpy`, `pandas`, `scikit-learn`, `matplotlib`, `jupyter`
  * 패키지 목록 추출: `pip freeze > requirements.txt` 생성 및 확인
* **성공 기준:** `requirements.txt` 파일에 설치된 패키지 목록이 정상적으로 저장되고, 파이썬 셸에서 `import pandas` 시 에러가 발생하지 않음

**REQ-3: 코드 에디터 설정 (Code Editor Configuration)**
* **기능:** VS Code와 생성한 가상환경 연동 및 편의 기능 설정
* **세부 항목:**
  * VS Code에서 파이썬 확장 프로그램(Python extension by Microsoft) 설치
  * 인터프리터 선택 (Select Interpreter) 기능으로 `venv` 환경 지정
  * 코드 린터(Linter, 예: `flake8` 또는 `pylint`) 및 포매터(Formatter, 예: `black`) 설정
* **성공 기준:** `.py` 파일 생성 후 코드 작성 시 자동 완성 및 구문 강조가 적용되고, 저장 시 자동 포매팅이 동작함

### 4.2. 비기능적 요구사항 (Non-Functional Requirements)
* **재현성 (Reproducibility):** 다른 PC에서도 `requirements.txt`를 통해 동일한 환경을 5분 이내에 구성할 수 있어야 함
* **접근성 (Accessibility):** 터미널 명령어에 익숙하지 않은 초보자도 따라 할 수 있도록 시각적 자료(스크린샷 등)가 강의 교안에 포함되어야 함

## 5. 사용자 시나리오 (User Scenario / Lab Flow)
1. **환경 격리 이해하기:** 강사가 가상환경의 필요성(패키지 충돌 방지 등)을 설명하고, 수강생은 실습 폴더를 생성한다.
2. **가상환경 만들기:** 수강생은 터미널을 열고 `python -m venv` 명령어로 가상환경을 구축한 뒤 활성화한다.
3. **도구 설치하기:** 수강생은 pip를 이용해 데이터 분석 필수 패키지들을 설치하고, 추후 재사용을 위해 목록을 문서화(`requirements.txt`)한다.
4. **에디터 맞춤 설정:** 수강생은 VS Code를 열어 해당 프로젝트 폴더를 로드하고, Python 인터프리터를 방금 만든 가상환경으로 설정한다. 마지막으로 코딩 컨벤션을 돕는 도구들을 연동한다.
5. **검증 스크립트 실행:** 간단한 테스트 코드(`test_env.py`)를 작성하고 실행하여 모든 환경이 정상적으로 연동되었는지 확인한다.

## 6. 기대 효과 및 평가 기준 (Expected Outcomes & Evaluation)
* **산출물:** 설정이 완료된 실습 폴더, `requirements.txt`, VS Code의 `.vscode/settings.json`
* **평가 방법:**
  * 강사가 제공하는 환경 검증 스크립트 실행 후 "Success" 메시지 출력 여부 확인
  * 수강생이 직접 VS Code에서 라이브러리를 import하여 동작 화면 캡처 후 제출
