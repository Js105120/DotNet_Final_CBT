const DATA={
 "lessons": [
  {
   "id": "71",
   "title": "배열 선언과 첫 인덱스",
   "chapterId": "07",
   "slides": "4-19",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "pre": "변수와 대입",
   "intro": "한 이름 아래 같은 형의 칸을 이어 놓는다. 선언은 배열을 가리킬 변수를 만들고 new는 실제 칸을 확보한다.",
   "rule": "크기 n의 유효 첨자는 0부터 n-1까지다.",
   "mistake": "배열 변수만 선언하면 읽을 칸이 없다.",
   "compare": "생성된 int 요소는 0으로 시작하지만 지역 변수는 먼저 대입해야 한다.",
   "code": "int[] a = new int[3];\na[1] = 7;\nConsole.Write(a[0] + a[1]);",
   "result": "7",
   "steps": [
    "세 칸이 0으로 시작",
    "가운데만 7",
    "0과 7을 더한다"
   ],
   "goal": "배열 선언과 첫 인덱스 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "72",
   "title": "반복 초기화와 역순 복사",
   "chapterId": "07",
   "slides": "12-25",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "pre": "for와 누적합",
   "intro": "i가 어느 배열을 읽고 어느 칸에 쓰는지 두 줄로 표시해 보자. 역순 복사에서는 한쪽만 거꾸로 움직인다.",
   "rule": "두 첨자의 합을 Length-1로 유지하면 좌우가 뒤집힌다.",
   "mistake": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "compare": "Length는 요소 수이고 sizeof(int)는 정수 하나의 바이트 수다.",
   "code": "int[] a =\n{\n    4,\n    6,\n    8\n};\nint[] b = new int[3];\nfor (int i = 0; i < 3; i++)\n    b[i] = a[2 - i];\nConsole.Write(b[0]);",
   "result": "8",
   "steps": [
    "i=0에서 a[2] 복사",
    "나머지 6과 4 복사",
    "b의 첫 칸 확인"
   ],
   "goal": "반복 초기화와 역순 복사 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "73",
   "title": "Resize와 foreach 누적",
   "chapterId": "07",
   "slides": "26-34",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "pre": "배열 길이와 반복",
   "intro": "크기가 달라지면 새 배열이 만들어지고 앞부분이 복사된다. 새 입력은 늘어난 뒤의 마지막 칸에 쓴다.",
   "rule": "Array.Resize(ref a, n)으로 교체하고 foreach로 값을 순서대로 읽는다.",
   "mistake": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "compare": "for는 첨자에 다시 쓸 수 있고 일반 foreach 반복 변수는 읽기 전용이다.",
   "code": "int[] a =\n{\n    3,\n    4\n};\nArray.Resize(ref a, 3);\nint s = 0;\nforeach (int v in a)\n    s += v;\nConsole.Write(s);",
   "result": "7",
   "steps": [
    "3과 4를 복사",
    "끝에 0 생성",
    "누적합 3, 7, 7"
   ],
   "goal": "Resize와 foreach 누적 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "74",
   "title": "행과 열, 동적 크기와 좌표",
   "chapterId": "07",
   "slides": "36-54",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "pre": "중첩 for",
   "intro": "한 행을 끝까지 읽은 후 다음 행으로 넘어간다. 거북이 표라면 한 행이 한 마리이고 각 열은 X, Y, 크기, 색 성분이다.",
   "rule": "int[,]는 첨자 둘, int[,,]는 셋을 요구한다. 크기는 실행 중 정해도 된다.",
   "mistake": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "compare": "전체 Length는 모든 차원 크기의 곱이다. 한 행의 길이와 구별한다.",
   "code": "int[, ] a =\n{\n    {\n        1,\n        2,\n        3\n    },\n    {\n        4,\n        5,\n        6\n    }\n};\nfor (int r = 0; r < 2; r++)\n    Console.Write(a[r, 1]);",
   "result": "25",
   "steps": [
    "두 행과 세 열",
    "열을 1로 고정",
    "0행의 2 다음 1행의 5"
   ],
   "goal": "행과 열, 동적 크기와 좌표 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "75",
   "title": "스택의 push와 pop",
   "chapterId": "07",
   "slides": "56-62",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "pre": "배열 첨자와 증감",
   "intro": "막힌 주차장에서는 입구 쪽 차부터 나간다. top을 다음 빈칸으로 두면 주차된 대수와 일치한다.",
   "rule": "push는 저장 후 증가, pop은 감소 후 읽기다.",
   "mistake": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "compare": "논리적으로 뺀 뒤에도 배열 값은 직접 지우기 전까지 남는다.",
   "code": "char[] a = new char[2];\nint t = 0;\na[t++] = 'A';\na[t++] = 'B';\nConsole.Write(a[--t]);",
   "result": "B",
   "steps": [
    "0번에 A",
    "1번에 B, t=2",
    "t=1에서 B 읽기"
   ],
   "goal": "스택의 push와 pop 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "81",
   "title": "문자열 순회와 양 끝 검사",
   "chapterId": "08",
   "slides": "7-14",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "pre": "char와 문자열 리터럴",
   "intro": "문자열도 0부터 한 글자씩 읽을 수 있다. 글자를 바꿔 보일 때는 원하는 문자를 출력하거나 새 문자열을 만든다.",
   "rule": "Length로 경계를 정하고 StartsWith와 EndsWith로 접두사와 접미사를 검사한다.",
   "mistake": "문자열의 첨자에는 값을 쓸 수 없다.",
   "compare": "작은따옴표는 문자, 큰따옴표는 문자열을 만든다.",
   "code": "string s = \"C#\";\nfor (int i = s.Length - 1; i >= 0; i--)\n    Console.Write(s[i]);",
   "result": "#C",
   "steps": [
    "길이 2",
    "1번 #",
    "0번 C"
   ],
   "goal": "문자열 순회와 양 끝 검사 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "82",
   "title": "위치 검색과 치환, 분리",
   "chapterId": "08",
   "slides": "15-20",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "pre": "0 기준 첨자",
   "intro": "검색 결과는 시작 위치다. 잘라 낼 때는 시작점부터 몇 글자가 필요한지 따로 센다. Split은 구분자 사이를 배열 요소로 만든다.",
   "rule": "IndexOf는 첫 위치, LastIndexOf는 마지막 위치를 준다. 없으면 -1이다.",
   "mistake": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "compare": "Replace는 일치 부분을 바꾼 새 문자열을 반환하고 원래 변수는 유지한다.",
   "code": "string s = \"A:B:C\";\nstring[] a = s.Split(':');\nConsole.Write(a[1]);",
   "result": "B",
   "steps": [
    "콜론 두 개 발견",
    "A,B,C 세 조각",
    "두 번째 선택"
   ],
   "goal": "위치 검색과 치환, 분리 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "83",
   "title": "대소문자, 공백과 문자 분류",
   "chapterId": "08",
   "slides": "21-31",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "pre": "조건문과 논리 연산",
   "intro": "형식을 맞춘 뒤 검사하면 입력 양끝의 불필요한 공백에 덜 민감하다. 한 번이라도 숫자가 아닌 문자를 보면 실패 상태를 유지한다.",
   "rule": "Trim은 양끝, Contains는 포함 여부, CompareTo는 비교 결과의 부호를 다룬다.",
   "mistake": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "compare": "Char.IsDigit는 문자 한 개를 검사한다. 영어 대소문자 개수는 각 범위를 따로 센다.",
   "code": "string s = \" a1 B \".Trim();\nint n = 0;\nforeach (char c in s)\n    if (char.IsDigit(c))\n        n++;\nConsole.Write(n);",
   "result": "1",
   "steps": [
    "양끝 제거",
    "a,1,공백,B 검사",
    "1에서만 증가"
   ],
   "goal": "대소문자, 공백과 문자 분류 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "84",
   "title": "메서드 호출과 계산 순서",
   "chapterId": "08",
   "slides": "33-55",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "pre": "식과 switch",
   "intro": "자판기에 주문을 전달하듯 호출자는 인수를 보내고 메서드는 매개 변수에 받은 값으로 작업한다. 끝나면 호출 지점으로 돌아간다.",
   "rule": "인수를 왼쪽부터 계산하고 선언의 순서에 대응시킨다.",
   "mistake": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "compare": "PascalCase는 이름 짓기 관례다. 실제 호출은 선언과 대소문자까지 맞아야 한다.",
   "code": "class Program\n{\n    static int Plus(int a, int b)\n    {\n        return a + b;\n    }\n\n    static void Main()\n    {\n        int x = Plus(4, 5);\n        Console.Write(x * 2);\n    }\n}",
   "result": "18",
   "steps": [
    "4와 5 전달",
    "9 반환",
    "호출자가 두 배 출력"
   ],
   "goal": "메서드 호출과 계산 순서 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "85",
   "title": "지역 변수와 클래스 필드",
   "chapterId": "08",
   "slides": "56-60",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "pre": "메서드 블록",
   "intro": "같은 이름이 보여도 선언 위치를 먼저 찾는다. 교재의 전역 변수는 이 예제에서는 클래스 안에 선언한 정적 필드다.",
   "rule": "가까운 지역 이름이 필드를 가리면 클래스명으로 정적 필드를 지정한다.",
   "mistake": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "compare": "지역 값은 호출마다 새로 생기고 정적 필드는 여러 호출에 걸쳐 남는다.",
   "code": "class Program\n{\n    static int n = 4;\n    static void F()\n    {\n        int n = 7;\n        Console.Write(n);\n    }\n\n    static void Main()\n    {\n        F();\n        Console.Write(n);\n    }\n}",
   "result": "74",
   "steps": [
    "필드 4",
    "F의 지역 7 출력",
    "Main은 필드 4"
   ],
   "goal": "지역 변수와 클래스 필드 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "86",
   "title": "void와 값 반환, 배열 반환",
   "chapterId": "08",
   "slides": "61-71",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "pre": "반환 형식과 배열",
   "intro": "출력은 화면에 글자를 남기고 반환은 호출한 식으로 값을 보낸다. 여러 결과도 한 배열로 묶으면 한 번에 돌려줄 수 있다.",
   "rule": "값을 반환하는 경로는 선언 형식으로 변환 가능한 값을 돌려줘야 한다.",
   "mistake": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "compare": "void도 return으로 일찍 종료할 수 있으나 값은 붙일 수 없다.",
   "code": "class Program\n{\n    static int[] Pair()\n    {\n        return new int[]\n        {\n            3,\n            7\n        };\n    }\n\n    static void Main()\n    {\n        int[] p = Pair();\n        Console.Write(p[1]);\n    }\n}",
   "result": "7",
   "steps": [
    "배열 생성",
    "참조 반환",
    "두 번째 값 출력"
   ],
   "goal": "void와 값 반환, 배열 반환 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "87",
   "title": "값 전달, ref와 로또 중복 검사",
   "chapterId": "08",
   "slides": "72-89",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "pre": "변수와 배열 참조",
   "intro": "값으로 전달하면 변수 내용이 복사된다. 배열에서는 복사된 참조로 같은 요소를 볼 수 있다. 로또 후보가 기존 번호와 같다면 저장을 건너뛴다.",
   "rule": "호출자의 변수 자체를 바꿀 때는 선언과 호출 양쪽에 ref를 쓴다.",
   "mistake": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "compare": "값 전달은 별도 변수, ref 전달은 같은 변수의 다른 이름이다.",
   "code": "class Program\n{\n    static void F(int a, ref int b)\n    {\n        a++;\n        b++;\n    }\n\n    static void Main()\n    {\n        int x = 2, y = 5;\n        F(x, ref y);\n        Console.Write($\"{x} {y}\");\n    }\n}",
   "result": "2 6",
   "steps": [
    "a에 2 복사",
    "b는 y와 공유",
    "x 유지, y만 증가"
   ],
   "goal": "값 전달, ref와 로또 중복 검사 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "91",
   "title": "폼 속성과 Load, Click",
   "chapterId": "09",
   "slides": "7-26",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "pre": "객체와 대입",
   "intro": "강의에서는 Windows Forms 앱(.NET Framework)을 만들고 도구 상자에서 버튼을 배치한다. 속성 창에서 시작 모양을 정하고 연결된 처리기에서 다시 바꿀 수 있다.",
   "rule": "폼의 Load는 첫 표시 준비 때, 버튼 Click은 클릭할 때 처리한다. 디자이너에서 더블클릭하면 기본 처리기를 만든다.",
   "mistake": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "compare": "Name은 코드에서 식별할 이름, Text는 화면 문구다.",
   "code": "Button b = new Button();\nb.Name = \"go\";\nb.Text = \"시작\";\nb.Text += \"!\";\nConsole.Write(b.Text);",
   "result": "시작!",
   "steps": [
    "버튼 생성",
    "이름 go 지정",
    "표시 글자에 ! 추가"
   ],
   "goal": "폼 속성과 Load, Click 예제에서 이벤트와 속성의 변화를 설명할 수 있다."
  },
  {
   "id": "92",
   "title": "로그인과 다중 선택",
   "chapterId": "09",
   "slides": "28-35",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "pre": "논리 연산과 분기",
   "intro": "Label로 안내하고 TextBox 두 곳의 값을 읽는다. 먼저 빈 값을 걸러낸 다음 두 조건이 동시에 맞을 때만 성공으로 보낸다.",
   "rule": "CheckBox는 각각 Checked를 읽고 RadioButton은 같은 부모 안에서 한 항목을 고른다.",
   "mistake": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "compare": "GroupBox는 묶음을 만들며 RichTextBox는 여러 줄 결과를 보여 주기 좋다.",
   "code": "bool a = true, b = true;\nstring s = \"\";\nif (a)\n    s += \"차\";\nif (b)\n    s += \"배\";\nConsole.Write(s);",
   "result": "차배",
   "steps": [
    "빈 결과 준비",
    "첫 선택 추가",
    "둘째 선택도 추가"
   ],
   "goal": "로그인과 다중 선택 예제에서 이벤트와 속성의 변화를 설명할 수 있다."
  },
  {
   "id": "93",
   "title": "목록, 날짜와 동물 뷰어",
   "chapterId": "09",
   "slides": "36-46",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "pre": "컨트롤 속성과 목록",
   "intro": "ComboBox에서 고른 문구를 ListBox에 추가해 선택 내역을 남긴다. 날짜는 DateTimePicker의 값으로 읽고 MaskedTextBox로 입력 모양을 제한한다.",
   "rule": "TreeView의 Nodes에 부모와 자식을 넣고 AfterSelect에서 e.Node.Text로 표시할 그림을 결정한다.",
   "mistake": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "compare": "Items는 평면 목록, Nodes는 자식이 있는 계층이다. StretchImage는 상자에 맞춰 늘린다.",
   "code": "TreeNode root = new TreeNode(\"동물\");\nroot.Nodes.Add(\"고양이\");\nConsole.Write(root.Nodes[0].Text);",
   "result": "고양이",
   "steps": [
    "부모 생성",
    "자식 하나 연결",
    "첫 자식의 문구 확인"
   ],
   "goal": "목록, 날짜와 동물 뷰어 예제에서 이벤트와 속성의 변화를 설명할 수 있다."
  },
  {
   "id": "94",
   "title": "마우스와 키보드 이벤트",
   "chapterId": "09",
   "slides": "48-58",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "pre": "이벤트 인수와 조건문",
   "intro": "일반 Click만으로는 어느 버튼인지 읽기 어렵다. MouseDown의 인수에서 단추와 좌표를 읽고 KeyDown에서는 보조 키와 키 값을 나누어 읽는다.",
   "rule": "MouseEnter와 MouseLeave는 경계 통과, MouseMove는 이동, MouseHover는 머무름이다.",
   "mistake": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "compare": "KeyDown과 KeyUp은 키 동작, KeyPress는 입력 문자를 중심으로 처리한다.",
   "code": "KeyEventArgs e = new KeyEventArgs(Keys.Control | Keys.A);\nConsole.Write(e.Control);\nConsole.Write(e.KeyValue);",
   "result": "True65",
   "steps": [
    "Ctrl과 A 결합",
    "Control 확인",
    "A 코드 65"
   ],
   "goal": "마우스와 키보드 이벤트 예제에서 이벤트와 속성의 변화를 설명할 수 있다."
  },
  {
   "id": "95",
   "title": "메뉴, 대화 상자와 밝기",
   "chapterId": "09",
   "slides": "60-72",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "pre": "이중 반복과 RGB",
   "intro": "MenuStrip의 항목을 누르면 파일 선택 창을 띄우고 확인한 경우에만 그림을 읽는다. 슬라이더를 움직이면 각 픽셀의 세 성분에 값을 더한다.",
   "rule": "GetPixel(x,y)로 읽어 각 성분을 0~255로 제한한 뒤 SetPixel로 쓴다.",
   "mistake": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "compare": "ShowDialog는 선택 결과, FileName은 경로다. Visual Basic의 InputBox는 문자열을 반환하므로 계산 전 변환한다.",
   "code": "int r = 248, delta = 20;\nr += delta;\nif (r > 255)\n    r = 255;\nConsole.Write(r);",
   "result": "255",
   "steps": [
    "기존 248",
    "268 계산",
    "상한으로 제한"
   ],
   "goal": "메뉴, 대화 상자와 밝기 예제에서 이벤트와 속성의 변화를 설명할 수 있다."
  },
  {
   "id": "111",
   "title": "클래스와 인스턴스",
   "chapterId": "11",
   "slides": "7-23",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "pre": "형식과 변수",
   "intro": "자동차의 색과 속도는 필드에 저장하고 가속은 메서드로 표현한다. 한 설계에서 여러 차를 만들면 각자 상태를 가진다.",
   "rule": "클래스를 선언하고 new로 인스턴스를 만든 뒤 점으로 멤버에 접근한다.",
   "mistake": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "compare": "추상화는 필요한 특징을 고르고 캡슐화는 상태와 동작을 묶어 접근을 관리한다. namespace는 관련 형식 이름을 묶는다.",
   "code": "class Car\n{\n    public int speed;\n    public void Up(int n)\n    {\n        speed += n;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car a = new Car();\n        Car b = new Car();\n        a.Up(3);\n        Console.Write(b.speed);\n    }\n}",
   "result": "0",
   "steps": [
    "두 인스턴스의 초기 속도 0",
    "a만 3",
    "b는 0"
   ],
   "goal": "클래스와 인스턴스 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "112",
   "title": "접근 제한과 this",
   "chapterId": "11",
   "slides": "25-38",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "pre": "인스턴스 멤버",
   "intro": "속도를 외부에서 직접 바꿀 수 없게 막고 공개 메서드에서 경계를 검사한다. 클래스 안의 메서드는 자신의 비공개 필드도 읽을 수 있다.",
   "rule": "private은 선언 형식 내부에 제한하고 public으로 필요한 통로를 연다.",
   "mistake": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "compare": "this는 현재 객체다. internal은 같은 어셈블리, protected는 선언 클래스와 파생 클래스가 중심이다.",
   "code": "class Car\n{\n    private int n;\n    public void Set(int n)\n    {\n        this.n = n;\n    }\n\n    public int Get()\n    {\n        return n;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car a = new Car();\n        a.Set(5);\n        Console.Write(a.Get());\n    }\n}",
   "result": "5",
   "steps": [
    "인수 n에 5",
    "this.n에 저장",
    "Get에서 읽기"
   ],
   "goal": "접근 제한과 this 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "113",
   "title": "속성의 get과 set",
   "chapterId": "11",
   "slides": "35-42",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "pre": "비공개 필드와 반환",
   "intro": "겉으로는 필드처럼 쓰지만 읽거나 쓸 때 지정한 코드가 실행된다. 저장 전 검사와 읽기 전 변환을 분리할 수 있다.",
   "rule": "대입 오른쪽 값은 set의 value가 되고 읽을 때 get이 결과를 반환한다.",
   "mistake": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "compare": "GetSpeed()는 호출이고 Speed는 속성 접근이다.",
   "code": "class Car\n{\n    int n;\n    public int Speed\n    {\n        get\n        {\n            return n;\n        }\n\n        set\n        {\n            n = value;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car c = new Car();\n        c.Speed = 9;\n        Console.Write(c.Speed);\n    }\n}",
   "result": "9",
   "steps": [
    "set의 value가 9",
    "n에 저장",
    "get이 9 반환"
   ],
   "goal": "속성의 get과 set 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "114",
   "title": "생성자와 초기 상태",
   "chapterId": "11",
   "slides": "44-50",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "pre": "new와 필드",
   "intro": "같은 출발 상태가 필요하면 생성자에 초기화를 모은다. 서로 다른 상태가 필요하면 생성자 인수를 받아 필드에 기록한다.",
   "rule": "생성자 이름은 클래스명과 같고 반환 형식을 적지 않는다.",
   "mistake": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "compare": "필드 초기화가 먼저 이루어지고 생성자 본문이 그 뒤 값을 바꾼다.",
   "code": "class Car\n{\n    public int s = 1;\n    public Car(int s)\n    {\n        this.s = s;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car c = new Car(8);\n        Console.Write(c.s);\n    }\n}",
   "result": "8",
   "steps": [
    "필드 초기 1",
    "생성자 인수 8",
    "this.s에 저장"
   ],
   "goal": "생성자와 초기 상태 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "115",
   "title": "생성자와 메서드 오버로딩",
   "chapterId": "11",
   "slides": "52-58",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "pre": "매개 변수 형식",
   "intro": "하나의 기능을 여러 입력 형태로 제공할 수 있다. 후보를 적고 인수 개수, 순서, 형식을 맞춰 본다.",
   "rule": "같은 이름도 매개 변수 구성이 다르면 별도 선언할 수 있다.",
   "mistake": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "compare": "생성자 오버로딩은 new에서, 일반 메서드 오버로딩은 호출 식에서 선택한다.",
   "code": "class A\n{\n    public void F(int n)\n    {\n        Console.Write(\"정수\");\n    }\n\n    public void F(double n)\n    {\n        Console.Write(\"실수\");\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a = new A();\n        a.F(2);\n        a.F(2.0);\n    }\n}",
   "result": "정수실수",
   "steps": [
    "2는 int",
    "첫 후보",
    "2.0은 double이라 둘째"
   ],
   "goal": "생성자와 메서드 오버로딩 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  },
  {
   "id": "116",
   "title": "static과 공유 카운터, 계산기",
   "chapterId": "11",
   "slides": "60-77",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "pre": "필드와 생성자",
   "intro": "자동차 한 대의 속도는 개별 필드에 두고 전체 생성 대수는 클래스가 공유한다. 객체별 상태가 필요 없는 계산기는 정적 클래스로 만들 수 있다.",
   "rule": "정적 멤버는 클래스명으로 접근한다. 정적 클래스는 인스턴스를 생성할 수 없다.",
   "mistake": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "compare": "인스턴스 필드는 객체마다 따로 있고 정적 필드는 형식에 하나다. 계산기 정수 나눗셈은 소수부를 버린다.",
   "code": "class Car\n{\n    public static int count;\n    public Car()\n    {\n        count++;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(Car.count);\n        new Car();\n        new Car();\n        Console.Write(Car.count);\n    }\n}",
   "result": "02",
   "steps": [
    "공유 필드 0",
    "첫 생성 1",
    "둘째 생성 2"
   ],
   "goal": "static과 공유 카운터, 계산기 예제에서 값의 흐름과 최종 결과를 설명할 수 있다."
  }
 ],
 "questions": [
  {
   "id": "Q71-01",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-01",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "int를 사용해 정수 배열의 형식 전체를 적으세요.",
   "code": "___1___ scores =\n{\n    80,\n    70\n};\nConsole.Write(scores[0]);",
   "context": "",
   "answers": [
    "int[]"
   ],
   "accepted": [
    [
     "int[]"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 정수를 담으므로 요소 형식 뒤에 대괄호를 붙인다",
   "traceSteps": [
    "두 정수를 담으므로 요소 형식 뒤에 대괄호를 붙인다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-02",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-02",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "선언 뒤 공간을 만드는 예약어 · 빈칸을 채우세요.",
   "code": "int[] a;\na = ___1___ int[2];\na[0] = 9;",
   "context": "",
   "answers": [
    "new"
   ],
   "accepted": [
    [
     "new"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "선언만으로는 9를 쓸 곳이 없다",
   "traceSteps": [
    "선언만으로는 9를 쓸 곳이 없다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-03",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-03",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "마지막 글자 출력, 숫자로 · 빈칸을 채우세요.",
   "code": "char[] c =\n{\n    'C',\n    '#'\n};\nConsole.Write(c[___1___]);",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 번째 문자의 위치는 1이다",
   "traceSteps": [
    "두 번째 문자의 위치는 1이다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-04",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-04",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "초깃값 수와 맞는 크기 · 빈칸을 채우세요.",
   "code": "int[] a = new int[___1___]\n{\n    6,\n    4,\n    1\n};",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "명시한 크기와 나열한 세 값이 일치해야 한다",
   "traceSteps": [
    "명시한 크기와 나열한 세 값이 일치해야 한다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-05",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-05",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "문자열 배열의 요소 형식(소문자) · 빈칸을 채우세요.",
   "code": "___1___[] names =\n{\n    \"Kim\",\n    \"Lee\"\n};",
   "context": "",
   "answers": [
    "string"
   ],
   "accepted": [
    [
     "string"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "따옴표 안 이름 전체가 한 요소다",
   "traceSteps": [
    "따옴표 안 이름 전체가 한 요소다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-06",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-06",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "선언과 동시에 목록을 감쌀 두 기호 · 빈칸을 채우세요.",
   "code": "int[] a =\n___1___\n    3,\n    1,\n    4\n___2___;\nConsole.Write(a[1]);",
   "context": "",
   "answers": [
    "{",
    "}"
   ],
   "accepted": [
    [
     "{"
    ],
    [
     "}"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첨자를 쓰는 대괄호와 초기화 목록을 구별한다",
   "traceSteps": [
    "첨자를 쓰는 대괄호와 초기화 목록을 구별한다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-07",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-07",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "a의 첫 값을 마지막 칸으로 복사할 우변 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    7,\n    6,\n    5\n};\na[2] = ___1___;",
   "context": "",
   "answers": [
    "a[0]"
   ],
   "accepted": [
    [
     "a[0]"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "대입 오른쪽에서 7을 먼저 읽는다",
   "traceSteps": [
    "대입 오른쪽에서 7을 먼저 읽는다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-08",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-08",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "입력 \"12\"를 int로 바꿀 메서드명 · 빈칸을 채우세요.",
   "code": "int[] a = new int[1];\na[0] = int.___1___(\"12\");",
   "context": "",
   "answers": [
    "Parse"
   ],
   "accepted": [
    [
     "Parse"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "문자열을 그대로 정수 칸에 넣을 수 없다",
   "traceSteps": [
    "문자열을 그대로 정수 칸에 넣을 수 없다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-09",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-09",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    3,\n    1,\n    0\n};\nConsole.Write(a[a[1]]);",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "안쪽 a[1]이 1→다시 1번 칸",
   "traceSteps": [
    "안쪽 a[1]이 1",
    "다시 1번 칸"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-10",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q71-10",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a = new int[2];\na[1]++;\nConsole.Write($\"{a[0]}{a[1]}\");",
   "context": "",
   "answers": [
    "01"
   ],
   "accepted": [
    [
     "01"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "0 두 개→뒤만 증가→문자열 연결",
   "traceSteps": [
    "0 두 개",
    "뒤만 증가",
    "문자열 연결"
   ],
   "commonMistakes": "문자열 보간은 두 정수를 더하지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-11",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q71-11",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    6,\n    9\n};\na[0] = a[1];\na[1] = a[0];\nConsole.Write(a[0] + a[1]);",
   "context": "",
   "answers": [
    "18"
   ],
   "accepted": [
    [
     "18"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첫 대입에서 6 소실→9 두 개",
   "traceSteps": [
    "첫 대입에서 6 소실",
    "9 두 개"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-12",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q71-12",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a;\nConsole.Write(a[0]);",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "지역 배열 변수가 할당되기 전에 참조된다",
   "traceSteps": [
    "지역 배열 변수가 할당되기 전에 참조된다"
   ],
   "commonMistakes": "요소의 기본값 규칙은 배열이 생성된 뒤에 적용된다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0165"
  },
  {
   "id": "Q71-13",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q71-13",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    8\n};\nConsole.Write(a[0]);\nConsole.Write(a[1]);",
   "context": "",
   "answers": [
    "8"
   ],
   "accepted": [
    [
     "8"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "8 출력→두 번째 칸 없음",
   "traceSteps": [
    "8 출력",
    "두 번째 칸 없음"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "실행 중 예외",
   "finalLF": false,
   "diagnostic": "실행 중 예외 · IndexOutOfRangeException"
  },
  {
   "id": "Q71-14",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q71-14",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    1,\n    4\n};\nint n = a[0];\na[0] = 8;\nConsole.Write(n);",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정수 복사 후 원본만 변경",
   "traceSteps": [
    "정수 복사 후 원본만 변경"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-15",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-15",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "string[] s =\n{\n    \"A\",\n    \"B\"\n};\nConsole.Write(s[1] + s[0]);",
   "context": "",
   "answers": [
    "BA"
   ],
   "accepted": [
    [
     "BA"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "1번부터 거꾸로 이어 붙인다",
   "traceSteps": [
    "1번부터 거꾸로 이어 붙인다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-16",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-16",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a = new int[2];\na[0] = int.Parse(\"09\");",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "9를 저장하고 출력 호출 없이 끝난다",
   "traceSteps": [
    "9를 저장하고 출력 호출 없이 끝난다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "무출력",
   "finalLF": false
  },
  {
   "id": "Q71-17",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-17",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "int a[]에서 옮길 기호 쌍",
   "code": "",
   "context": "",
   "answers": [
    "[]"
   ],
   "accepted": [
    [
     "[]"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "배열 표시가 변수명 대신 형식에 붙는다",
   "traceSteps": [
    "배열 표시가 변수명 대신 형식에 붙는다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-18",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-18",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "네 번째 요소까지 담는 최소 길이",
   "code": "",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "0부터 3까지 네 자리다",
   "traceSteps": [
    "0부터 3까지 네 자리다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q71-19",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q71-19",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "int[] a={2,9,5}에서 a[2]의 자료형 키워드",
   "code": "",
   "context": "",
   "answers": [
    "int"
   ],
   "accepted": [
    [
     "int"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "하나를 읽으면 정수다",
   "traceSteps": [
    "하나를 읽으면 정수다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-01",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-01",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "모든 칸을 한 번씩 읽을 비교 기호 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    2,\n    3\n};\nfor (int i = 0; i ___1___ a.Length; i++)\n    Console.Write(a[i]);",
   "context": "",
   "answers": [
    "<"
   ],
   "accepted": [
    [
     "<"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "2가 되는 순간 종료한다",
   "traceSteps": [
    "2가 되는 순간 종료한다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-02",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-02",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "2, 4, 6을 차례로 저장하도록 i에 1을 더한 식을 괄호로 묶어 적으세요.",
   "code": "int[] a = new int[3];\nfor (int i = 0; i < 3; i++)\n    a[i] = ___1___ * 2;",
   "context": "",
   "answers": [
    "(i+1)"
   ],
   "accepted": [
    [
     "(i+1)"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "0을 1로 올리고 곱해야 첫 값이 2다",
   "traceSteps": [
    "0을 1로 올리고 곱해야 첫 값이 2다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-03",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-03",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "역순으로 읽는 첨자, 3과 i 사용 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    9,\n    2,\n    8,\n    5\n};\nfor (int i = 0; i < 4; i++)\n    Console.Write(a[___1___]);",
   "context": "",
   "answers": [
    "3-i"
   ],
   "accepted": [
    [
     "3-i"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "i가 0에서 3으로 갈 때 3에서 0으로 내려간다",
   "traceSteps": [
    "i가 0에서 3으로 갈 때 3에서 0으로 내려간다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-04",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-04",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "합계 누적 복합 연산자 · 빈칸을 채우세요.",
   "code": "int s = 0;\nint[] a =\n{\n    5,\n    7\n};\nfor (int i = 0; i < 2; i++)\n    s ___1___ a[i];",
   "context": "",
   "answers": [
    "+="
   ],
   "accepted": [
    [
     "+="
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "이전 합 5를 보존해 12를 만든다",
   "traceSteps": [
    "이전 합 5를 보존해 12를 만든다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-05",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-05",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "요소 저장량에 곱할 속성명 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    1,\n    3,\n    5\n};\nConsole.Write(sizeof(int) * a.___1___);",
   "context": "",
   "answers": [
    "Length"
   ],
   "accepted": [
    [
     "Length"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "4바이트에 요소 수 3을 곱한다",
   "traceSteps": [
    "4바이트에 요소 수 3을 곱한다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-06",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-06",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "뒤에서 앞으로 한 칸씩 이동할 후위 연산자 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    1,\n    5\n};\nfor (int i = 1; i >= 0; i___1___)\n    Console.Write(a[i]);",
   "context": "",
   "answers": [
    "--"
   ],
   "accepted": [
    [
     "--"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "1을 읽은 뒤 0으로 내려간다",
   "traceSteps": [
    "1을 읽은 뒤 0으로 내려간다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-07",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-07",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "앞 절반을 뒤로 두 칸 옮길 목적지 첨자, i 먼저 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    7,\n    8,\n    0,\n    0\n};\nfor (int i = 0; i < 2; i++)\n    a[___1___] = a[i];",
   "context": "",
   "answers": [
    "i+2"
   ],
   "accepted": [
    [
     "i+2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "0과 1을 2와 3에 대응시킨다",
   "traceSteps": [
    "0과 1을 2와 3에 대응시킨다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-08",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-08",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "바로 앞 값의 두 배, a로 시작하는 피연산자 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    1,\n    0,\n    0\n};\nfor (int i = 1; i < 3; i++)\n    a[i] = ___1___ * 2;",
   "context": "",
   "answers": [
    "a[i-1]"
   ],
   "accepted": [
    [
     "a[i-1]"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "앞에서 계산한 2를 다시 사용해 4를 만든다",
   "traceSteps": [
    "앞에서 계산한 2를 다시 사용해 4를 만든다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-09",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-09",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    2,\n    5,\n    1\n};\nfor (int i = 1; i < 3; i++)\n    a[i] += a[i - 1];\nConsole.Write(a[2]);",
   "context": "",
   "answers": [
    "8"
   ],
   "accepted": [
    [
     "8"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "5가 7이 되고 다음은 1+7",
   "traceSteps": [
    "5가 7이 되고 다음은 1+7"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-10",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-10",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    1,\n    2,\n    3,\n    4\n};\nfor (int i = 0; i < 4; i++)\n    a[i] = a[3 - i];\nforeach (int x in a)\n    Console.Write(x);",
   "context": "",
   "answers": [
    "4334"
   ],
   "accepted": [
    [
     "4334"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "앞 두 칸이 4,3→뒤는 덮인 3,4를 읽음",
   "traceSteps": [
    "앞 두 칸이 4,3",
    "뒤는 덮인 3,4를 읽음"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-11",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-11",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a = new int[5];\nConsole.Write(a.Length * sizeof(int));",
   "context": "",
   "answers": [
    "20"
   ],
   "accepted": [
    [
     "20"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "5칸에 각 4바이트, 관리 비용 제외",
   "traceSteps": [
    "5칸에 각 4바이트, 관리 비용 제외"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-12",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-12",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    2,\n    4,\n    6,\n    8\n};\nint s = 0;\nfor (int i = 0; i < 4; i += 2)\n    s += a[i];\nConsole.Write(s);",
   "context": "",
   "answers": [
    "8"
   ],
   "accepted": [
    [
     "8"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첨자 0과 2만 합산",
   "traceSteps": [
    "첨자 0과 2만 합산"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-13",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q72-13",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    5,\n    6\n};\nfor (int i = 0; i <= a.Length; i++)\n    Console.Write(a[i]);",
   "context": "",
   "answers": [
    "56"
   ],
   "accepted": [
    [
     "56"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "5와 6 다음 i=2에서 범위 초과",
   "traceSteps": [
    "5와 6 다음 i=2에서 범위 초과"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "실행 중 예외",
   "finalLF": false,
   "diagnostic": "실행 중 예외 · IndexOutOfRangeException"
  },
  {
   "id": "Q72-14",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-14",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a = new int[4];\nfor (int i = 0; i < 4; i++)\n    a[i] = i * 3;\nConsole.Write(a[3] - a[1]);",
   "context": "",
   "answers": [
    "6"
   ],
   "accepted": [
    [
     "6"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "9에서 3을 뺀다",
   "traceSteps": [
    "9에서 3을 뺀다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-15",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-15",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    2,\n    0,\n    3\n};\nfor (int i = 0; i < 3; i++)\n    Console.Write(a[i] + i);",
   "context": "",
   "answers": [
    "215"
   ],
   "accepted": [
    [
     "215"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "각 칸에 차례로 0,1,2를 더한다",
   "traceSteps": [
    "각 칸에 차례로 0,1,2를 더한다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-16",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q72-16",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    1,\n    3,\n    5,\n    7\n};\nint t = a[0];\na[0] = a[3];\na[3] = t;\nConsole.Write(a[3]);",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "임시 변수에 저장한 1을 마지막에 복원",
   "traceSteps": [
    "임시 변수에 저장한 1을 마지막에 복원"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-17",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q72-17",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "길이 100 배열의 뒤 절반 첫 첨자",
   "code": "",
   "context": "",
   "answers": [
    "50"
   ],
   "accepted": [
    [
     "50"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "앞 50칸은 0~49다",
   "traceSteps": [
    "앞 50칸은 0~49다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-18",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q72-18",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "aa[i]=(i+1)*3일 때 aa[50] 값",
   "code": "",
   "context": "",
   "answers": [
    "153"
   ],
   "accepted": [
    [
     "153"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "51번째 배수다",
   "traceSteps": [
    "51번째 배수다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-19",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q72-19",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "int 요소 7개의 데이터 바이트 수",
   "code": "",
   "context": "",
   "answers": [
    "28"
   ],
   "accepted": [
    [
     "28"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "4를 일곱 번 더한다",
   "traceSteps": [
    "4를 일곱 번 더한다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q72-20",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q72-20",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "for(int i=4;i>0;i--)에서 빠지는 첫 첨자",
   "code": "",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "양수일 때만 본문 실행",
   "traceSteps": [
    "양수일 때만 본문 실행"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-01",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q73-01",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "배열 교체에 필요한 전달 키워드 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    1\n};\nArray.Resize(___1___ a, 0);",
   "context": "",
   "answers": [
    "ref"
   ],
   "accepted": [
    [
     "ref"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "호출자 변수 자체가 빈 배열을 가리키게 한다",
   "traceSteps": [
    "호출자 변수 자체가 빈 배열을 가리키게 한다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-02",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q73-02",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "두 칸 확장할 메서드명 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    8\n};\nArray.___1___(ref a, a.Length + 2);",
   "context": "",
   "answers": [
    "Resize"
   ],
   "accepted": [
    [
     "Resize"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "기존 8을 유지하고 두 칸이 늘어난다",
   "traceSteps": [
    "기존 8을 유지하고 두 칸이 늘어난다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-03",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q73-03",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "반복 변수와 대상 사이 예약어 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    5\n};\nforeach (int v ___1___ a)\n    Console.Write(v);",
   "context": "",
   "answers": [
    "in"
   ],
   "accepted": [
    [
     "in"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "오른쪽 배열에서 v를 하나씩 꺼낸다",
   "traceSteps": [
    "오른쪽 배열에서 v를 하나씩 꺼낸다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-04",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q73-04",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "합계 5를 실수 평균으로 바꿀 형변환, double 사용 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    2,\n    3\n};\nint sum = 5;\nConsole.Write(___1___sum / a.Length);",
   "context": "",
   "answers": [
    "(double)"
   ],
   "accepted": [
    [
     "(double)"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "나눗셈 전에 실수로 바꿔 2.5를 얻는다",
   "traceSteps": [
    "나눗셈 전에 실수로 바꿔 2.5를 얻는다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-05",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q73-05",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "맨 끝 첨자, a의 길이 이용 · 빈칸을 채우세요.",
   "code": "int[] a = new int[0];\nArray.Resize(ref a, 1);\na[___1___] = 6;",
   "context": "",
   "answers": [
    "a.Length-1"
   ],
   "accepted": [
    [
     "a.Length-1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "확장 뒤 길이가 1이므로 첨자는 0이다",
   "traceSteps": [
    "확장 뒤 길이가 1이므로 첨자는 0이다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-06",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q73-06",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "0에서 반복을 끝낼 예약어 · 빈칸을 채우세요.",
   "code": "int s = 0;\nforeach (int n in new int[]\n{\n    5,\n    0,\n    7\n}\n\n)\n{\n    if (n == 0)\n        ___1___;\n    s += n;\n}\n\nConsole.Write(s);",
   "context": "",
   "answers": [
    "break"
   ],
   "accepted": [
    [
     "break"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "7까지 더하지 않도록 반복을 탈출한다",
   "traceSteps": [
    "7까지 더하지 않도록 반복을 탈출한다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-07",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q73-07",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "문자 배열 순회의 요소 형식 키워드 · 빈칸을 채우세요.",
   "code": "char[] a =\n{\n    'A',\n    'B'\n};\nforeach (___1___ c in a)\n    Console.Write(c);",
   "context": "",
   "answers": [
    "char"
   ],
   "accepted": [
    [
     "char"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "문자열 전체가 아닌 문자 한 개씩 읽는다",
   "traceSteps": [
    "문자열 전체가 아닌 문자 한 개씩 읽는다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-08",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q73-08",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "한 칸 줄일 새 크기, Length 이용 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    1,\n    2,\n    3\n};\nArray.Resize(ref a, ___1___);\nConsole.Write(a.Length);",
   "context": "",
   "answers": [
    "a.Length-1"
   ],
   "accepted": [
    [
     "a.Length-1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "새 크기 2를 넘기면 3이 잘린다",
   "traceSteps": [
    "새 크기 2를 넘기면 3이 잘린다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-09",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q73-09",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    1,\n    9\n};\nArray.Resize(ref a, 1);\nArray.Resize(ref a, 2);\nConsole.Write(a[1]);",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "9가 잘린 뒤 새 칸은 0",
   "traceSteps": [
    "9가 잘린 뒤 새 칸은 0"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-10",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q73-10",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    5\n};\nint[] b = a;\nArray.Resize(ref a, 2);\na[0] = 7;\nConsole.Write(b[0]);",
   "context": "",
   "answers": [
    "5"
   ],
   "accepted": [
    [
     "5"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "크기가 바뀌어 b는 옛 배열에 남는다",
   "traceSteps": [
    "크기가 바뀌어 b는 옛 배열에 남는다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-11",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q73-11",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    5,\n    2\n};\nforeach (int x in a)\n    x++;",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "일반 foreach의 x에 다시 쓸 수 없다",
   "traceSteps": [
    "일반 foreach의 x에 다시 쓸 수 없다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS1656"
  },
  {
   "id": "Q73-12",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q73-12",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a = new int[0];\nforeach (int x in a)\n    Console.Write(x);",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "요소가 없어 본문을 건너뛴다",
   "traceSteps": [
    "요소가 없어 본문을 건너뛴다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "무출력",
   "finalLF": false
  },
  {
   "id": "Q73-13",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q73-13",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    2,\n    3\n};\nint s = 0;\nforeach (int x in a)\n    s += x;\nConsole.Write(s / a.Length);",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "합 5→정수 나눗셈으로 소수부 제거",
   "traceSteps": [
    "합 5",
    "정수 나눗셈으로 소수부 제거"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-14",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q73-14",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    1,\n    2,\n    3\n};\nforeach (int x in a)\n{\n    Console.Write(x);\n    a[2] = 9;\n}",
   "context": "",
   "answers": [
    "129"
   ],
   "accepted": [
    [
     "129"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "앞 두 번의 대입으로 세 번째 요소가 바뀐다",
   "traceSteps": [
    "앞 두 번의 대입으로 세 번째 요소가 바뀐다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-15",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q73-15",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a = new int[0];\nforeach (int v in new int[]\n{\n    4,\n    6,\n    0,\n    8\n}\n\n)\n{\n    if (v == 0)\n        break;\n    Array.Resize(ref a, a.Length + 1);\n    a[a.Length - 1] = v;\n}\n\nConsole.Write(a.Length);",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "4와 6만 추가→0에서 종료",
   "traceSteps": [
    "4와 6만 추가",
    "0에서 종료"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-16",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q73-16",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    7\n};\nArray.Resize(ref a, 0);\nConsole.Write(7 / a.Length);",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "길이 0으로 정수 나눗셈 시도",
   "traceSteps": [
    "길이 0으로 정수 나눗셈 시도"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "실행 중 예외",
   "finalLF": false,
   "diagnostic": "실행 중 예외 · DivideByZeroException"
  },
  {
   "id": "Q73-17",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q73-17",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "3칸을 7칸으로 키울 때 새 기본값 개수",
   "code": "",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "일치하는 앞 세 칸만 복사된다",
   "traceSteps": [
    "일치하는 앞 세 칸만 복사된다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-18",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q73-18",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "배열 크기 변경 메서드의 소속 클래스명",
   "code": "",
   "context": "",
   "answers": [
    "Array"
   ],
   "accepted": [
    [
     "Array"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "인스턴스가 아닌 Array를 통해 호출한다",
   "traceSteps": [
    "인스턴스가 아닌 Array를 통해 호출한다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q73-19",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q73-19",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "4, 5, 0 순으로 종료할 때 실수 평균",
   "code": "",
   "context": "",
   "answers": [
    "4.5"
   ],
   "accepted": [
    [
     "4.5"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "종료 신호를 빼고 9를 2로 나눈다",
   "traceSteps": [
    "종료 신호를 빼고 9를 2로 나눈다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-01",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q74-01",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "2차원 형식의 대괄호 안 기호 · 빈칸을 채우세요.",
   "code": "int[___1___ ] a = new int[2, 4];",
   "context": "",
   "answers": [
    ","
   ],
   "accepted": [
    [
     ","
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "쉼표 하나가 축 두 개를 구분한다",
   "traceSteps": [
    "쉼표 하나가 축 두 개를 구분한다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-02",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q74-02",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "2행 3열 표의 오른쪽 아래 첨자 쌍(0 기준) · 빈칸을 채우세요.",
   "code": "int[, ] a = new int[2, 3];\na[___1___] = 7;",
   "context": "",
   "answers": [
    "1,2"
   ],
   "accepted": [
    [
     "1,2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 크기에서 각각 1을 뺀다",
   "traceSteps": [
    "두 크기에서 각각 1을 뺀다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-03",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q74-03",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "변수로 행과 열을 지정, 행 먼저 · 빈칸을 채우세요.",
   "code": "int r = 3, c = 5;\nint[, ] a = new int[___1___];",
   "context": "",
   "answers": [
    "r,c"
   ],
   "accepted": [
    [
     "r,c"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "r개 행에 c개 열을 만든다",
   "traceSteps": [
    "r개 행에 c개 열을 만든다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-04",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q74-04",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "순서대로 1부터 채울 후위 기호 · 빈칸을 채우세요.",
   "code": "int n = 1;\nint[, ] a = new int[2, 2];\nfor (int i = 0; i < 2; i++)\n    for (int j = 0; j < 2; j++)\n        a[i, j] = n___1___;",
   "context": "",
   "answers": [
    "++"
   ],
   "accepted": [
    [
     "++"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "현재 n을 저장한 후 증가한다",
   "traceSteps": [
    "현재 n을 저장한 후 증가한다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-05",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q74-05",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "3차원 int 형식 전체 · 빈칸을 채우세요.",
   "code": "___1___ a = new int[2, 3, 4];",
   "context": "",
   "answers": [
    "int[,,]"
   ],
   "accepted": [
    [
     "int[,,]"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "세 첨자 사이에는 쉼표 두 개가 필요하다",
   "traceSteps": [
    "세 첨자 사이에는 쉼표 두 개가 필요하다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-06",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q74-06",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "거북이 한 마리당 X,Y,크기,R,G,B를 저장할 열 수 · 빈칸을 채우세요.",
   "code": "int[, ] turtle = new int[10, ___1___];",
   "context": "",
   "answers": [
    "6"
   ],
   "accepted": [
    [
     "6"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "좌표 2개와 크기 1개, 색 3개다",
   "traceSteps": [
    "좌표 2개와 크기 1개, 색 3개다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-07",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q74-07",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "행 i의 대각선 요소, i로 두 첨자 작성 · 빈칸을 채우세요.",
   "code": "int[, ] a =\n{\n    {\n        2,\n        4\n    },\n    {\n        3,\n        8\n    }\n};\nfor (int i = 0; i < 2; i++)\n    Console.Write(a[___1___]);",
   "context": "",
   "answers": [
    "i,i"
   ],
   "accepted": [
    [
     "i,i"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "같은 번호의 행과 열을 따라간다",
   "traceSteps": [
    "같은 번호의 행과 열을 따라간다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-08",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q74-08",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "첫 행의 X와 Y 합, 두 번째 항의 첨자 쌍 · 빈칸을 채우세요.",
   "code": "int[, ] t =\n{\n    {\n        4,\n        8,\n        1\n    }\n};\nConsole.Write(t[0, 0] + t[___1___]);",
   "context": "",
   "answers": [
    "0,1"
   ],
   "accepted": [
    [
     "0,1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "행은 유지하고 Y 열로 이동한다",
   "traceSteps": [
    "행은 유지하고 Y 열로 이동한다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-09",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q74-09",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[, ] a = new int[2, 5];\nConsole.Write(a.Length);",
   "context": "",
   "answers": [
    "10"
   ],
   "accepted": [
    [
     "10"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "행 둘에 다섯 칸씩",
   "traceSteps": [
    "행 둘에 다섯 칸씩"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-10",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q74-10",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[, ] a =\n{\n    {\n        1,\n        3\n    },\n    {\n        5,\n        7\n    }\n};\nforeach (int x in a)\n    Console.Write(x);",
   "context": "",
   "answers": [
    "1357"
   ],
   "accepted": [
    [
     "1357"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "맨 오른쪽 첨자가 먼저 변한다",
   "traceSteps": [
    "맨 오른쪽 첨자가 먼저 변한다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-11",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q74-11",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[, ] a =\n{\n    {\n        1,\n        2,\n        3\n    },\n    {\n        4,\n        5,\n        6\n    }\n};\nfor (int c = 0; c < 3; c++)\n    for (int r = 0; r < 2; r++)\n        Console.Write(a[r, c]);",
   "context": "",
   "answers": [
    "142536"
   ],
   "accepted": [
    [
     "142536"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "열별로 14,25,36",
   "traceSteps": [
    "열별로 14,25,36"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-12",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q74-12",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[,, ] a =\n{\n    {\n        {\n            1,\n            2\n        }\n    },\n    {\n        {\n            3,\n            4\n        }\n    }\n};\nConsole.Write(a[1, 0, 0]);",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 번째 면 첫 행 첫 열",
   "traceSteps": [
    "두 번째 면 첫 행 첫 열"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-13",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q74-13",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[, ] a = new int[1, 3];\nConsole.Write(a[1, 0]);",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "행은 0만 가능하다",
   "traceSteps": [
    "행은 0만 가능하다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "실행 중 예외",
   "finalLF": false,
   "diagnostic": "실행 중 예외 · IndexOutOfRangeException"
  },
  {
   "id": "Q74-14",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q74-14",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[, ] a =\n{\n    {\n        1,\n        2\n    },\n    {\n        3\n    }\n};\nConsole.Write(a.Length);",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "직사각형 초기화의 열 수가 다르다",
   "traceSteps": [
    "직사각형 초기화의 열 수가 다르다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0847"
  },
  {
   "id": "Q74-15",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q74-15",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int r = 2;\nint[, ] a = new int[r, r + 1];\nr++;\nConsole.Write(a.Length);",
   "context": "",
   "answers": [
    "6"
   ],
   "accepted": [
    [
     "6"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "생성 시점 2×3으로 고정",
   "traceSteps": [
    "생성 시점 2×3으로 고정"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-16",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q74-16",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[, ] a =\n{\n    {\n        1,\n        2\n    },\n    {\n        3,\n        4\n    }\n};\nfor (int i = 0; i < 2; i++)\n{\n    for (int j = 1; j >= 0; j--)\n        Console.Write(a[i, j]);\n    Console.WriteLine();\n}",
   "context": "",
   "answers": [
    "21\n43"
   ],
   "accepted": [
    [
     "21\n43"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "행 안에서 역순→행 끝마다 개행",
   "traceSteps": [
    "행 안에서 역순",
    "행 끝마다 개행"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": true
  },
  {
   "id": "Q74-17",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q74-17",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "3×4×2 배열의 마지막 첨자 세 개(쉼표 구분)",
   "code": "",
   "context": "",
   "answers": [
    "2,3,1"
   ],
   "accepted": [
    [
     "2,3,1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "각 길이에서 1씩 뺀다",
   "traceSteps": [
    "각 길이에서 1씩 뺀다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-18",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q74-18",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "5행 2열 표에서 한 열을 모두 읽을 횟수",
   "code": "",
   "context": "",
   "answers": [
    "5"
   ],
   "accepted": [
    [
     "5"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "행마다 하나씩이다",
   "traceSteps": [
    "행마다 하나씩이다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-19",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q74-19",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "두 번째 거북이의 Red 열 번호(X,Y,크기,R,G,B, 0 기준)",
   "code": "",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "행 번호와 무관하게 네 번째 열이다",
   "traceSteps": [
    "행 번호와 무관하게 네 번째 열이다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q74-20",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q74-20",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "3행 4열에 1부터 행 우선으로 넣을 때 [1,2] 값",
   "code": "",
   "context": "",
   "answers": [
    "7"
   ],
   "accepted": [
    [
     "7"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "앞 행의 네 개를 지나 세 번째 값이다",
   "traceSteps": [
    "앞 행의 네 개를 지나 세 번째 값이다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-01",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q75-01",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "빈 스택의 초기 top 숫자 · 빈칸을 채우세요.",
   "code": "int top = ___1___;\nchar[] p = new char[3];\np[top] = 'K';",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "다음 빈 위치는 첫 칸이다",
   "traceSteps": [
    "다음 빈 위치는 첫 칸이다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-02",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q75-02",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "저장 직후 top 한 칸 증가, 후위 기호 · 빈칸을 채우세요.",
   "code": "int t = 0;\nint[] p = new int[1];\np[t___1___] = 8;",
   "context": "",
   "answers": [
    "++"
   ],
   "accepted": [
    [
     "++"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "0에 쓰고 1이 된다",
   "traceSteps": [
    "0에 쓰고 1이 된다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-03",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q75-03",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "pop할 때 읽기 전 한 칸 감소, 전위 기호 · 빈칸을 채우세요.",
   "code": "int t = 2;\nint[] p =\n{\n    3,\n    9\n};\nConsole.Write(p[___1___t]);",
   "context": "",
   "answers": [
    "--"
   ],
   "accepted": [
    [
     "--"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "2를 1로 먼저 바꾼다",
   "traceSteps": [
    "2를 1로 먼저 바꾼다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-04",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q75-04",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "가득 찬 상태 비교 연산자 · 빈칸을 채우세요.",
   "code": "int[] p =\n{\n    7,\n    8\n};\nint t = 2;\nif (t ___1___ p.Length)\n    Console.Write(\"full\");",
   "context": "",
   "answers": [
    "=="
   ],
   "accepted": [
    [
     "=="
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "다음 빈칸 번호가 용량에 도달했다",
   "traceSteps": [
    "다음 빈칸 번호가 용량에 도달했다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-05",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q75-05",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "꺼낼 수 있는 조건, 0과 비교할 기호 · 빈칸을 채우세요.",
   "code": "int t = 0;\nint[] p = new int[4];\nif (t ___1___ 0)\n    Console.Write(p[--t]);",
   "context": "",
   "answers": [
    ">"
   ],
   "accepted": [
    [
     ">"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "한 개 이상 저장한 경우만 읽는다",
   "traceSteps": [
    "한 개 이상 저장한 경우만 읽는다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-06",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q75-06",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "제거 없이 맨 위 읽기, t 이용 · 빈칸을 채우세요.",
   "code": "int[] p =\n{\n    5,\n    6,\n    0\n};\nint t = 2;\nConsole.Write(p[___1___]);",
   "context": "",
   "answers": [
    "t-1"
   ],
   "accepted": [
    [
     "t-1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "다음 빈칸보다 하나 앞이며 t는 유지한다",
   "traceSteps": [
    "다음 빈칸보다 하나 앞이며 t는 유지한다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-07",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q75-07",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "남은 자리 수, 길이에서 뺄 변수 · 빈칸을 채우세요.",
   "code": "int[] p = new int[8];\nint top = 3;\nConsole.Write(p.Length - ___1___);",
   "context": "",
   "answers": [
    "top"
   ],
   "accepted": [
    [
     "top"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "전체 8에서 사용 중인 3을 뺀다",
   "traceSteps": [
    "전체 8에서 사용 중인 3을 뺀다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-08",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q75-08",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "꺼낸 자리만 0으로 지울 첨자 변수 · 빈칸을 채우세요.",
   "code": "int[] p =\n{\n    4,\n    5\n};\nint t = 2;\nint x = p[--t];\np[___1___] = 0;",
   "context": "",
   "answers": [
    "t"
   ],
   "accepted": [
    [
     "t"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "이미 감소했으므로 추가로 빼지 않는다",
   "traceSteps": [
    "이미 감소했으므로 추가로 빼지 않는다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-09",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q75-09",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] p =\n{\n    1,\n    4,\n    7\n};\nint t = 3;\nwhile (t > 0)\n    Console.Write(p[--t]);",
   "context": "",
   "answers": [
    "741"
   ],
   "accepted": [
    [
     "741"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첨자가 2,1,0 순이다",
   "traceSteps": [
    "첨자가 2,1,0 순이다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-10",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q75-10",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] p =\n{\n    2,\n    6\n};\nint t = 2;\nt--;\np[t++] = 9;\nConsole.Write(p[1]);",
   "context": "",
   "answers": [
    "9"
   ],
   "accepted": [
    [
     "9"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "방금 비운 칸에 9를 다시 쓴다",
   "traceSteps": [
    "방금 비운 칸에 9를 다시 쓴다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-11",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q75-11",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] p =\n{\n    3,\n    0\n};\nint t = 1;\nConsole.Write(p[t--]);",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "감소 전에 빈 위치 1을 읽는다",
   "traceSteps": [
    "감소 전에 빈 위치 1을 읽는다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-12",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q75-12",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] p = new int[1];\nint t = 0;\nConsole.Write(p[--t]);",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "감소 결과 -1",
   "traceSteps": [
    "감소 결과 -1"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "실행 중 예외",
   "finalLF": false,
   "diagnostic": "실행 중 예외 · IndexOutOfRangeException"
  },
  {
   "id": "Q75-13",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q75-13",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] p =\n{\n    7,\n    8\n};\nint t = 2;\nt--;\nConsole.Write(p[1]);",
   "context": "",
   "answers": [
    "8"
   ],
   "accepted": [
    [
     "8"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "top만 바꾸어 실제 8은 남는다",
   "traceSteps": [
    "top만 바꾸어 실제 8은 남는다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-14",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q75-14",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] p = new int[1];\nint t = 0;\np[t++] = 5;\nif (t < p.Length)\n    p[t++] = 9;\nConsole.Write(t);",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첫 저장 뒤 가득 차서 추가 생략",
   "traceSteps": [
    "첫 저장 뒤 가득 차서 추가 생략"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-15",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q75-15",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "char[] p =\n{\n    'a',\n    'b',\n    'c'\n};\nint t = 3;\nConsole.Write(p[--t]);\nConsole.Write(p[t - 1]);\nConsole.Write(t);",
   "context": "",
   "answers": [
    "cb2"
   ],
   "accepted": [
    [
     "cb2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "c 제거→b 조회만→높이 2",
   "traceSteps": [
    "c 제거",
    "b 조회만",
    "높이 2"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-16",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q75-16",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] p =\n{\n    4,\n    7\n};\nint t = 2;\nConsole.Write(p[--t] - p[--t]);",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "왼쪽 7을 먼저 꺼내고 오른쪽 4를 뺀다",
   "traceSteps": [
    "왼쪽 7을 먼저 꺼내고 오른쪽 4를 뺀다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-17",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q75-17",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "넣은 순서의 반대로 모두 꺼내는 원칙의 영문 약어",
   "code": "",
   "context": "",
   "answers": [
    "LIFO"
   ],
   "accepted": [
    [
     "LIFO"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "마지막 입력이 첫 출력이다",
   "traceSteps": [
    "마지막 입력이 첫 출력이다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-18",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q75-18",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "빈 스택에 A,B를 넣고 한 개를 뺀 뒤 C를 넣었다. 남은 값을 바닥부터 붙여 쓰면",
   "code": "",
   "context": "",
   "answers": [
    "AC"
   ],
   "accepted": [
    [
     "AC"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "B만 제거되고 그 자리에 C가 들어간다",
   "traceSteps": [
    "B만 제거되고 그 자리에 C가 들어간다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-19",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q75-19",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "용량 5에 2개가 있을 때 추가로 가능한 push 수",
   "code": "",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "5에서 2를 뺀다",
   "traceSteps": [
    "5에서 2를 뺀다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q75-20",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q75-20",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "top이 4일 때 두 번 pop한 직후 다음 빈 첨자",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "꺼낼 때마다 1씩 감소한다",
   "traceSteps": [
    "꺼낼 때마다 1씩 감소한다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-01",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q81-01",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "첫 글자 하나의 형식 키워드 · 빈칸을 채우세요.",
   "code": "string s = \"가나\";\n___1___ c = s[0];",
   "context": "",
   "answers": [
    "char"
   ],
   "accepted": [
    [
     "char"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첨자는 문자 한 개를 돌려준다",
   "traceSteps": [
    "첨자는 문자 한 개를 돌려준다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-02",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q81-02",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "끝에서 두 번째 문자 첨자, s 사용 · 빈칸을 채우세요.",
   "code": "string s = \"CODE\";\nConsole.Write(s[___1___]);",
   "context": "",
   "answers": [
    "s.Length-2"
   ],
   "accepted": [
    [
     "s.Length-2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "길이 4에서 2를 빼 D 위치를 얻는다",
   "traceSteps": [
    "길이 4에서 2를 빼 D 위치를 얻는다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-03",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q81-03",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "앞에 C가 있는지 검사할 메서드명 · 빈칸을 채우세요.",
   "code": "string s = \"CBT\";\nif (s.___1___(\"C\"))\n    Console.Write(1);",
   "context": "",
   "answers": [
    "StartsWith"
   ],
   "accepted": [
    [
     "StartsWith"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "맨 앞부터 비교하면 참이다",
   "traceSteps": [
    "맨 앞부터 비교하면 참이다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-04",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q81-04",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "확장자 .cs 검사 메서드명 · 빈칸을 채우세요.",
   "code": "string f = \"a.cs\";\nConsole.Write(f.___1___(\".cs\"));",
   "context": "",
   "answers": [
    "EndsWith"
   ],
   "accepted": [
    [
     "EndsWith"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "접미사 전체를 비교한다",
   "traceSteps": [
    "접미사 전체를 비교한다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-05",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q81-05",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "각 소문자 a만 *로 보일 비교용 문자 리터럴 · 빈칸을 채우세요.",
   "code": "foreach (char c in \"aA\")\n    if (c == ___1___)\n        Console.Write('*');\n    else\n        Console.Write(c);",
   "context": "",
   "answers": [
    "'a'"
   ],
   "accepted": [
    [
     "'a'"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "작은따옴표의 a만 첫 글자에 일치한다",
   "traceSteps": [
    "작은따옴표의 a만 첫 글자에 일치한다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-06",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q81-06",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "빈 문자열 판별 시 길이와 비교할 수 · 빈칸을 채우세요.",
   "code": "string s = \"\";\nif (s.Length == ___1___)\n    Console.Write(\"empty\");",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "빈 문자열에는 문자가 없다",
   "traceSteps": [
    "빈 문자열에는 문자가 없다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-07",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q81-07",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "글자를 앞에 붙여 역순 구성할 식, c 먼저 · 빈칸을 채우세요.",
   "code": "string r = \"\";\nforeach (char c in \"abc\")\n    r = ___1___;\nConsole.Write(r);",
   "context": "",
   "answers": [
    "c+r"
   ],
   "accepted": [
    [
     "c+r"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "a 다음 ba 다음 cba다",
   "traceSteps": [
    "a 다음 ba 다음 cba다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-08",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q81-08",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "홀수 첨자만 읽을 시작 숫자 · 빈칸을 채우세요.",
   "code": "for (int i = ___1___; i < 4; i += 2)\n    Console.Write(\"ABCD\"[i]);",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "1과 3에서 B,D를 읽는다",
   "traceSteps": [
    "1과 3에서 B,D를 읽는다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-09",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q81-09",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(\"A B\".Length);",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "중간 공백도 한 자리다",
   "traceSteps": [
    "중간 공백도 한 자리다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-10",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q81-10",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(\"CSharp\".StartsWith(\"c\"));",
   "context": "",
   "answers": [
    "False"
   ],
   "accepted": [
    [
     "False"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "대문자 C와 소문자 c 구별",
   "traceSteps": [
    "대문자 C와 소문자 c 구별"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-11",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q81-11",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(\"abc \".EndsWith(\"c\"));",
   "context": "",
   "answers": [
    "False"
   ],
   "accepted": [
    [
     "False"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "마지막 문자는 공백",
   "traceSteps": [
    "마지막 문자는 공백"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-12",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q81-12",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "string s = \"net\";\ns[0] = 'N';\nConsole.Write(s);",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "읽기 전용 인덱서에 대입",
   "traceSteps": [
    "읽기 전용 인덱서에 대입"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0200"
  },
  {
   "id": "Q81-13",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q81-13",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "string s = \"AB\";\nConsole.Write(s[0] + s[1]);",
   "context": "선수 보충 · A와 B의 문자 코드는 각각 65, 66입니다.",
   "answers": [
    "131"
   ],
   "accepted": [
    [
     "131"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 char의 숫자값 65와 66이 더해진다",
   "traceSteps": [
    "두 char의 숫자값 65와 66이 더해진다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-14",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q81-14",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "string s = \"A\";\nConsole.Write(s[s.Length]);",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "길이 1에서 1번은 없다",
   "traceSteps": [
    "길이 1에서 1번은 없다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "실행 중 예외",
   "finalLF": false,
   "diagnostic": "실행 중 예외 · IndexOutOfRangeException"
  },
  {
   "id": "Q81-15",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q81-15",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "foreach (char c in \"nNn\")\n    if (c == 'n')\n        Console.WriteLine(\"&\");",
   "context": "",
   "answers": [
    "&\n&"
   ],
   "accepted": [
    [
     "&\n&"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "소문자가 두 번 나타나 각각 한 줄",
   "traceSteps": [
    "소문자가 두 번 나타나 각각 한 줄"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": true
  },
  {
   "id": "Q81-16",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q81-16",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "string s = \"\";\nif (s.StartsWith(\"\"))\n    Console.Write(\"Y\");",
   "context": "",
   "answers": [
    "Y"
   ],
   "accepted": [
    [
     "Y"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "빈 접두사는 길이 0만큼 일치한다",
   "traceSteps": [
    "빈 접두사는 길이 0만큼 일치한다"
   ],
   "commonMistakes": "빈 문자열은 null과 다르다. 길이 0인 접두사도 일치할 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-17",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q81-17",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "\"가 나!\"에서 공백 첨자",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첫 한글 바로 뒤다",
   "traceSteps": [
    "첫 한글 바로 뒤다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-18",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q81-18",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "네 글자를 끝부터 읽을 때 인덱스 순서(붙여서)",
   "code": "",
   "context": "",
   "answers": [
    "3210"
   ],
   "accepted": [
    [
     "3210"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "3에서 0까지다",
   "traceSteps": [
    "3에서 0까지다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q81-19",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q81-19",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "StartsWith의 반환 형식 키워드",
   "code": "",
   "context": "",
   "answers": [
    "bool"
   ],
   "accepted": [
    [
     "bool"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "일치 여부만 준다",
   "traceSteps": [
    "일치 여부만 준다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-01",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-01",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "첫 점 위치를 얻을 메서드명 · 빈칸을 채우세요.",
   "code": "Console.Write(\"a.b.c\".___1___(\".\"));",
   "context": "",
   "answers": [
    "IndexOf"
   ],
   "accepted": [
    [
     "IndexOf"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "왼쪽 첫 점은 1이다",
   "traceSteps": [
    "왼쪽 첫 점은 1이다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-02",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-02",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "마지막 슬래시를 찾는 메서드명 · 빈칸을 채우세요.",
   "code": "Console.Write(\"a/b/c\".___1___(\"/\"));",
   "context": "",
   "answers": [
    "LastIndexOf"
   ],
   "accepted": [
    [
     "LastIndexOf"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "가장 뒤의 구분자 위치는 3이다",
   "traceSteps": [
    "가장 뒤의 구분자 위치는 3이다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-03",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-03",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "가운데 CD 추출 · 시작 위치와 길이를 쉼표로 구분해 쓰세요.",
   "code": "Console.Write(\"ABCDEF\".Substring(___1___));",
   "context": "",
   "answers": [
    "2,2"
   ],
   "accepted": [
    [
     "2,2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "C 위치 2부터 두 글자다",
   "traceSteps": [
    "C 위치 2부터 두 글자다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-04",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-04",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "두 하이픈을 모두 없앨 두 번째 문자열 리터럴 · 빈칸을 채우세요.",
   "code": "Console.Write(\"a-b-c\".Replace(\"-\", ___1___));",
   "context": "",
   "answers": [
    "\"\""
   ],
   "accepted": [
    [
     "\"\""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "빈 문자열로 교체해 abc만 남긴다",
   "traceSteps": [
    "빈 문자열로 교체해 abc만 남긴다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-05",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-05",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "분리 결과를 담는 형식, string 사용 · 빈칸을 채우세요.",
   "code": "___1___ a = \"x,y\".Split(',');\nConsole.Write(a[0]);",
   "context": "",
   "answers": [
    "string[]"
   ],
   "accepted": [
    [
     "string[]"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "여러 조각을 순서대로 저장한다",
   "traceSteps": [
    "여러 조각을 순서대로 저장한다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-06",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q82-06",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "검색 실패일 때 출력하도록 비교할 정수 · 빈칸을 채우세요.",
   "code": "if (\"red\".IndexOf(\"b\") == ___1___)\n    Console.Write(\"없음\");",
   "context": "",
   "answers": [
    "-1"
   ],
   "accepted": [
    [
     "-1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "위치 0은 성공이므로 실패는 음수다",
   "traceSteps": [
    "위치 0은 성공이므로 실패는 음수다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-07",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q82-07",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "첫 콜론 다음부터 끝까지, p 이용 · 빈칸을 채우세요.",
   "code": "string s = \"id:77\";\nint p = s.IndexOf(\":\");\nConsole.Write(s.Substring(___1___));",
   "context": "",
   "answers": [
    "p+1"
   ],
   "accepted": [
    [
     "p+1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "콜론 위치 2를 건너뛴다",
   "traceSteps": [
    "콜론 위치 2를 건너뛴다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-08",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-08",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "점으로 나눌 구분 문자 리터럴 · 빈칸을 채우세요.",
   "code": "Console.Write(\"a.b\".Split(___1___)[1]);",
   "context": "",
   "answers": [
    "'.'"
   ],
   "accepted": [
    [
     "'.'"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "점이 빠지고 b가 두 번째다",
   "traceSteps": [
    "점이 빠지고 b가 두 번째다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-09",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-09",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(\"banana\".LastIndexOf(\"ana\"));",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "1과 3에서 겹쳐 시작→뒤쪽 3",
   "traceSteps": [
    "1과 3에서 겹쳐 시작",
    "뒤쪽 3"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-10",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-10",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(\"abcd\".Substring(2));",
   "context": "",
   "answers": [
    "cd"
   ],
   "accepted": [
    [
     "cd"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "2번부터 남은 끝까지",
   "traceSteps": [
    "2번부터 남은 끝까지"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-11",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-11",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(\"a,,b,\".Split(',').Length);",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "a, 빈 조각, b, 빈 조각",
   "traceSteps": [
    "a, 빈 조각, b, 빈 조각"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-12",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q82-12",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "string s = \"aba\";\ns.Replace(\"a\", \"!\");\nConsole.Write(s);",
   "context": "",
   "answers": [
    "aba"
   ],
   "accepted": [
    [
     "aba"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "치환 결과를 버렸다",
   "traceSteps": [
    "치환 결과를 버렸다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-13",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-13",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(\"aaaaa\".Replace(\"aa\", \"x\"));",
   "context": "",
   "answers": [
    "xxa"
   ],
   "accepted": [
    [
     "xxa"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "겹치지 않는 두 쌍 치환→a 하나 남음",
   "traceSteps": [
    "겹치지 않는 두 쌍 치환",
    "a 하나 남음"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-14",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q82-14",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(\"abcd\".Substring(3, 2));",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "3에서 한 글자만 남았다",
   "traceSteps": [
    "3에서 한 글자만 남았다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "실행 중 예외",
   "finalLF": false,
   "diagnostic": "실행 중 예외 · ArgumentOutOfRangeException"
  },
  {
   "id": "Q82-15",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-15",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(\"test\".IndexOf(\"z\") + 1);",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "검색 실패 -1에 1을 더한다",
   "traceSteps": [
    "검색 실패 -1에 1을 더한다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-16",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q82-16",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "string[] a = \"13-2\".Split('-');\nConsole.Write(a[1] + a[0]);",
   "context": "",
   "answers": [
    "213"
   ],
   "accepted": [
    [
     "213"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "숫자로 변환하지 않고 2와 13 연결",
   "traceSteps": [
    "숫자로 변환하지 않고 2와 13 연결"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-17",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-17",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "\"a:b:c\"에서 마지막 콜론 뒤 조각 수",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "뒤에는 c만 있다",
   "traceSteps": [
    "뒤에는 c만 있다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-18",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-18",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "\"hihi\"에서 첫 hi와 마지막 hi 시작점의 차",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "0과 2의 차다",
   "traceSteps": [
    "0과 2의 차다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-19",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-19",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "\"book\"에서 두 o만 얻는 Substring 인수(쉼표 구분)",
   "code": "",
   "context": "",
   "answers": [
    "1,2"
   ],
   "accepted": [
    [
     "1,2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "1부터 두 글자다",
   "traceSteps": [
    "1부터 두 글자다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q82-20",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q82-20",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "\"abc\"의 마지막 뒤에서 길이 0만 추출한 결과의 길이",
   "code": "",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "시작 3에서 빈 조각은 허용된다",
   "traceSteps": [
    "시작 3에서 빈 조각은 허용된다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-01",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-01",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "양끝 공백 제거 메서드명 · 빈칸을 채우세요.",
   "code": "Console.Write(\" a b \".___1___());",
   "context": "",
   "answers": [
    "Trim"
   ],
   "accepted": [
    [
     "Trim"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "가운데 공백은 남는다",
   "traceSteps": [
    "가운데 공백은 남는다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-02",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-02",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "대문자화 메서드명 · 빈칸을 채우세요.",
   "code": "Console.Write(\"c#\".___1___());",
   "context": "",
   "answers": [
    "ToUpper"
   ],
   "accepted": [
    [
     "ToUpper"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "소문자 c만 C로 바뀐다",
   "traceSteps": [
    "소문자 c만 C로 바뀐다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-03",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-03",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "소문자로 통일할 메서드명 · 빈칸을 채우세요.",
   "code": "Console.Write(\"YES\".___1___() == \"yes\");",
   "context": "",
   "answers": [
    "ToLower"
   ],
   "accepted": [
    [
     "ToLower"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "변환한 뒤 비교하므로 참이다",
   "traceSteps": [
    "변환한 뒤 비교하므로 참이다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-04",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-04",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "포함 여부를 직접 얻는 메서드명 · 빈칸을 채우세요.",
   "code": "bool b = \"Cook\".___1___(\"oo\");",
   "context": "",
   "answers": [
    "Contains"
   ],
   "accepted": [
    [
     "Contains"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "위치가 아닌 논리값이 필요하다",
   "traceSteps": [
    "위치가 아닌 논리값이 필요하다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-05",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-05",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "같음을 판정하는 비교 결과 숫자 · 빈칸을 채우세요.",
   "code": "if (\"K\".CompareTo(\"K\") == ___1___)\n    Console.Write(1);",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "같은 문자열의 비교 결과는 0이다",
   "traceSteps": [
    "같은 문자열의 비교 결과는 0이다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-06",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q83-06",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "숫자가 아닐 때만 false로 바꿀 단항 기호 · 빈칸을 채우세요.",
   "code": "bool ok = true;\nforeach (char c in \"1x\")\n    if (___1___Char.IsDigit(c))\n        ok = false;",
   "context": "",
   "answers": [
    "!"
   ],
   "accepted": [
    [
     "!"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "x에서 검사 결과를 뒤집어 실패를 기록한다",
   "traceSteps": [
    "x에서 검사 결과를 뒤집어 실패를 기록한다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-07",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q83-07",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "영어 대문자 범위의 상한 문자 리터럴 · 빈칸을 채우세요.",
   "code": "foreach (char c in \"Az\")\n    if (c >= 'A' && c <= ___1___)\n        Console.Write(c);",
   "context": "",
   "answers": [
    "'Z'"
   ],
   "accepted": [
    [
     "'Z'"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Z까지 포함해야 대문자 26개다",
   "traceSteps": [
    "Z까지 포함해야 대문자 26개다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-08",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-08",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "일반 공백 전부 제거할 메서드명 · 빈칸을 채우세요.",
   "code": "Console.Write(\"a b c\".___1___(\" \", \"\"));",
   "context": "",
   "answers": [
    "Replace"
   ],
   "accepted": [
    [
     "Replace"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "모든 일치 지점을 빈 문자열로 바꾼다",
   "traceSteps": [
    "모든 일치 지점을 빈 문자열로 바꾼다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-09",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-09",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(\" a b \".Trim().Length);",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "a와 b 사이 공백 한 개 유지",
   "traceSteps": [
    "a와 b 사이 공백 한 개 유지"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-10",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-10",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(\"aB3\".ToUpper().ToLower());",
   "context": "",
   "answers": [
    "ab3"
   ],
   "accepted": [
    [
     "ab3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "AB3→ab3, 숫자는 그대로",
   "traceSteps": [
    "AB3",
    "ab3, 숫자는 그대로"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-11",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-11",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(\"Ab\".Contains(\"a\"));",
   "context": "",
   "answers": [
    "False"
   ],
   "accepted": [
    [
     "False"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "기본 포함 검사는 대소문자를 구별",
   "traceSteps": [
    "기본 포함 검사는 대소문자를 구별"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-12",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-12",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(\" cat \".Trim().CompareTo(\"cat\"));",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "양끝을 지우면 같은 문자열",
   "traceSteps": [
    "양끝을 지우면 같은 문자열"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-13",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q83-13",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "bool ok = true;\nforeach (char c in \"a1\")\n    ok = char.IsDigit(c);\nConsole.Write(ok);",
   "context": "",
   "answers": [
    "True"
   ],
   "accepted": [
    [
     "True"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "a에서 false→1에서 true로 덮어쓴다",
   "traceSteps": [
    "a에서 false",
    "1에서 true로 덮어쓴다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-14",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q83-14",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int n = 0;\nforeach (char c in \"8.0-3\")\n    if (Char.IsDigit(c))\n        n++;\nConsole.Write(n);",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "8,0,3만 집계",
   "traceSteps": [
    "8,0,3만 집계"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-15",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q83-15",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "string s = \"a b\";\nforeach (char c in s)\n    if (c != ' ')\n        Console.Write(c);\nConsole.Write(s.Length);",
   "context": "",
   "answers": [
    "ab3"
   ],
   "accepted": [
    [
     "ab3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "공백 출력만 건너뛰고 원본 길이는 3",
   "traceSteps": [
    "공백 출력만 건너뛰고 원본 길이는 3"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-16",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q83-16",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int a = 0, b = 0;\nforeach (char c in \"A한z!\")\n    if (c >= 'a' && c <= 'z')\n        a++;\n    else\n        b++;\nConsole.Write($\"{a},{b}\");",
   "context": "",
   "answers": [
    "1,3"
   ],
   "accepted": [
    [
     "1,3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "z만 소문자→나머지 세 글자는 b",
   "traceSteps": [
    "z만 소문자",
    "나머지 세 글자는 b"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-17",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-17",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "\"Zz7?\"에서 영어 대문자와 소문자 합계",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Z와 z만 센다",
   "traceSteps": [
    "Z와 z만 센다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-18",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-18",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "\"-17\"의 모든 문자가 숫자인가(True/False)",
   "code": "",
   "context": "",
   "answers": [
    "False"
   ],
   "accepted": [
    [
     "False",
     "false"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "부호는 숫자 문자가 아니다",
   "traceSteps": [
    "부호는 숫자 문자가 아니다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-19",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-19",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "\"  a  \"를 Trim 후 다시 Trim한 길이",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "한 번 없앤 공백은 돌아오지 않는다",
   "traceSteps": [
    "한 번 없앤 공백은 돌아오지 않는다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q83-20",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q83-20",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "두 문자열의 순서를 수치로 비교하는 인스턴스 메서드명",
   "code": "",
   "context": "",
   "answers": [
    "CompareTo"
   ],
   "accepted": [
    [
     "CompareTo"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "위치 검색과 구별한다",
   "traceSteps": [
    "위치 검색과 구별한다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-01",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q84-01",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "정수 뺄셈 결과를 그대로 받는 반환형 키워드 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static ___1___ Sub(int a, int b)\n    {\n        return a - b;\n    }\n\n    static void Main()\n    {\n        Console.Write(Sub(5, 2));\n    }\n}",
   "context": "",
   "answers": [
    "int"
   ],
   "accepted": [
    [
     "int"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정수 차 3이 호출 식의 값이다",
   "traceSteps": [
    "정수 차 3이 호출 식의 값이다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-02",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q84-02",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "선언과 맞는 호출 이름 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void CoffeeMachine(int n)\n    {\n        Console.Write(n);\n    }\n\n    static void Main()\n    {\n        ___1___(2);\n    }\n}",
   "context": "",
   "answers": [
    "CoffeeMachine"
   ],
   "accepted": [
    [
     "CoffeeMachine"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "대문자 C와 M까지 일치시킨다",
   "traceSteps": [
    "대문자 C와 M까지 일치시킨다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-03",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q84-03",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "인수 사이 기호 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int Add(int x, int y)\n    {\n        return x + y;\n    }\n\n    static void Main()\n    {\n        Console.Write(Add(1___1___ 4));\n    }\n}",
   "context": "",
   "answers": [
    ","
   ],
   "accepted": [
    [
     ","
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 정수 인수를 구분한다",
   "traceSteps": [
    "두 정수 인수를 구분한다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-04",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q84-04",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "출력 7이 될 두 정수 순서, 2와 9 각 한 번 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int Gap(int a, int b)\n    {\n        return a - b;\n    }\n\n    static void Main()\n    {\n        Console.Write(Gap(___1___));\n    }\n}",
   "context": "",
   "answers": [
    "9,2"
   ],
   "accepted": [
    [
     "9,2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첫 값에서 두 번째를 빼므로 순서가 중요하다",
   "traceSteps": [
    "첫 값에서 두 번째를 빼므로 순서가 중요하다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-05",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q84-05",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "곱셈 분기의 문자 리터럴 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int Calc(char op)\n    {\n        switch (op)\n        {\n            case ___1___:\n                return 2 * 3;\n            default:\n                return 0;\n        }\n    }\n\n    static void Main()\n    {\n        Console.Write(Calc('*'));\n    }\n}",
   "context": "",
   "answers": [
    "'*'"
   ],
   "accepted": [
    [
     "'*'"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "전달된 문자와 일치해야 6을 반환한다",
   "traceSteps": [
    "전달된 문자와 일치해야 6을 반환한다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-06",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q84-06",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "메서드 안에서 받은 수를 제곱할 식, x 사용 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int Square(int x)\n    {\n        return ___1___;\n    }\n\n    static void Main()\n    {\n        Console.Write(Square(3));\n    }\n}",
   "context": "",
   "answers": [
    "x*x"
   ],
   "accepted": [
    [
     "x*x"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "같은 인수를 두 번 곱해 9다",
   "traceSteps": [
    "같은 인수를 두 번 곱해 9다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-07",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q84-07",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "정적 Main에서 객체 없이 부를 한정자 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    ___1___ void Serve()\n    {\n        Console.Write(\"OK\");\n    }\n\n    static void Main()\n    {\n        Serve();\n    }\n}",
   "context": "Main에서 바로 호출할 수 있도록 지정하세요.",
   "answers": [
    "static"
   ],
   "accepted": [
    [
     "static"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정적 메서드는 인스턴스가 필요 없다",
   "traceSteps": [
    "정적 메서드는 인스턴스가 필요 없다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-08",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q84-08",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "몫 2를 얻을 연산자 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int Calc(int a, int b)\n    {\n        return a ___1___ b;\n    }\n\n    static void Main()\n    {\n        Console.Write(Calc(7, 3));\n    }\n}",
   "context": "",
   "answers": [
    "/"
   ],
   "accepted": [
    [
     "/"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정수 나누기의 나머지는 버린다",
   "traceSteps": [
    "정수 나누기의 나머지는 버린다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-09",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q84-09",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int F(int n)\n    {\n        Console.Write(n);\n        return n + 1;\n    }\n\n    static void Main()\n    {\n        Console.Write(F(F(1)));\n    }\n}",
   "context": "",
   "answers": [
    "123"
   ],
   "accepted": [
    [
     "123"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "안쪽 1 출력→바깥 2 출력→최종 3",
   "traceSteps": [
    "안쪽 1 출력",
    "바깥 2 출력",
    "최종 3"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-10",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q84-10",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void Cup(int x)\n    {\n        Console.Write(\"C\" + x);\n    }\n\n    static void Main()\n    {\n        Cup(2);\n        Cup(1);\n    }\n}",
   "context": "",
   "answers": [
    "C2C1"
   ],
   "accepted": [
    [
     "C2C1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 주문을 호출 순서로 처리",
   "traceSteps": [
    "두 주문을 호출 순서로 처리"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-11",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q84-11",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int Sub(int x, int y)\n    {\n        return x - y;\n    }\n\n    static void Main()\n    {\n        Console.Write(Sub(3, Sub(5, 1)));\n    }\n}",
   "context": "",
   "answers": [
    "-1"
   ],
   "accepted": [
    [
     "-1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "안쪽 차 4→3에서 4를 뺀다",
   "traceSteps": [
    "안쪽 차 4",
    "3에서 4를 뺀다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-12",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q84-12",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F()\n    {\n        Console.Write(5);\n    }\n\n    static void Main()\n    {\n        Console.Write(\"A\");\n    }\n}",
   "context": "",
   "answers": [
    "A"
   ],
   "accepted": [
    [
     "A"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "F를 부르지 않았다",
   "traceSteps": [
    "F를 부르지 않았다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-13",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q84-13",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int Pick(int x)\n    {\n        switch (x)\n        {\n            case 1:\n                return 5;\n            default:\n                return 9;\n        }\n    }\n\n    static void Main()\n    {\n        Console.Write(Pick(0));\n    }\n}",
   "context": "",
   "answers": [
    "9"
   ],
   "accepted": [
    [
     "9"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "1과 불일치해 기본 분기",
   "traceSteps": [
    "1과 불일치해 기본 분기"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-14",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q84-14",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int A()\n    {\n        Console.Write(\"a\");\n        return 2;\n    }\n\n    static int B()\n    {\n        Console.Write(\"b\");\n        return 4;\n    }\n\n    static void Main()\n    {\n        Console.Write(A() + B());\n    }\n}",
   "context": "",
   "answers": [
    "ab6"
   ],
   "accepted": [
    [
     "ab6"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "왼쪽 호출 a→오른쪽 b→합 6",
   "traceSteps": [
    "왼쪽 호출 a",
    "오른쪽 b",
    "합 6"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-15",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q84-15",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void Run(int x)\n    {\n        Console.Write(x);\n    }\n\n    static void Main()\n    {\n        run(3);\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "소문자 이름에 대응하는 선언 없음",
   "traceSteps": [
    "소문자 이름에 대응하는 선언 없음"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0103"
  },
  {
   "id": "Q84-16",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q84-16",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int D(int n)\n    {\n        return n / 2;\n    }\n\n    static void Main()\n    {\n        Console.Write(D(5) * 2);\n    }\n}",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정수 몫 2를 두 배로 만든다",
   "traceSteps": [
    "정수 몫 2를 두 배로 만든다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-17",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q84-17",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "coffee machine을 강의의 파스칼 표기법으로 연결",
   "code": "",
   "context": "",
   "answers": [
    "CoffeeMachine"
   ],
   "accepted": [
    [
     "CoffeeMachine"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "각 단어 첫 글자를 대문자로 쓴다",
   "traceSteps": [
    "각 단어 첫 글자를 대문자로 쓴다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-18",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q84-18",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "F(F(2))에서 F 호출 횟수",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "안과 밖이 한 번씩이다",
   "traceSteps": [
    "안과 밖이 한 번씩이다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-19",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q84-19",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "Calc(int x,char op,int y)의 둘째 매개 변수 형식",
   "code": "",
   "context": "",
   "answers": [
    "char"
   ],
   "accepted": [
    [
     "char"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "순서상 연산 문자다",
   "traceSteps": [
    "순서상 연산 문자다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q84-20",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q84-20",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "switch에서 일치하는 case가 없을 때 쓰는 레이블 키워드",
   "code": "",
   "context": "",
   "answers": [
    "default"
   ],
   "accepted": [
    [
     "default"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "선택되지 않은 주문을 처리한다",
   "traceSteps": [
    "선택되지 않은 주문을 처리한다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-01",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-01",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "지역 변수에 가려진 정적 x 앞의 클래스명 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int x = 5;\n    static void Main()\n    {\n        int x = 2;\n        Console.Write(___1___.x);\n    }\n}",
   "context": "",
   "answers": [
    "Program"
   ],
   "accepted": [
    [
     "Program"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "현재 Main의 소속 형식으로 한정한다",
   "traceSteps": [
    "현재 Main의 소속 형식으로 한정한다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-02",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-02",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "인스턴스 없이 공유할 필드 한정자 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    ___1___ int count;\n    static void Hit()\n    {\n        count++;\n    }\n\n    static void Main()\n    {\n        Hit();\n        Console.Write(count);\n    }\n}",
   "context": "",
   "answers": [
    "static"
   ],
   "accepted": [
    [
     "static"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정적 메서드 둘이 같은 count를 사용한다",
   "traceSteps": [
    "정적 메서드 둘이 같은 count를 사용한다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-03",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-03",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "지역 변수 선언의 정수 키워드 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int n = 5;\n    static void Main()\n    {\n        ___1___ n = 1;\n        Console.Write(n);\n    }\n}",
   "context": "",
   "answers": [
    "int"
   ],
   "accepted": [
    [
     "int"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "안쪽에 새 정수를 만들면 필드가 가려진다",
   "traceSteps": [
    "안쪽에 새 정수를 만들면 필드가 가려진다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-04",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-04",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "호출마다 1부터 셀 지역 초기값 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void F()\n    {\n        int n = ___1___;\n        Console.Write(++n);\n    }\n\n    static void Main()\n    {\n        F();\n        F();\n    }\n}",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "매번 0에서 시작해 전위 증가한다",
   "traceSteps": [
    "매번 0에서 시작해 전위 증가한다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-05",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-05",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "공유 필드에 3을 누적하는 복합 기호 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int x = 2;\n    static void Add()\n    {\n        x ___1___ 3;\n    }\n\n    static void Main()\n    {\n        Add();\n        Add();\n        Console.Write(x);\n    }\n}",
   "context": "",
   "answers": [
    "+="
   ],
   "accepted": [
    [
     "+="
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "필드가 2에서 5, 8로 변한다",
   "traceSteps": [
    "필드가 2에서 5, 8로 변한다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-06",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-06",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "Main 지역 n을 다른 메서드에 전달할 인수 변수 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void Print(int x)\n    {\n        Console.Write(x);\n    }\n\n    static void Main()\n    {\n        int n = 7;\n        Print(___1___);\n    }\n}",
   "context": "",
   "answers": [
    "n"
   ],
   "accepted": [
    [
     "n"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "다른 블록은 n을 이름으로 볼 수 없어 값으로 보낸다",
   "traceSteps": [
    "다른 블록은 n을 이름으로 볼 수 없어 값으로 보낸다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-07",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-07",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "매개 변수 대신 필드를 반환할 한정식 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int x = 8;\n    static int Get(int x)\n    {\n        return ___1___;\n    }\n\n    static void Main()\n    {\n        Console.Write(Get(1));\n    }\n}",
   "context": "",
   "answers": [
    "Program.x"
   ],
   "accepted": [
    [
     "Program.x"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "한정하지 않으면 매개 변수 1이 선택된다",
   "traceSteps": [
    "한정하지 않으면 매개 변수 1이 선택된다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-08",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-08",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "지역 복사본을 필드에 반영할 대입 왼쪽, 클래스명 포함 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int n = 0;\n    static void Main()\n    {\n        int n = 5;\n        ___1___ = n;\n    }\n}",
   "context": "",
   "answers": [
    "Program.n"
   ],
   "accepted": [
    [
     "Program.n"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "왼쪽은 공유 저장소이고 오른쪽은 지역 값이다",
   "traceSteps": [
    "왼쪽은 공유 저장소이고 오른쪽은 지역 값이다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-09",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-09",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int n;\n    static void F()\n    {\n        Console.Write(++n);\n    }\n\n    static void Main()\n    {\n        F();\n        F();\n    }\n}",
   "context": "",
   "answers": [
    "12"
   ],
   "accepted": [
    [
     "12"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "기본 0→1→2로 유지",
   "traceSteps": [
    "기본 0",
    "1",
    "2로 유지"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-10",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-10",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int x = 1;\n    static void F(int x)\n    {\n        x = 8;\n    }\n\n    static void Main()\n    {\n        F(x);\n        Console.Write(x);\n    }\n}",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "매개 변수에만 대입",
   "traceSteps": [
    "매개 변수에만 대입"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-11",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q85-11",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F()\n    {\n        int k = 3;\n    }\n\n    static void Main()\n    {\n        F();\n        Console.Write(k);\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "k의 유효 범위는 F 내부",
   "traceSteps": [
    "k의 유효 범위는 F 내부"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0103"
  },
  {
   "id": "Q85-12",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-12",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int n = 3;\n    static void F()\n    {\n        n++;\n    }\n\n    static void Main()\n    {\n        int n = 6;\n        F();\n        Console.Write(n + Program.n);\n    }\n}",
   "context": "",
   "answers": [
    "10"
   ],
   "accepted": [
    [
     "10"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "지역 6은 그대로, 필드 4",
   "traceSteps": [
    "지역 6은 그대로, 필드 4"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-13",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-13",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F()\n    {\n        int t = 0;\n        Console.Write(t++);\n    }\n\n    static void Main()\n    {\n        for (int i = 0; i < 3; i++)\n            F();\n    }\n}",
   "context": "",
   "answers": [
    "000"
   ],
   "accepted": [
    [
     "000"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "호출마다 t를 만들고 증가 전 출력",
   "traceSteps": [
    "호출마다 t를 만들고 증가 전 출력"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-14",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-14",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int a = 1;\n    static int F()\n    {\n        return a++;\n    }\n\n    static void Main()\n    {\n        Console.Write(F() + F());\n        Console.Write(a);\n    }\n}",
   "context": "",
   "answers": [
    "33"
   ],
   "accepted": [
    [
     "33"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "1과 2의 합→필드 3",
   "traceSteps": [
    "1과 2의 합",
    "필드 3"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-15",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q85-15",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int x = 4;\n    static void Main()\n    {\n        if (true)\n        {\n            int x = 2;\n            Console.Write(x);\n        }\n\n        Console.Write(x);\n    }\n}",
   "context": "",
   "answers": [
    "24"
   ],
   "accepted": [
    [
     "24"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "블록 안 2→블록 밖 필드 4",
   "traceSteps": [
    "블록 안 2",
    "블록 밖 필드 4"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-16",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q85-16",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int n = 6;\n    static void Main()\n    {\n        int n;\n        Console.Write(n);\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "지역 이름이 필드를 가렸고 초기화되지 않았다",
   "traceSteps": [
    "지역 이름이 필드를 가렸고 초기화되지 않았다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0165"
  },
  {
   "id": "Q85-17",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q85-17",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "클래스 최상위에서 선언된 static int의 기본값",
   "code": "",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "필드는 자동 초기화된다",
   "traceSteps": [
    "필드는 자동 초기화된다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-18",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q85-18",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "한 메서드 안에서만 유효한 변수의 명칭(한글)",
   "code": "",
   "context": "",
   "answers": [
    "지역 변수"
   ],
   "accepted": [
    [
     "지역 변수",
     "지역변수"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "블록을 벗어나면 이름을 쓸 수 없다",
   "traceSteps": [
    "블록을 벗어나면 이름을 쓸 수 없다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q85-19",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q85-19",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "매개 변수와 필드 이름이 같을 때 단순 이름으로 우선 읽는 쪽(필드/매개 변수)",
   "code": "",
   "context": "",
   "answers": [
    "매개 변수"
   ],
   "accepted": [
    [
     "매개 변수",
     "매개변수"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "가까운 선언을 따른다",
   "traceSteps": [
    "가까운 선언을 따른다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-01",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-01",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "값 없이 출력만 하는 반환형 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static ___1___ Show()\n    {\n        Console.Write(\"ok\");\n    }\n\n    static void Main()\n    {\n        Show();\n    }\n}",
   "context": "",
   "answers": [
    "void"
   ],
   "accepted": [
    [
     "void"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "출력 자체는 호출 결과값이 아니다",
   "traceSteps": [
    "출력 자체는 호출 결과값이 아니다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-02",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-02",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "합을 호출자로 보낼 예약어 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int Sum()\n    {\n        ___1___ 3 + 4;\n    }\n\n    static void Main()\n    {\n        int x = Sum();\n        Console.Write(x);\n    }\n}",
   "context": "",
   "answers": [
    "return"
   ],
   "accepted": [
    [
     "return"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "7을 호출 식으로 돌려준다",
   "traceSteps": [
    "7을 호출 식으로 돌려준다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-03",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-03",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "두 정수를 배열로 반환할 형식, int 사용 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static ___1___ Dice()\n    {\n        return new int[]\n        {\n            2,\n            6\n        };\n    }\n\n    static void Main()\n    {\n        Console.Write(Dice().Length);\n    }\n}",
   "context": "",
   "answers": [
    "int[]"
   ],
   "accepted": [
    [
     "int[]"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 값을 담은 배열 하나를 돌려준다",
   "traceSteps": [
    "두 값을 담은 배열 하나를 돌려준다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-04",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-04",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "void에서 음수면 즉시 종료할 예약어 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void Print(int x)\n    {\n        if (x < 0)\n            ___1___;\n        Console.Write(x);\n    }\n\n    static void Main()\n    {\n        Print(-2);\n    }\n}",
   "context": "",
   "answers": [
    "return"
   ],
   "accepted": [
    [
     "return"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "출력 전에 호출자에게 복귀한다",
   "traceSteps": [
    "출력 전에 호출자에게 복귀한다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-05",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-05",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "실수 리터럴 3.14를 그대로 반환할 기본 형식 키워드 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static ___1___ Pi()\n    {\n        return 3.14;\n    }\n\n    static void Main()\n    {\n        Console.Write(Pi());\n    }\n}",
   "context": "",
   "answers": [
    "double"
   ],
   "accepted": [
    [
     "double"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "접미사가 없는 소수 리터럴은 double이다",
   "traceSteps": [
    "접미사가 없는 소수 리터럴은 double이다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-06",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-06",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "불리언 결과를 받을 형식 키워드 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static bool Even(int n)\n    {\n        return n % 2 == 0;\n    }\n\n    static void Main()\n    {\n        ___1___ ok = Even(4);\n        Console.Write(ok);\n    }\n}",
   "context": "",
   "answers": [
    "bool"
   ],
   "accepted": [
    [
     "bool"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "비교식은 참 또는 거짓이다",
   "traceSteps": [
    "비교식은 참 또는 거짓이다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-07",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-07",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "배열 반환식에서 명시적 배열 생성 예약어 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int[] F()\n    {\n        return ___1___ int[]\n        {\n            9\n        };\n    }\n\n    static void Main()\n    {\n        Console.Write(F()[0]);\n    }\n}",
   "context": "",
   "answers": [
    "new"
   ],
   "accepted": [
    [
     "new"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "반환 위치에 배열 생성식을 놓는다",
   "traceSteps": [
    "반환 위치에 배열 생성식을 놓는다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-08",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-08",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "두 번째 주사위 값의 첨자 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int[] Roll()\n    {\n        return new int[]\n        {\n            6,\n            4\n        };\n    }\n\n    static void Main()\n    {\n        Console.Write(Roll()[___1___]);\n    }\n}",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 눈 중 뒤쪽은 1번이다",
   "traceSteps": [
    "두 눈 중 뒤쪽은 1번이다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-09",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-09",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int F()\n    {\n        return 7;\n    }\n\n    static void Main()\n    {\n        F();\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "7을 돌려줘도 출력하지 않는다",
   "traceSteps": [
    "7을 돌려줘도 출력하지 않는다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "무출력",
   "finalLF": false
  },
  {
   "id": "Q86-10",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q86-10",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F()\n    {\n        Console.Write(7);\n    }\n\n    static void Main()\n    {\n        int n = F();\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "void 호출에 대입할 값이 없다",
   "traceSteps": [
    "void 호출에 대입할 값이 없다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0029"
  },
  {
   "id": "Q86-11",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q86-11",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int F(bool b)\n    {\n        if (b)\n            return 3;\n    }\n\n    static void Main()\n    {\n        Console.Write(F(true));\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "false 경로의 반환 누락",
   "traceSteps": [
    "false 경로의 반환 누락"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0161"
  },
  {
   "id": "Q86-12",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-12",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static double F()\n    {\n        int n = 7;\n        return n;\n    }\n\n    static void Main()\n    {\n        Console.Write(F() / 2);\n    }\n}",
   "context": "",
   "answers": [
    "3.5"
   ],
   "accepted": [
    [
     "3.5"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "7이 double로 변환된 후 나눔",
   "traceSteps": [
    "7이 double로 변환된 후 나눔"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-13",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-13",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int F()\n    {\n        Console.Write(1);\n        return 4;\n    }\n\n    static void Main()\n    {\n        int a = F();\n        Console.Write(a + 1);\n    }\n}",
   "context": "",
   "answers": [
    "15"
   ],
   "accepted": [
    [
     "15"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "먼저 1을 쓰고 4 반환→5 출력",
   "traceSteps": [
    "먼저 1을 쓰고 4 반환",
    "5 출력"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-14",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-14",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int[] F()\n    {\n        return new int[]\n        {\n            1,\n            2\n        };\n    }\n\n    static void Main()\n    {\n        int[] a = F();\n        a[0] = 8;\n        Console.Write(F()[0]);\n    }\n}",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "다시 호출하면 새 배열 생성",
   "traceSteps": [
    "다시 호출하면 새 배열 생성"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-15",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-15",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F()\n    {\n        Console.Write(\"X\");\n        return;\n        Console.Write(\"Y\");\n    }\n\n    static void Main()\n    {\n        F();\n        Console.Write(\"Z\");\n    }\n}",
   "context": "",
   "answers": [
    "XZ"
   ],
   "accepted": [
    [
     "XZ"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Y를 건너뛰고 호출자 Z",
   "traceSteps": [
    "Y를 건너뛰고 호출자 Z"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-16",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q86-16",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int F(int x)\n    {\n        if (x < 0)\n            return -x;\n        return x;\n    }\n\n    static void Main()\n    {\n        Console.Write(F(-3) + F(2));\n    }\n}",
   "context": "",
   "answers": [
    "5"
   ],
   "accepted": [
    [
     "5"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "음수 경로 3과 양수 경로 2",
   "traceSteps": [
    "음수 경로 3과 양수 경로 2"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-17",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q86-17",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "int[] 한 개에 4개를 담아 반환할 때 반환되는 배열 수",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "요소 수와 반환 객체 수는 다르다",
   "traceSteps": [
    "요소 수와 반환 객체 수는 다르다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-18",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q86-18",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "void F()에서 잘못된 return 1; 중 삭제할 토큰",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "값을 제거하고 복귀만 한다",
   "traceSteps": [
    "값을 제거하고 복귀만 한다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-19",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q86-19",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "주사위 1~6을 위해 Next(1,n)의 정수 n 값",
   "code": "",
   "context": "",
   "answers": [
    "7"
   ],
   "accepted": [
    [
     "7"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "상한은 제외된다",
   "traceSteps": [
    "상한은 제외된다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q86-20",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q86-20",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "int가 double 반환형으로 자동 변환되는가(예/아니오)",
   "code": "",
   "context": "",
   "answers": [
    "예"
   ],
   "accepted": [
    [
     "예"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "묵시적 숫자 변환이 있다",
   "traceSteps": [
    "묵시적 숫자 변환이 있다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-01",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q87-01",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "원본도 바꿀 매개 변수 한정자 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void F(___1___ int a)\n    {\n        a = 9;\n    }\n\n    static void Main()\n    {\n        int x = 2;\n        F(ref x);\n        Console.Write(x);\n    }\n}",
   "context": "",
   "answers": [
    "ref"
   ],
   "accepted": [
    [
     "ref"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "호출자의 x를 별칭으로 받는다",
   "traceSteps": [
    "호출자의 x를 별칭으로 받는다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-02",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q87-02",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "두 문자를 교환할 때 보존할 첫 변수명 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void Swap(ref char a, ref char b)\n    {\n        char t = ___1___;\n        a = b;\n        b = t;\n    }\n\n    static void Main()\n    {\n        char x = 'A', y = 'B';\n        Swap(ref x, ref y);\n        Console.Write(y);\n    }\n}",
   "context": "",
   "answers": [
    "a"
   ],
   "accepted": [
    [
     "a"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "a를 덮어쓰기 전에 옛 A를 보관한다",
   "traceSteps": [
    "a를 덮어쓰기 전에 옛 A를 보관한다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-03",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q87-03",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "배열 요소를 바꿀 매개 변수 형식, int 사용 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void Fill(___1___ a)\n    {\n        a[0] = 6;\n    }\n\n    static void Main()\n    {\n        int[] p =\n        {\n            0\n        };\n        Fill(p);\n        Console.Write(p[0]);\n    }\n}",
   "context": "",
   "answers": [
    "int[]"
   ],
   "accepted": [
    [
     "int[]"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "배열 참조의 복사만으로 같은 칸에 쓴다",
   "traceSteps": [
    "배열 참조의 복사만으로 같은 칸에 쓴다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-04",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q87-04",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "중복이면 다음 반복으로 넘길 예약어 · 빈칸을 채우세요.",
   "code": "int last = 3;\nforeach (int n in new int[]\n{\n    3,\n    5\n}\n\n)\n{\n    if (n == last)\n        ___1___;\n    Console.Write(n);\n}",
   "context": "",
   "answers": [
    "continue"
   ],
   "accepted": [
    [
     "continue"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "3은 건너뛰고 5만 출력한다",
   "traceSteps": [
    "3은 건너뛰고 5만 출력한다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-05",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q87-05",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "1부터 45까지 허용할 배타적 상한 숫자 · 빈칸을 채우세요.",
   "code": "Random r = new Random(1);\nint n = r.Next(1, ___1___);\nConsole.Write(n <= 45);",
   "context": "",
   "answers": [
    "46"
   ],
   "accepted": [
    [
     "46"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "45까지 포함하려면 46을 제외 경계로 둔다",
   "traceSteps": [
    "45까지 포함하려면 46을 제외 경계로 둔다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-06",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q87-06",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "같은 번호인지 검사할 연산자 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    2,\n    4\n};\nforeach (int x in a)\n    if (x ___1___ 4)\n        Console.Write(\"중복\");",
   "context": "",
   "answers": [
    "=="
   ],
   "accepted": [
    [
     "=="
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "대입 없이 값이 같은지 확인한다",
   "traceSteps": [
    "대입 없이 값이 같은지 확인한다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-07",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q87-07",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "작은 번호부터 정렬할 Array 메서드명 · 빈칸을 채우세요.",
   "code": "int[] a =\n{\n    7,\n    3,\n    5\n};\nArray.___1___(a);\nConsole.Write(a[0]);",
   "context": "",
   "answers": [
    "Sort"
   ],
   "accepted": [
    [
     "Sort"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정렬 후 가장 작은 3이 첫 칸이다",
   "traceSteps": [
    "정렬 후 가장 작은 3이 첫 칸이다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-08",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q87-08",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "호출자 배열 자체를 교체하는 호출 인수 전체 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void Reset(ref int[] a)\n    {\n        a = new int[0];\n    }\n\n    static void Main()\n    {\n        int[] p =\n        {\n            3\n        };\n        Reset(___1___);\n        Console.Write(p.Length);\n    }\n}",
   "context": "변수 선언 없이 호출부만 완성합니다.",
   "answers": [
    "ref p"
   ],
   "accepted": [
    [
     "ref p"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "변수 p 자체를 넘겨 빈 배열로 바꾼다",
   "traceSteps": [
    "변수 p 자체를 넘겨 빈 배열로 바꾼다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-09",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q87-09",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F(int a)\n    {\n        Console.Write(++a);\n    }\n\n    static void Main()\n    {\n        int n = 4;\n        F(n);\n        Console.Write(n);\n    }\n}",
   "context": "",
   "answers": [
    "54"
   ],
   "accepted": [
    [
     "54"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "복사본 5→원본 4",
   "traceSteps": [
    "복사본 5",
    "원본 4"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-10",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q87-10",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F(ref int a, ref int b)\n    {\n        a++;\n        b *= 2;\n    }\n\n    static void Main()\n    {\n        int x = 2;\n        F(ref x, ref x);\n        Console.Write(x);\n    }\n}",
   "context": "",
   "answers": [
    "6"
   ],
   "accepted": [
    [
     "6"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "같은 변수에 3을 쓴 뒤 두 배",
   "traceSteps": [
    "같은 변수에 3을 쓴 뒤 두 배"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-11",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q87-11",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F(int[] a)\n    {\n        a[0]++;\n        a = new int[]\n        {\n            9\n        };\n    }\n\n    static void Main()\n    {\n        int[] x =\n        {\n            3\n        };\n        F(x);\n        Console.Write(x[0]);\n    }\n}",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "공유 칸 4→지역 참조만 교체",
   "traceSteps": [
    "공유 칸 4",
    "지역 참조만 교체"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-12",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q87-12",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F(ref int n)\n    {\n        n = 2;\n    }\n\n    static void Main()\n    {\n        int x = 0;\n        F(x);\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "호출에 ref 누락",
   "traceSteps": [
    "호출에 ref 누락"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS1620"
  },
  {
   "id": "Q87-13",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q87-13",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F(ref int n)\n    {\n        n++;\n    }\n\n    static void Main()\n    {\n        F(ref 3);\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "리터럴은 변경할 변수가 아니다",
   "traceSteps": [
    "리터럴은 변경할 변수가 아니다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS1510"
  },
  {
   "id": "Q87-14",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q87-14",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F(char a, char b)\n    {\n        char t = a;\n        a = b;\n        b = t;\n        Console.Write(a);\n    }\n\n    static void Main()\n    {\n        char x = 'C', y = 'D';\n        F(x, y);\n        Console.Write(x);\n    }\n}",
   "context": "",
   "answers": [
    "DC"
   ],
   "accepted": [
    [
     "DC"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "복사본만 교환해 D→원본 C",
   "traceSteps": [
    "복사본만 교환해 D",
    "원본 C"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-15",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q87-15",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a =\n{\n    3,\n    1,\n    3\n};\nArray.Sort(a);\nforeach (int n in a)\n    Console.Write(n);",
   "context": "",
   "answers": [
    "133"
   ],
   "accepted": [
    [
     "133"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정렬은 중복을 제거하지 않는다",
   "traceSteps": [
    "정렬은 중복을 제거하지 않는다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-16",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q87-16",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int[] a = new int[3];\nint i = 0;\nforeach (int n in new int[]\n{\n    2,\n    2,\n    1\n}\n\n)\n{\n    bool seen = false;\n    foreach (int v in a)\n        if (v == n)\n            seen = true;\n    if (!seen)\n        a[i++] = n;\n}\n\nConsole.Write(i);",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첫 2 저장→두 번째 2 무시→1 저장",
   "traceSteps": [
    "첫 2 저장",
    "두 번째 2 무시",
    "1 저장"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-17",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q87-17",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "Next(1,45)가 낼 수 있는 최댓값",
   "code": "",
   "context": "",
   "answers": [
    "44"
   ],
   "accepted": [
    [
     "44"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "45 미포함이다",
   "traceSteps": [
    "45 미포함이다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-18",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q87-18",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "중복 없는 여섯 번호를 0부터 순서대로 넣을 때 여섯 번째 첨자",
   "code": "",
   "context": "",
   "answers": [
    "5"
   ],
   "accepted": [
    [
     "5"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "저장 전에 다섯 칸이 찼다",
   "traceSteps": [
    "저장 전에 다섯 칸이 찼다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-19",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q87-19",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "ref로 넘길 int 지역 변수는 호출 전 초기화가 필요한가(예/아니오)",
   "code": "",
   "context": "",
   "answers": [
    "예"
   ],
   "accepted": [
    [
     "예"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "메서드가 먼저 읽을 수도 있다",
   "traceSteps": [
    "메서드가 먼저 읽을 수도 있다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q87-20",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q87-20",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "문자 X와 Z를 참조로 두 번 교환한 뒤 첫 문자",
   "code": "",
   "context": "",
   "answers": [
    "X"
   ],
   "accepted": [
    [
     "X"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 번째 교환에서 복원된다",
   "traceSteps": [
    "두 번째 교환에서 복원된다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-01",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q91-01",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "폼의 제목 표시줄에 보일 문자열 속성명을 적으세요.",
   "code": "Form f = new Form();\nf.___1___ = \"시험\";",
   "context": "",
   "answers": [
    "Text"
   ],
   "accepted": [
    [
     "Text"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "제목 표시줄에 보이는 문자열이다",
   "traceSteps": [
    "제목 표시줄에 보이는 문자열이다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-02",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q91-02",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "버튼의 코드 식별용 이름 속성명 · 빈칸을 채우세요.",
   "code": "Button b = new Button();\nb.___1___ = \"btnOK\";",
   "context": "",
   "answers": [
    "Name"
   ],
   "accepted": [
    [
     "Name"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "표시 문구와 분리해 이름을 둔다",
   "traceSteps": [
    "표시 문구와 분리해 이름을 둔다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-03",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q91-03",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "배경을 파랗게 할 속성명 · 빈칸을 채우세요.",
   "code": "Button b = new Button();\nb.___1___ = Color.Blue;",
   "context": "",
   "answers": [
    "BackColor"
   ],
   "accepted": [
    [
     "BackColor"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "글자 뒤 영역에 적용한다",
   "traceSteps": [
    "글자 뒤 영역에 적용한다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-04",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q91-04",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "글자색 속성명 · 빈칸을 채우세요.",
   "code": "Label l = new Label();\nl.___1___ = Color.Red;",
   "context": "",
   "answers": [
    "ForeColor"
   ],
   "accepted": [
    [
     "ForeColor"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "전경의 문자 색이 바뀐다",
   "traceSteps": [
    "전경의 문자 색이 바뀐다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-05",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q91-05",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "좌상단 위치 속성명 · 빈칸을 채우세요.",
   "code": "Button b = new Button();\nb.___1___ = new Point(5, 8);",
   "context": "",
   "answers": [
    "Location"
   ],
   "accepted": [
    [
     "Location"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "부모 기준 좌표를 지정한다",
   "traceSteps": [
    "부모 기준 좌표를 지정한다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-06",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q91-06",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "크기 지정 속성명 · 빈칸을 채우세요.",
   "code": "Button b = new Button();\nb.___1___ = new Size(90, 40);",
   "context": "",
   "answers": [
    "Size"
   ],
   "accepted": [
    [
     "Size"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "너비와 높이를 한 쌍으로 준다",
   "traceSteps": [
    "너비와 높이를 한 쌍으로 준다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-07",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q91-07",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "폼 최초 표시 준비 이벤트명 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void Ready(object s, EventArgs e)\n    {\n    }\n\n    static void Main()\n    {\n        Form f = new Form();\n        f.___1___ += Ready;\n    }\n}",
   "context": "",
   "answers": [
    "Load"
   ],
   "accepted": [
    [
     "Load"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "폼을 표시할 때 호출할 처리기를 연결한다",
   "traceSteps": [
    "폼을 표시할 때 호출할 처리기를 연결한다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-08",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q91-08",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "버튼 기본 이벤트명 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void Go(object s, EventArgs e)\n    {\n    }\n\n    static void Main()\n    {\n        Button b = new Button();\n        b.___1___ += Go;\n    }\n}",
   "context": "",
   "answers": [
    "Click"
   ],
   "accepted": [
    [
     "Click"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "설계 화면의 버튼 더블클릭으로 연결하는 이벤트다",
   "traceSteps": [
    "설계 화면의 버튼 더블클릭으로 연결하는 이벤트다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-09",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q91-09",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Form f = new Form();\nf.Text = \"A\";\nf.Text = \"B\";\nConsole.Write(f.Text);",
   "context": "",
   "answers": [
    "B"
   ],
   "accepted": [
    [
     "B"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "마지막 대입이 제목을 덮는다",
   "traceSteps": [
    "마지막 대입이 제목을 덮는다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-10",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q91-10",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Button b = new Button();\nb.Name = \"save\";\nb.Text = \"저장\";\nConsole.Write(b.Name + b.Text);",
   "context": "",
   "answers": [
    "save저장"
   ],
   "accepted": [
    [
     "save저장"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "식별명과 문구를 차례로 연결",
   "traceSteps": [
    "식별명과 문구를 차례로 연결"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-11",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q91-11",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Button b = new Button();\nb.Location = new Point(8, 12);\nConsole.Write(b.Left + b.Top);",
   "context": "",
   "answers": [
    "20"
   ],
   "accepted": [
    [
     "20"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "가로 8에 세로 12를 더한다",
   "traceSteps": [
    "가로 8에 세로 12를 더한다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-12",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q91-12",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Button b = new Button();\nb.Size = new Size(80, 35);\nb.Width += 5;\nConsole.Write(b.Height);",
   "context": "",
   "answers": [
    "35"
   ],
   "accepted": [
    [
     "35"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "너비만 변경된다",
   "traceSteps": [
    "너비만 변경된다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-13",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q91-13",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Button b = new Button();\nb.BackColor = Color.Red;\nb.ForeColor = Color.Blue;\nConsole.Write(b.ForeColor == Color.Red);",
   "context": "",
   "answers": [
    "False"
   ],
   "accepted": [
    [
     "False"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "빨강은 배경이다",
   "traceSteps": [
    "빨강은 배경이다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-14",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q91-14",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void Go(object s, EventArgs e)\n    {\n        Console.Write(\"G\");\n    }\n\n    static void Main()\n    {\n        Button b = new Button();\n        b.Click += Go;\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "등록만 하고 클릭하지 않았다",
   "traceSteps": [
    "등록만 하고 클릭하지 않았다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "무출력",
   "finalLF": false
  },
  {
   "id": "Q91-15",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q91-15",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void Set(object s, EventArgs e)\n    {\n        ((Button)s).Text += \"!\";\n    }\n\n    static void Main()\n    {\n        Button b = new Button();\n        b.Text = \"Go\";\n        Set(b, EventArgs.Empty);\n        Console.Write(b.Text);\n    }\n}",
   "context": "",
   "answers": [
    "Go!"
   ],
   "accepted": [
    [
     "Go!"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "직접 호출에서 sender가 가리키는 버튼을 수정",
   "traceSteps": [
    "직접 호출에서 sender가 가리키는 버튼을 수정"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-16",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q91-16",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Button b = new Button();\nb.text = \"A\";",
   "context": "멤버 이름의 대소문자를 확인하세요.",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Text 첫 글자의 대소문자가 다르다",
   "traceSteps": [
    "Text 첫 글자의 대소문자가 다르다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS1061"
  },
  {
   "id": "Q91-17",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q91-17",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "강의에서 디버깅 없이 시작하는 단축키(공백 없이)",
   "code": "",
   "context": "",
   "answers": [
    "Ctrl+F5"
   ],
   "accepted": [
    [
     "Ctrl+F5"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "F5만 누르는 실행과 다르다",
   "traceSteps": [
    "F5만 누르는 실행과 다르다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-18",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q91-18",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "Button의 글꼴 지정 속성명",
   "code": "",
   "context": "",
   "answers": [
    "Font"
   ],
   "accepted": [
    [
     "Font"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "색상과 별개로 글꼴을 지정한다",
   "traceSteps": [
    "색상과 별개로 글꼴을 지정한다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-19",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q91-19",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "폼 코드 생성자에서 디자이너 초기화를 부르는 메서드명",
   "code": "",
   "context": "",
   "answers": [
    "InitializeComponent"
   ],
   "accepted": [
    [
     "InitializeComponent"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "배치와 설정을 초기화한다",
   "traceSteps": [
    "배치와 설정을 초기화한다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q91-20",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q91-20",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "디자이너 기본 규칙에서 이름이 send인 버튼의 Click 처리기명",
   "code": "",
   "context": "",
   "answers": [
    "send_Click"
   ],
   "accepted": [
    [
     "send_Click"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "이름과 이벤트를 밑줄로 연결한다",
   "traceSteps": [
    "이름과 이벤트를 밑줄로 연결한다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-01",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q92-01",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "텍스트 입력 컨트롤 형식명(일반 한 줄) · 빈칸을 채우세요.",
   "code": "___1___ t = new TextBox();\nt.Text = \"id\";",
   "context": "",
   "answers": [
    "TextBox"
   ],
   "accepted": [
    [
     "TextBox"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "입력란 내용을 Text에서 읽는다",
   "traceSteps": [
    "입력란 내용을 Text에서 읽는다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-02",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q92-02",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "하나라도 빈 경우 검사할 조건부 OR 연산자 두 글자를 적으세요.",
   "code": "string id = \"\", pw = \"p\";\nif (id == \"\" ___1___ pw == \"\")\n    Console.Write(\"입력\");",
   "context": "",
   "answers": [
    "||"
   ],
   "accepted": [
    [
     "||"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "왼쪽만 참이어도 안내한다",
   "traceSteps": [
    "왼쪽만 참이어도 안내한다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-03",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q92-03",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "둘 다 맞아야 성공하도록 조건부 AND 연산자 두 글자를 적으세요.",
   "code": "string id = \"a\", pw = \"b\";\nif (id == \"a\" ___1___ pw == \"b\")\n    Console.Write(\"성공\");",
   "context": "",
   "answers": [
    "&&"
   ],
   "accepted": [
    [
     "&&"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 비교를 동시에 만족해야 한다",
   "traceSteps": [
    "두 비교를 동시에 만족해야 한다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-04",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q92-04",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "체크 여부 속성명 · 빈칸을 채우세요.",
   "code": "CheckBox c = new CheckBox();\nc.___1___ = true;",
   "context": "",
   "answers": [
    "Checked"
   ],
   "accepted": [
    [
     "Checked"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "선택 상태를 논리값으로 기록한다",
   "traceSteps": [
    "선택 상태를 논리값으로 기록한다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-05",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q92-05",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "단일 선택 버튼 형식명 · 빈칸을 채우세요.",
   "code": "___1___ r = new RadioButton();\nr.Checked = true;",
   "context": "",
   "answers": [
    "RadioButton"
   ],
   "accepted": [
    [
     "RadioButton"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "같은 그룹 안에서 하나를 택한다",
   "traceSteps": [
    "같은 그룹 안에서 하나를 택한다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-06",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q92-06",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "묶음 컨트롤 형식명 · 빈칸을 채우세요.",
   "code": "___1___ g = new GroupBox();\ng.Controls.Add(new RadioButton());",
   "context": "",
   "answers": [
    "GroupBox"
   ],
   "accepted": [
    [
     "GroupBox"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "같은 부모로 선택 범위를 구분한다",
   "traceSteps": [
    "같은 부모로 선택 범위를 구분한다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-07",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q92-07",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "메시지 창을 표시할 메서드명 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void NotifyUser()\n    {\n        MessageBox.___1___(\"확인\");\n    }\n\n    static void Main()\n    {\n        Console.Write(1);\n    }\n}",
   "context": "",
   "answers": [
    "Show"
   ],
   "accepted": [
    [
     "Show"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "NotifyUser를 호출할 때 대화 상자를 띄운다",
   "traceSteps": [
    "NotifyUser를 호출할 때 대화 상자를 띄운다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-08",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q92-08",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "성공 뒤 현재 폼을 닫을 메서드명 · 빈칸을 채우세요.",
   "code": "class Login : Form\n{\n    public void Done()\n    {\n        this.___1___();\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(\"준비\");\n    }\n}",
   "context": "",
   "answers": [
    "Close"
   ],
   "accepted": [
    [
     "Close"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "현재 인스턴스에 종료를 요청한다",
   "traceSteps": [
    "현재 인스턴스에 종료를 요청한다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-09",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q92-09",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "string id = \" \", pw = \"a\";\nConsole.Write(id == \"\" || pw == \"\");",
   "context": "",
   "answers": [
    "False"
   ],
   "accepted": [
    [
     "False"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "공백 한 칸은 빈 문자열과 다르다",
   "traceSteps": [
    "공백 한 칸은 빈 문자열과 다르다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-10",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q92-10",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "string id = \"Kim\", pw = \"123\";\nConsole.Write(id == \"kim\" && pw == \"123\");",
   "context": "",
   "answers": [
    "False"
   ],
   "accepted": [
    [
     "False"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첫 비교에서 대문자 불일치",
   "traceSteps": [
    "첫 비교에서 대문자 불일치"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-11",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q92-11",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "bool a = true, b = true;\nif (a)\n    Console.Write(\"A\");\nelse if (b)\n    Console.Write(\"B\");",
   "context": "",
   "answers": [
    "A"
   ],
   "accepted": [
    [
     "A"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첫 분기 후 뒤 조건 생략",
   "traceSteps": [
    "첫 분기 후 뒤 조건 생략"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-12",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q92-12",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "CheckBox c = new CheckBox();\nc.Text = \"A\";\nc.Checked = !c.Checked;\nif (c.Checked)\n    Console.Write(c.Text);",
   "context": "",
   "answers": [
    "A"
   ],
   "accepted": [
    [
     "A"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "기본 해제 상태를 반전",
   "traceSteps": [
    "기본 해제 상태를 반전"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-13",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q92-13",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "TextBox t = new TextBox();\nt.Text = \"3\";\nConsole.Write(t.Text + 2);",
   "context": "",
   "answers": [
    "32"
   ],
   "accepted": [
    [
     "32"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "텍스트에 숫자를 연결",
   "traceSteps": [
    "텍스트에 숫자를 연결"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-14",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q92-14",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "TextBox t = new TextBox();\nt.Text = \"03\";\nConsole.Write(int.Parse(t.Text) + 2);",
   "context": "",
   "answers": [
    "5"
   ],
   "accepted": [
    [
     "5"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "변환한 정수 3에 2를 더한다",
   "traceSteps": [
    "변환한 정수 3에 2를 더한다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-15",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q92-15",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "GroupBox g = new GroupBox();\nRadioButton a = new RadioButton(), b = new RadioButton();\ng.Controls.Add(a);\ng.Controls.Add(b);\na.Checked = true;\nb.Checked = true;\nConsole.Write(a.Checked);",
   "context": "",
   "answers": [
    "False"
   ],
   "accepted": [
    [
     "False"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "같은 그룹에서 두 번째를 켜 첫 선택 해제",
   "traceSteps": [
    "같은 그룹에서 두 번째를 켜 첫 선택 해제"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-16",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q92-16",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "string s = \"\";\nforeach (bool b in new bool[]\n{\n    true,\n    false,\n    true\n}\n\n)\n    if (b)\n        s += \"+\";\nConsole.Write(s);",
   "context": "",
   "answers": [
    "++"
   ],
   "accepted": [
    [
     "++"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "참인 두 항목에만 추가",
   "traceSteps": [
    "참인 두 항목에만 추가"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-17",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q92-17",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "설명용 고정 글자 컨트롤명",
   "code": "",
   "context": "",
   "answers": [
    "Label"
   ],
   "accepted": [
    [
     "Label"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "입력보다 표시가 목적이다",
   "traceSteps": [
    "입력보다 표시가 목적이다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-18",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q92-18",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "체크박스 3개로 가능한 조합 수(전부 해제 포함)",
   "code": "",
   "context": "",
   "answers": [
    "8"
   ],
   "accepted": [
    [
     "8"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "각각 두 상태라 2의 세제곱",
   "traceSteps": [
    "각각 두 상태라 2의 세제곱"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-19",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q92-19",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "서로 다른 두 그룹에서 라디오 한 개씩 골랐다. 선택 수",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "그룹별 배타성이다",
   "traceSteps": [
    "그룹별 배타성이다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q92-20",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q92-20",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "일반 TextBox를 여러 줄로 만드는 bool 속성명",
   "code": "",
   "context": "",
   "answers": [
    "Multiline"
   ],
   "accepted": [
    [
     "Multiline"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "한 줄 설정을 바꿀 수 있다",
   "traceSteps": [
    "한 줄 설정을 바꿀 수 있다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-01",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q93-01",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "목록 컬렉션 속성명 · 빈칸을 채우세요.",
   "code": "ListBox l = new ListBox();\nl.___1___.Add(\"C\");",
   "context": "",
   "answers": [
    "Items"
   ],
   "accepted": [
    [
     "Items"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "목록에 새 항목을 넣는다",
   "traceSteps": [
    "목록에 새 항목을 넣는다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-02",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q93-02",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "콤보의 입력 문구를 추가할 메서드명 · 빈칸을 채우세요.",
   "code": "ComboBox c = new ComboBox();\nc.Text = \"C\";\nListBox l = new ListBox();\nl.Items.___1___(c.Text);",
   "context": "",
   "answers": [
    "Add"
   ],
   "accepted": [
    [
     "Add"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "선택 문구를 목록 끝에 붙인다",
   "traceSteps": [
    "선택 문구를 목록 끝에 붙인다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-03",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q93-03",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "날짜 선택기의 실제 날짜 속성명 · 빈칸을 채우세요.",
   "code": "DateTimePicker d = new DateTimePicker();\nd.___1___ = new DateTime(2026, 1, 2);",
   "context": "",
   "answers": [
    "Value"
   ],
   "accepted": [
    [
     "Value"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "화면 문자열 대신 날짜 값을 지정한다",
   "traceSteps": [
    "화면 문자열 대신 날짜 값을 지정한다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-04",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q93-04",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "입력 패턴 속성명 · 빈칸을 채우세요.",
   "code": "MaskedTextBox m = new MaskedTextBox();\nm.___1___ = \"0000\";",
   "context": "",
   "answers": [
    "Mask"
   ],
   "accepted": [
    [
     "Mask"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "숫자 네 자리의 형식을 지정한다",
   "traceSteps": [
    "숫자 네 자리의 형식을 지정한다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-05",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q93-05",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "트리의 자식 모음 속성명 · 빈칸을 채우세요.",
   "code": "TreeNode n = new TreeNode(\"새\");\nn.___1___.Add(\"참새\");",
   "context": "",
   "answers": [
    "Nodes"
   ],
   "accepted": [
    [
     "Nodes"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "자식 항목은 해당 부모 아래에 추가한다",
   "traceSteps": [
    "자식 항목은 해당 부모 아래에 추가한다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-06",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q93-06",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "노드 선택 후 이벤트명 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void Pick(object s, TreeViewEventArgs e)\n    {\n        Console.Write(e.Node.Text);\n    }\n\n    static void Main()\n    {\n        TreeView v = new TreeView();\n        v.___1___ += Pick;\n    }\n}",
   "context": "",
   "answers": [
    "AfterSelect"
   ],
   "accepted": [
    [
     "AfterSelect"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "선택된 노드 정보를 받아 분기한다",
   "traceSteps": [
    "선택된 노드 정보를 받아 분기한다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-07",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q93-07",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "이미지를 상자에 맞게 늘리는 열거형 멤버 · 빈칸을 채우세요.",
   "code": "PictureBox p = new PictureBox();\np.SizeMode = PictureBoxSizeMode.___1___;",
   "context": "",
   "answers": [
    "StretchImage"
   ],
   "accepted": [
    [
     "StretchImage"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "가로와 세로를 상자에 맞춘다",
   "traceSteps": [
    "가로와 세로를 상자에 맞춘다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-08",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q93-08",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "그림을 담는 속성명 · 빈칸을 채우세요.",
   "code": "PictureBox p = new PictureBox();\np.___1___ = new Bitmap(2, 3);",
   "context": "",
   "answers": [
    "Image"
   ],
   "accepted": [
    [
     "Image"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "이미지 객체를 연결해야 그림이 생긴다",
   "traceSteps": [
    "이미지 객체를 연결해야 그림이 생긴다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-09",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q93-09",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "ListBox l = new ListBox();\nl.Items.Add(\"A\");\nl.Items.Add(\"A\");\nConsole.Write(l.Items.Count);",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "같은 문구도 별도 항목",
   "traceSteps": [
    "같은 문구도 별도 항목"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-10",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q93-10",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "ComboBox c = new ComboBox();\nc.Items.Add(\"C\");\nc.Items.Add(\"B\");\nc.SelectedIndex = 1;\nConsole.Write(c.Text);",
   "context": "",
   "answers": [
    "B"
   ],
   "accepted": [
    [
     "B"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "1번 항목을 선택해 표시",
   "traceSteps": [
    "1번 항목을 선택해 표시"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-11",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q93-11",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "DateTimePicker d = new DateTimePicker();\nd.Value = new DateTime(2024, 2, 29);\nConsole.Write(d.Value.Day);",
   "context": "",
   "answers": [
    "29"
   ],
   "accepted": [
    [
     "29"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "고정한 날짜의 일만 읽는다",
   "traceSteps": [
    "고정한 날짜의 일만 읽는다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-12",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q93-12",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "TreeNode a = new TreeNode(\"A\");\nTreeNode b = a.Nodes.Add(\"B\");\nb.Nodes.Add(\"C\");\nConsole.Write(a.Nodes.Count);",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "직접 자식 B만 센다",
   "traceSteps": [
    "직접 자식 B만 센다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-13",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q93-13",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "TreeNode n = new TreeNode(\"개\");\nTreeViewEventArgs e = new TreeViewEventArgs(n);\nConsole.Write(e.Node.Text == \"고양이\");",
   "context": "",
   "answers": [
    "False"
   ],
   "accepted": [
    [
     "False"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "이벤트가 전달한 노드는 개",
   "traceSteps": [
    "이벤트가 전달한 노드는 개"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-14",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q93-14",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "PictureBox p = new PictureBox();\np.Width = 80;\np.Image = new Bitmap(4, 2);\np.SizeMode = PictureBoxSizeMode.StretchImage;\nConsole.Write(p.Image.Width);",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "표시 방식만 변하고 원본 폭 유지",
   "traceSteps": [
    "표시 방식만 변하고 원본 폭 유지"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-15",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q93-15",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "ListBox l = new ListBox();\nl.Items.Add(\"A\");\nConsole.Write(l.SelectedIndex);",
   "context": "",
   "answers": [
    "-1"
   ],
   "accepted": [
    [
     "-1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "항목 추가만으로 선택하지 않았다",
   "traceSteps": [
    "항목 추가만으로 선택하지 않았다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-16",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q93-16",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "TreeNode n = new TreeNode(\"뿌리\");\nn.Nodes.Add(\"왼쪽\");\nn.Nodes.Add(\"오른쪽\");\nConsole.Write(n.Nodes[1].Parent.Text);",
   "context": "",
   "answers": [
    "뿌리"
   ],
   "accepted": [
    [
     "뿌리"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 번째 자식에서 부모로 복귀",
   "traceSteps": [
    "두 번째 자식에서 부모로 복귀"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-17",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q93-17",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "펼쳐서 고르는 드롭다운 컨트롤명",
   "code": "",
   "context": "",
   "answers": [
    "ComboBox"
   ],
   "accepted": [
    [
     "ComboBox"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "기본 목록이 접혀 있다",
   "traceSteps": [
    "기본 목록이 접혀 있다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-18",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q93-18",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "시간과 날짜를 고르는 컨트롤명",
   "code": "",
   "context": "",
   "answers": [
    "DateTimePicker"
   ],
   "accepted": [
    [
     "DateTimePicker"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "달력 선택 기능이다",
   "traceSteps": [
    "달력 선택 기능이다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-19",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q93-19",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "트리 한 항목의 클래스명",
   "code": "",
   "context": "",
   "answers": [
    "TreeNode"
   ],
   "accepted": [
    [
     "TreeNode"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "전체 트리와 단일 항목을 구분한다",
   "traceSteps": [
    "전체 트리와 단일 항목을 구분한다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q93-20",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q93-20",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "이미지를 원래 크기로 표시할 기본 SizeMode 멤버",
   "code": "",
   "context": "",
   "answers": [
    "Normal"
   ],
   "accepted": [
    [
     "Normal"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "늘리기와 구분한다",
   "traceSteps": [
    "늘리기와 구분한다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-01",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q94-01",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "버튼과 좌표를 담을 인수 형식명 · 빈칸을 채우세요.",
   "code": "___1___ e = new MouseEventArgs(MouseButtons.Left, 1, 2, 3, 0);",
   "context": "",
   "answers": [
    "MouseEventArgs"
   ],
   "accepted": [
    [
     "MouseEventArgs"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "마우스 전용 정보가 필요하다",
   "traceSteps": [
    "마우스 전용 정보가 필요하다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-02",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q94-02",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "오른쪽 버튼 열거형 멤버 · 빈칸을 채우세요.",
   "code": "MouseButtons b = MouseButtons.___1___;",
   "context": "",
   "answers": [
    "Right"
   ],
   "accepted": [
    [
     "Right"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Left와 Middle을 구분한다",
   "traceSteps": [
    "Left와 Middle을 구분한다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-03",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q94-03",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "가로 좌표 속성명 · 빈칸을 채우세요.",
   "code": "MouseEventArgs e = new MouseEventArgs(MouseButtons.Left, 1, 7, 9, 0);\nConsole.Write(e.___1___);",
   "context": "",
   "answers": [
    "X"
   ],
   "accepted": [
    [
     "X"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "7이 가로이고 9가 세로다",
   "traceSteps": [
    "7이 가로이고 9가 세로다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-04",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q94-04",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "Shift 여부 속성명 · 빈칸을 채우세요.",
   "code": "KeyEventArgs e = new KeyEventArgs(Keys.Shift | Keys.B);\nConsole.Write(e.___1___);",
   "context": "",
   "answers": [
    "Shift"
   ],
   "accepted": [
    [
     "Shift"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "보조 키 비트를 읽는다",
   "traceSteps": [
    "보조 키 비트를 읽는다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-05",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q94-05",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "키 코드의 정수 속성명 · 빈칸을 채우세요.",
   "code": "KeyEventArgs e = new KeyEventArgs(Keys.A);\nint n = e.___1___;",
   "context": "",
   "answers": [
    "KeyValue"
   ],
   "accepted": [
    [
     "KeyValue"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정수 65를 얻는다",
   "traceSteps": [
    "정수 65를 얻는다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-06",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q94-06",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "포인터 진입 이벤트명 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void In(object s, EventArgs e)\n    {\n    }\n\n    static void Main()\n    {\n        Button b = new Button();\n        b.___1___ += In;\n    }\n}",
   "context": "",
   "answers": [
    "MouseEnter"
   ],
   "accepted": [
    [
     "MouseEnter"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "경계를 안쪽으로 넘을 때 호출한다",
   "traceSteps": [
    "경계를 안쪽으로 넘을 때 호출한다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-07",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q94-07",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "키를 누를 때의 이벤트명 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void K(object s, KeyEventArgs e)\n    {\n    }\n\n    static void Main()\n    {\n        Form f = new Form();\n        f.___1___ += K;\n    }\n}",
   "context": "",
   "answers": [
    "KeyDown"
   ],
   "accepted": [
    [
     "KeyDown"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "떼기 전 키 정보를 받는다",
   "traceSteps": [
    "떼기 전 키 정보를 받는다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-08",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q94-08",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "그림 더블클릭 이벤트명 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void Zoom(object s, EventArgs e)\n    {\n    }\n\n    static void Main()\n    {\n        PictureBox p = new PictureBox();\n        p.___1___ += Zoom;\n    }\n}",
   "context": "",
   "answers": [
    "DoubleClick"
   ],
   "accepted": [
    [
     "DoubleClick"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "더블클릭으로 표시 방식을 변경할 수 있다",
   "traceSteps": [
    "더블클릭으로 표시 방식을 변경할 수 있다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-09",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q94-09",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "MouseEventArgs e = new MouseEventArgs(MouseButtons.Right, 1, 4, 9, 0);\nConsole.Write(e.Y - e.X);",
   "context": "",
   "answers": [
    "5"
   ],
   "accepted": [
    [
     "5"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "세로 9에서 가로 4를 뺀다",
   "traceSteps": [
    "세로 9에서 가로 4를 뺀다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-10",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q94-10",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "MouseEventArgs e = new MouseEventArgs(MouseButtons.Middle, 1, 0, 0, 0);\nif (e.Button == MouseButtons.Left)\n    Console.Write(\"L\");\nelse\n    Console.Write(\"기타\");",
   "context": "",
   "answers": [
    "기타"
   ],
   "accepted": [
    [
     "기타"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "가운데 버튼은 왼쪽 조건에 맞지 않는다",
   "traceSteps": [
    "가운데 버튼은 왼쪽 조건에 맞지 않는다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-11",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q94-11",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "KeyEventArgs e = new KeyEventArgs(Keys.Shift | Keys.Control | Keys.Z);\nif (e.Shift)\n    Console.Write(\"S\");\nif (e.Control)\n    Console.Write(\"C\");\nif (e.Alt)\n    Console.Write(\"A\");",
   "context": "",
   "answers": [
    "SC"
   ],
   "accepted": [
    [
     "SC"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Shift와 Ctrl만 설정",
   "traceSteps": [
    "Shift와 Ctrl만 설정"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-12",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q94-12",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "KeyEventArgs e = new KeyEventArgs(Keys.D3);\nConsole.Write((char)e.KeyValue);",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "숫자행 코드 51을 문자로 변환",
   "traceSteps": [
    "숫자행 코드 51을 문자로 변환"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-13",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q94-13",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "KeyEventArgs e = new KeyEventArgs(Keys.Alt | Keys.F);\nConsole.Write(e.KeyCode);",
   "context": "",
   "answers": [
    "F"
   ],
   "accepted": [
    [
     "F"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "보조 키를 뺀 키 이름",
   "traceSteps": [
    "보조 키를 뺀 키 이름"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-14",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q94-14",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "EventArgs e = EventArgs.Empty;\nConsole.Write(e.Button);",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "일반 인수에는 Button이 없다",
   "traceSteps": [
    "일반 인수에는 Button이 없다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS1061"
  },
  {
   "id": "Q94-15",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q94-15",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int x = 8, y = 4;\nforeach (string k in new string[]\n{\n    \"Left\",\n    \"Up\",\n    \"Left\"\n}\n\n)\n{\n    if (k == \"Left\")\n        x--;\n    else\n        y--;\n}\n\nConsole.Write($\"{x},{y}\");",
   "context": "",
   "answers": [
    "6,3"
   ],
   "accepted": [
    [
     "6,3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "왼쪽 두 번→위 한 번으로 각각 감소",
   "traceSteps": [
    "왼쪽 두 번",
    "위 한 번으로 각각 감소"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-16",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q94-16",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "PictureBox p = new PictureBox();\nif (p.SizeMode == PictureBoxSizeMode.Normal)\n    p.SizeMode = PictureBoxSizeMode.StretchImage;\nConsole.Write(p.SizeMode);",
   "context": "",
   "answers": [
    "StretchImage"
   ],
   "accepted": [
    [
     "StretchImage"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "기본 Normal에서 늘리기로 전환",
   "traceSteps": [
    "기본 Normal에서 늘리기로 전환"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-17",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q94-17",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "컨트롤 밖으로 나가는 이벤트명",
   "code": "",
   "context": "",
   "answers": [
    "MouseLeave"
   ],
   "accepted": [
    [
     "MouseLeave"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "들어오는 Enter와 반대다",
   "traceSteps": [
    "들어오는 Enter와 반대다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-18",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q94-18",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "키를 놓을 때 이벤트명",
   "code": "",
   "context": "",
   "answers": [
    "KeyUp"
   ],
   "accepted": [
    [
     "KeyUp"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "누를 때는 Down이다",
   "traceSteps": [
    "누를 때는 Down이다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-19",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q94-19",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "마우스 버튼을 누르는 시점의 이벤트명",
   "code": "",
   "context": "",
   "answers": [
    "MouseDown"
   ],
   "accepted": [
    [
     "MouseDown"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "해제 전에 발생한다",
   "traceSteps": [
    "해제 전에 발생한다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q94-20",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q94-20",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "키 코드 표에서 대문자 A 다음 B의 십진 코드",
   "code": "",
   "context": "",
   "answers": [
    "66"
   ],
   "accepted": [
    [
     "66"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "A는 65이고 한 칸 증가한다",
   "traceSteps": [
    "A는 65이고 한 칸 증가한다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-01",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q95-01",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "파일 열기 대화 상자 형식명 · 빈칸을 채우세요.",
   "code": "___1___ d = new OpenFileDialog();\nd.Filter = \"PNG|*.png\";",
   "context": "",
   "answers": [
    "OpenFileDialog"
   ],
   "accepted": [
    [
     "OpenFileDialog"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "저장 대신 기존 파일을 선택한다",
   "traceSteps": [
    "저장 대신 기존 파일을 선택한다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-02",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q95-02",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "선택 경로 속성명 · 빈칸을 채우세요.",
   "code": "OpenFileDialog d = new OpenFileDialog();\nd.___1___ = \"a.png\";",
   "context": "",
   "answers": [
    "FileName"
   ],
   "accepted": [
    [
     "FileName"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "파일 이름을 포함한 경로를 지정한다",
   "traceSteps": [
    "파일 이름을 포함한 경로를 지정한다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-03",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q95-03",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "대화 상자를 모달로 여는 메서드명 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void Pick()\n    {\n        OpenFileDialog d = new OpenFileDialog();\n        d.___1___();\n    }\n\n    static void Main()\n    {\n        Console.Write(0);\n    }\n}",
   "context": "",
   "answers": [
    "ShowDialog"
   ],
   "accepted": [
    [
     "ShowDialog"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Pick 호출 시 선택을 기다린다",
   "traceSteps": [
    "Pick 호출 시 선택을 기다린다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-04",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q95-04",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "슬라이더의 현재 수치 속성명 · 빈칸을 채우세요.",
   "code": "TrackBar t = new TrackBar();\nt.___1___ = 5;",
   "context": "",
   "answers": [
    "Value"
   ],
   "accepted": [
    [
     "Value"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "현재 밝기 변화량을 정수로 설정한다",
   "traceSteps": [
    "현재 밝기 변화량을 정수로 설정한다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-05",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q95-05",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "픽셀 하나를 읽는 메서드명 · 빈칸을 채우세요.",
   "code": "Bitmap b = new Bitmap(2, 1);\nColor c = b.___1___(1, 0);",
   "context": "",
   "answers": [
    "GetPixel"
   ],
   "accepted": [
    [
     "GetPixel"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "가로 1, 세로 0 위치 색을 돌려준다",
   "traceSteps": [
    "가로 1, 세로 0 위치 색을 돌려준다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-06",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q95-06",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "픽셀 색을 기록할 메서드명 · 빈칸을 채우세요.",
   "code": "Bitmap b = new Bitmap(1, 1);\nb.___1___(0, 0, Color.Red);",
   "context": "",
   "answers": [
    "SetPixel"
   ],
   "accepted": [
    [
     "SetPixel"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "좌표 뒤에 새 색을 준다",
   "traceSteps": [
    "좌표 뒤에 새 색을 준다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-07",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q95-07",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "RGB로 색을 만드는 정적 메서드명 · 빈칸을 채우세요.",
   "code": "Color c = Color.___1___(20, 50, 80);",
   "context": "",
   "answers": [
    "FromArgb"
   ],
   "accepted": [
    [
     "FromArgb"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "세 정수가 차례로 R,G,B다",
   "traceSteps": [
    "세 정수가 차례로 R,G,B다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-08",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q95-08",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "Visual Basic 문자열 입력 메서드명 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static string Ask()\n    {\n        return Microsoft.VisualBasic.Interaction.___1___(\"이름\");\n    }\n\n    static void Main()\n    {\n        Console.Write(\"대기\");\n    }\n}",
   "context": "Ask 메서드를 정의하고 Main에서는 대기 문구만 출력합니다.",
   "answers": [
    "InputBox"
   ],
   "accepted": [
    [
     "InputBox"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Ask 호출 시 입력 결과가 문자열로 돌아온다",
   "traceSteps": [
    "Ask 호출 시 입력 결과가 문자열로 돌아온다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-09",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q95-09",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int b = 8;\nb -= 20;\nif (b < 0)\n    b = 0;\nConsole.Write(b);",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "-12를 하한으로 보정",
   "traceSteps": [
    "-12를 하한으로 보정"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-10",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q95-10",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Color c = Color.FromArgb(5, 30, 60);\nConsole.Write(c.G + c.B);",
   "context": "",
   "answers": [
    "90"
   ],
   "accepted": [
    [
     "90"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "초록 30과 파랑 60 합산",
   "traceSteps": [
    "초록 30과 파랑 60 합산"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-11",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q95-11",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Bitmap b = new Bitmap(2, 3);\nint n = 0;\nfor (int y = 0; y < b.Height; y++)\n    for (int x = 0; x < b.Width; x++)\n        n++;\nConsole.Write(n);",
   "context": "",
   "answers": [
    "6"
   ],
   "accepted": [
    [
     "6"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "세 행마다 두 픽셀",
   "traceSteps": [
    "세 행마다 두 픽셀"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-12",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q95-12",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Bitmap b = new Bitmap(2, 1);\nb.SetPixel(1, 0, Color.Blue);\nConsole.Write(b.GetPixel(1, 0).B);",
   "context": "",
   "answers": [
    "255"
   ],
   "accepted": [
    [
     "255"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "파랑을 쓴 위치에서 B를 읽는다",
   "traceSteps": [
    "파랑을 쓴 위치에서 B를 읽는다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-13",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q95-13",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "DialogResult r = DialogResult.Cancel;\nif (r == DialogResult.OK)\n    Console.Write(\"열기\");",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "취소라서 열기 생략",
   "traceSteps": [
    "취소라서 열기 생략"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "무출력",
   "finalLF": false
  },
  {
   "id": "Q95-14",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q95-14",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "TrackBar t = new TrackBar();\nt.Minimum = -10;\nt.Value = -4;\nConsole.Write(100 + t.Value);",
   "context": "",
   "answers": [
    "96"
   ],
   "accepted": [
    [
     "96"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "100에 음수 4를 더한다",
   "traceSteps": [
    "100에 음수 4를 더한다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-15",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q95-15",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "string s = \"12\";\nConsole.Write(int.Parse(s) * 2);\nConsole.Write(s + s);",
   "context": "",
   "answers": [
    "241212"
   ],
   "accepted": [
    [
     "241212"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정수 곱 24 뒤 문자열 연결 1212",
   "traceSteps": [
    "정수 곱 24 뒤 문자열 연결 1212"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-16",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q95-16",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "int r = 220;\nfor (int i = 0; i < 2; i++)\n{\n    r += 20;\n    if (r > 255)\n        r = 255;\n}\n\nConsole.Write(r);",
   "context": "",
   "answers": [
    "255"
   ],
   "accepted": [
    [
     "255"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첫 보정 240→재적용 260에서 제한",
   "traceSteps": [
    "첫 보정 240",
    "재적용 260에서 제한"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-17",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q95-17",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "글꼴 대화 상자 형식명",
   "code": "",
   "context": "",
   "answers": [
    "FontDialog"
   ],
   "accepted": [
    [
     "FontDialog"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "색상 선택과 구분한다",
   "traceSteps": [
    "색상 선택과 구분한다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-18",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q95-18",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "파일을 저장할 위치를 고르는 대화 상자명",
   "code": "",
   "context": "",
   "answers": [
    "SaveFileDialog"
   ],
   "accepted": [
    [
     "SaveFileDialog"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "열기와 달리 저장 경로를 정한다",
   "traceSteps": [
    "열기와 달리 저장 경로를 정한다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-19",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q95-19",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "상단 메뉴 모음 컨트롤명",
   "code": "",
   "context": "",
   "answers": [
    "MenuStrip"
   ],
   "accepted": [
    [
     "MenuStrip"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "개별 항목을 담는 컨트롤이다",
   "traceSteps": [
    "개별 항목을 담는 컨트롤이다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q95-20",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q95-20",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "TrackBar를 스크롤할 때의 이벤트명",
   "code": "",
   "context": "",
   "answers": [
    "Scroll"
   ],
   "accepted": [
    [
     "Scroll"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "처리기에서 Value를 읽는다",
   "traceSteps": [
    "처리기에서 Value를 읽는다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-01",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q111-01",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "설계도를 선언할 키워드 · 빈칸을 채우세요.",
   "code": "___1___ Bike\n{\n    public int wheel;\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Bike b = new Bike();\n    }\n}",
   "context": "",
   "answers": [
    "class"
   ],
   "accepted": [
    [
     "class"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Bike 형식을 정의한다",
   "traceSteps": [
    "Bike 형식을 정의한다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-02",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q111-02",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "Truck 인스턴스를 만드는 예약어 · 빈칸을 채우세요.",
   "code": "class Truck\n{\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Truck t = ___1___ Truck();\n    }\n}",
   "context": "",
   "answers": [
    "new"
   ],
   "accepted": [
    [
     "new"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "생성과 변수 선언은 별개다",
   "traceSteps": [
    "생성과 변수 선언은 별개다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-03",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q111-03",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "인스턴스 필드에 접근할 기호 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    public int speed;\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car a = new Car();\n        a___1___speed = 8;\n    }\n}",
   "context": "",
   "answers": [
    "."
   ],
   "accepted": [
    [
     "."
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "대상과 멤버를 구분한다",
   "traceSteps": [
    "대상과 멤버를 구분한다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-04",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q111-04",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "색 저장에 적합한 소문자 형식 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    public ___1___ color;\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car c = new Car();\n        c.color = \"빨강\";\n    }\n}",
   "context": "",
   "answers": [
    "string"
   ],
   "accepted": [
    [
     "string"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "여러 글자를 보관한다",
   "traceSteps": [
    "여러 글자를 보관한다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-05",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q111-05",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "감속에 맞는 복합 대입 기호 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    public int v = 7;\n    public void Down(int n)\n    {\n        v ___1___ n;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car c = new Car();\n        c.Down(2);\n    }\n}",
   "context": "",
   "answers": [
    "-="
   ],
   "accepted": [
    [
     "-="
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "기존 값 7에서 2를 빼 5가 된다",
   "traceSteps": [
    "기존 값 7에서 2를 빼 5가 된다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-06",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q111-06",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "인수 없는 메서드 호출 기호 한 쌍 · 빈칸을 채우세요.",
   "code": "class Bell\n{\n    public void Ring()\n    {\n        Console.Write(1);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Bell b = new Bell();\n        b.Ring___1___;\n    }\n}",
   "context": "",
   "answers": [
    "()"
   ],
   "accepted": [
    [
     "()"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "이름 뒤 괄호로 실행한다",
   "traceSteps": [
    "이름 뒤 괄호로 실행한다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-07",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q111-07",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "같은 차를 공유하도록 우변에 변수명 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    public int n;\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car a = new Car();\n        Car b = ___1___;\n        b.n = 2;\n        Console.Write(a.n);\n    }\n}",
   "context": "",
   "answers": [
    "a"
   ],
   "accepted": [
    [
     "a"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "참조 하나를 복사해 두 이름이 같은 차를 본다",
   "traceSteps": [
    "참조 하나를 복사해 두 이름이 같은 차를 본다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-08",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q111-08",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "관련 형식을 묶는 키워드 · 빈칸을 채우세요.",
   "code": "___1___ Shop\n{\n    public class Car\n    {\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Shop.Car a = new Shop.Car();\n    }\n}",
   "context": "",
   "answers": [
    "namespace"
   ],
   "accepted": [
    [
     "namespace"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "소속 이름을 붙여 다른 Car와 구분한다",
   "traceSteps": [
    "소속 이름을 붙여 다른 Car와 구분한다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-09",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q111-09",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Car\n{\n    public int v = 1;\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car a = new Car();\n        Car b = a;\n        b.v++;\n        Console.Write(a.v);\n    }\n}",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "같은 차의 1이 2가 된다",
   "traceSteps": [
    "같은 차의 1이 2가 된다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-10",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q111-10",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Car\n{\n    public int v = 2;\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car a = new Car();\n        Car b = a;\n        a = new Car();\n        a.v = 9;\n        Console.Write(b.v);\n    }\n}",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "a만 새 차로 이동→b는 옛 상태",
   "traceSteps": [
    "a만 새 차로 이동",
    "b는 옛 상태"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-11",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q111-11",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Car\n{\n    public int s;\n    public void Up(int x)\n    {\n        s += x;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car c = new Car();\n        c.Up(3);\n        c.Up(5);\n        Console.Write(c.s);\n    }\n}",
   "context": "",
   "answers": [
    "8"
   ],
   "accepted": [
    [
     "8"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "한 객체에 3과 5를 누적",
   "traceSteps": [
    "한 객체에 3과 5를 누적"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-12",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q111-12",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Car\n{\n    public string c = \"흰\";\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car a = new Car(), b = new Car();\n        b.c = \"청\";\n        Console.Write(a.c + b.c);\n    }\n}",
   "context": "",
   "answers": [
    "흰청"
   ],
   "accepted": [
    [
     "흰청"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "별개 필드라 b만 변경",
   "traceSteps": [
    "별개 필드라 b만 변경"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-13",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q111-13",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Car\n{\n    public int s;\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car a;\n        a.s = 1;\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "인스턴스 대입 전에 변수 사용",
   "traceSteps": [
    "인스턴스 대입 전에 변수 사용"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0165"
  },
  {
   "id": "Q111-14",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q111-14",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Car\n{\n    public int s;\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car a = null;\n        Console.Write(a.s);\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "참조할 인스턴스가 없다",
   "traceSteps": [
    "참조할 인스턴스가 없다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "실행 중 예외",
   "finalLF": false,
   "diagnostic": "실행 중 예외 · NullReferenceException"
  },
  {
   "id": "Q111-15",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q111-15",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Car\n{\n    public int s = 4;\n    public void Stop()\n    {\n        s = 0;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car c = new Car();\n        int n = c.s;\n        c.Stop();\n        Console.Write(n - c.s);\n    }\n}",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "옛 값 4는 정수로 복사→현재 0",
   "traceSteps": [
    "옛 값 4는 정수로 복사",
    "현재 0"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-16",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q111-16",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Car\n{\n    public int s;\n    public void Go()\n    {\n        s++;\n        Console.Write(s);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car a = new Car(), b = new Car();\n        a.Go();\n        b.Go();\n        a.Go();\n    }\n}",
   "context": "",
   "answers": [
    "112"
   ],
   "accepted": [
    [
     "112"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "a 1→b 1→a 2",
   "traceSteps": [
    "a 1",
    "b 1",
    "a 2"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-17",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q111-17",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "필요한 특징만 뽑아 모델링하는 용어",
   "code": "",
   "context": "",
   "answers": [
    "추상화"
   ],
   "accepted": [
    [
     "추상화"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "차에서 속도 등만 선택한다",
   "traceSteps": [
    "차에서 속도 등만 선택한다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-18",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q111-18",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "기존 클래스 특징을 물려받는 개념",
   "code": "",
   "context": "",
   "answers": [
    "상속"
   ],
   "accepted": [
    [
     "상속"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "기존 정의를 바탕으로 확장한다",
   "traceSteps": [
    "기존 정의를 바탕으로 확장한다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q111-19",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q111-19",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "같은 이름의 동작이 대상에 따라 달라지는 특성",
   "code": "",
   "context": "",
   "answers": [
    "다형성"
   ],
   "accepted": [
    [
     "다형성"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "동일한 요청을 여러 방식으로 처리한다",
   "traceSteps": [
    "동일한 요청을 여러 방식으로 처리한다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-01",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q112-01",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "클래스 내부로 제한할 명시적 한정자 · 빈칸을 채우세요.",
   "code": "class Box\n{\n    ___1___ int x = 4;\n    public int Read()\n    {\n        return x;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(new Box().Read());\n    }\n}",
   "context": "",
   "answers": [
    "private"
   ],
   "accepted": [
    [
     "private"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "외부는 Read로만 값을 얻는다",
   "traceSteps": [
    "외부는 Read로만 값을 얻는다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-02",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q112-02",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "다른 어셈블리에도 메서드를 공개할 한정자 · 빈칸을 채우세요.",
   "code": "public class Car\n{\n    ___1___ void Go()\n    {\n        Console.Write(2);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new Car().Go();\n    }\n}",
   "context": "",
   "answers": [
    "public"
   ],
   "accepted": [
    [
     "public"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "형식과 메서드 모두 공개한다",
   "traceSteps": [
    "형식과 메서드 모두 공개한다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-03",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q112-03",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "동명 필드를 가리킬 키워드 · 빈칸을 채우세요.",
   "code": "class Box\n{\n    int x;\n    public void Put(int x)\n    {\n        ___1___.x = x;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new Box().Put(4);\n    }\n}",
   "context": "",
   "answers": [
    "this"
   ],
   "accepted": [
    [
     "this"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "왼쪽의 현재 객체를 한정한다",
   "traceSteps": [
    "왼쪽의 현재 객체를 한정한다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-04",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q112-04",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "저장한 속도를 반환할 필드명 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    private int speed = 18;\n    public int GetSpeed()\n    {\n        return ___1___;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(new Car().GetSpeed());\n    }\n}",
   "context": "",
   "answers": [
    "speed"
   ],
   "accepted": [
    [
     "speed"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "메서드 내부는 비공개 값 18을 읽는다",
   "traceSteps": [
    "메서드 내부는 비공개 값 18을 읽는다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-05",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q112-05",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "감속 결과가 음수일 때만 0으로 제한할 비교 연산자를 적으세요.",
   "code": "class Car\n{\n    int s = 5;\n    public void Down(int n)\n    {\n        if (s - n ___1___ 0)\n            s = 0;\n        else\n            s -= n;\n        Console.Write(s);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new Car().Down(8);\n    }\n}",
   "context": "",
   "answers": [
    "<"
   ],
   "accepted": [
    [
     "<"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "차가 -3이면 0으로 바꾼다",
   "traceSteps": [
    "차가 -3이면 0으로 바꾼다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-06",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q112-06",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "형식이 속한 어셈블리 안에서만 허용하는 접근 한정자를 적으세요.",
   "code": "___1___ class TestCar\n{\n}\n\nclass Program\n{\n    static void Main()\n    {\n        TestCar a = new TestCar();\n    }\n}",
   "context": "",
   "answers": [
    "internal"
   ],
   "accepted": [
    [
     "internal"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "어셈블리 단위로 노출을 제한한다",
   "traceSteps": [
    "어셈블리 단위로 노출을 제한한다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-07",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q112-07",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "파생 클래스에도 허용하는 단일 한정자, 같은 어셈블리 일반 외부는 차단 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    ___1___ int speed;\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car c = new Car();\n    }\n}",
   "context": "",
   "answers": [
    "protected"
   ],
   "accepted": [
    [
     "protected"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "상속 관계에서 접근할 수 있다",
   "traceSteps": [
    "상속 관계에서 접근할 수 있다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-08",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q112-08",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "외부에서 색을 읽을 공개 호출, c부터 작성 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    private string col = \"red\";\n    public string Get()\n    {\n        return col;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car c = new Car();\n        Console.Write(___1___);\n    }\n}",
   "context": "",
   "answers": [
    "c.Get()"
   ],
   "accepted": [
    [
     "c.Get()"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "직접 필드 접근 대신 공개 통로를 쓴다",
   "traceSteps": [
    "직접 필드 접근 대신 공개 통로를 쓴다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-09",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q112-09",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Car\n{\n    private int s = 5;\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(new Car().s);\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Program에서 private 필드를 읽었다",
   "traceSteps": [
    "Program에서 private 필드를 읽었다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0122"
  },
  {
   "id": "Q112-10",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q112-10",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Box\n{\n    int n = 1;\n    public void Set(int n)\n    {\n        n = n;\n    }\n\n    public int Read()\n    {\n        return n;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Box b = new Box();\n        b.Set(4);\n        Console.Write(b.Read());\n    }\n}",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "인수 자신에게 대입해 필드 불변",
   "traceSteps": [
    "인수 자신에게 대입해 필드 불변"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-11",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q112-11",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Car\n{\n    int v = 6;\n    public void Down(int x)\n    {\n        v -= x;\n        if (v < 0)\n            v = 0;\n        Console.Write(v);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car c = new Car();\n        c.Down(2);\n        c.Down(8);\n    }\n}",
   "context": "",
   "answers": [
    "40"
   ],
   "accepted": [
    [
     "40"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "6에서 4→-4를 0으로 조정",
   "traceSteps": [
    "6에서 4",
    "-4를 0으로 조정"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-12",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q112-12",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    void Go()\n    {\n        Console.Write(1);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new A().Go();\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "클래스 멤버 기본 접근은 private",
   "traceSteps": [
    "클래스 멤버 기본 접근은 private"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0122"
  },
  {
   "id": "Q112-13",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q112-13",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Car\n{\n    private int s = 4;\n    public int Twice()\n    {\n        return s + s;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(new Car().Twice());\n    }\n}",
   "context": "",
   "answers": [
    "8"
   ],
   "accepted": [
    [
     "8"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "내부에서 4를 두 번 더함",
   "traceSteps": [
    "내부에서 4를 두 번 더함"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-14",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q112-14",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    private int n = 2;\n    public void Copy(A a)\n    {\n        n = a.n + 1;\n        Console.Write(n);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new A().Copy(new A());\n    }\n}",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "같은 클래스 안이라 다른 객체의 private도 접근 가능",
   "traceSteps": [
    "같은 클래스 안이라 다른 객체의 private도 접근 가능"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-15",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q112-15",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public int n = 4;\n    public void Run(int n)\n    {\n        Console.Write(n);\n        Console.Write(this.n);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new A().Run(7);\n    }\n}",
   "context": "",
   "answers": [
    "74"
   ],
   "accepted": [
    [
     "74"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "지역 매개 변수 7→현재 객체 필드 4",
   "traceSteps": [
    "지역 매개 변수 7",
    "현재 객체 필드 4"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-16",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q112-16",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Car\n{\n    private void Stop()\n    {\n        Console.Write(\"S\");\n    }\n\n    public void Park()\n    {\n        Stop();\n        Console.Write(\"P\");\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new Car().Park();\n    }\n}",
   "context": "",
   "answers": [
    "SP"
   ],
   "accepted": [
    [
     "SP"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "내부 비공개 호출 후 공개 메서드 복귀",
   "traceSteps": [
    "내부 비공개 호출 후 공개 메서드 복귀"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-17",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q112-17",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "현재 인스턴스를 뜻하는 영문 키워드",
   "code": "",
   "context": "",
   "answers": [
    "this"
   ],
   "accepted": [
    [
     "this"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정적 메서드에는 현재 객체가 없다",
   "traceSteps": [
    "정적 메서드에는 현재 객체가 없다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-18",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q112-18",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "상태와 동작을 묶고 외부 접근을 제어하는 말",
   "code": "",
   "context": "",
   "answers": [
    "캡슐화"
   ],
   "accepted": [
    [
     "캡슐화"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "필드 보호가 한 예다",
   "traceSteps": [
    "필드 보호가 한 예다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q112-19",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q112-19",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "최상위 클래스 한정자 생략 시 기본 키워드",
   "code": "",
   "context": "",
   "answers": [
    "internal"
   ],
   "accepted": [
    [
     "internal"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "클래스 안 멤버와 다르다",
   "traceSteps": [
    "클래스 안 멤버와 다르다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-01",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q113-01",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "읽기 접근자 키워드 · 빈칸을 채우세요.",
   "code": "class A\n{\n    int n = 2;\n    public int N\n    {\n        ___1___\n        {\n            return n;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(new A().N);\n    }\n}",
   "context": "",
   "answers": [
    "get"
   ],
   "accepted": [
    [
     "get"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "읽을 때 필드 값을 반환한다",
   "traceSteps": [
    "읽을 때 필드 값을 반환한다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-02",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q113-02",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "쓰기 접근자 키워드 · 빈칸을 채우세요.",
   "code": "class A\n{\n    int n;\n    public int N\n    {\n        ___1___\n        {\n            n = value;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a = new A();\n        a.N = 5;\n    }\n}",
   "context": "",
   "answers": [
    "set"
   ],
   "accepted": [
    [
     "set"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "대입 시 저장 코드가 실행된다",
   "traceSteps": [
    "대입 시 저장 코드가 실행된다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-03",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q113-03",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "대입된 값을 나타내는 식별자 · 빈칸을 채우세요.",
   "code": "class A\n{\n    int x;\n    public int X\n    {\n        set\n        {\n            x = ___1___ + 1;\n            Console.Write(x);\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a = new A();\n        a.X = 3;\n    }\n}",
   "context": "",
   "answers": [
    "value"
   ],
   "accepted": [
    [
     "value"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "전달된 3에 1을 더한다",
   "traceSteps": [
    "전달된 3에 1을 더한다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-04",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q113-04",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "getter의 반환 예약어 · 빈칸을 채우세요.",
   "code": "class A\n{\n    public int N\n    {\n        get\n        {\n            ___1___ 8;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(new A().N);\n    }\n}",
   "context": "",
   "answers": [
    "return"
   ],
   "accepted": [
    [
     "return"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "읽기 요청이 8로 평가된다",
   "traceSteps": [
    "읽기 요청이 8로 평가된다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-05",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q113-05",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "공개 속성으로 7을 쓸 이름 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    private int v;\n    public int Speed\n    {\n        set\n        {\n            v = value;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car c = new Car();\n        c.___1___ = 7;\n    }\n}",
   "context": "",
   "answers": [
    "Speed"
   ],
   "accepted": [
    [
     "Speed"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "v는 외부에 공개되지 않는다",
   "traceSteps": [
    "v는 외부에 공개되지 않는다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-06",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q113-06",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "저장할 비공개 필드명 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    int _s;\n    public int S\n    {\n        get\n        {\n            return _s;\n        }\n\n        set\n        {\n            ___1___ = value;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Car c = new Car();\n        c.S = 2;\n    }\n}",
   "context": "",
   "answers": [
    "_s"
   ],
   "accepted": [
    [
     "_s"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "자기 속성을 다시 부르지 않고 저장소에 쓴다",
   "traceSteps": [
    "자기 속성을 다시 부르지 않고 저장소에 쓴다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-07",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q113-07",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "0 이상만 저장할 비교 기호 · 빈칸을 채우세요.",
   "code": "class A\n{\n    int n;\n    public int N\n    {\n        set\n        {\n            if (value ___1___ 0)\n                n = value;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a = new A();\n        a.N = 0;\n    }\n}",
   "context": "",
   "answers": [
    ">="
   ],
   "accepted": [
    [
     ">="
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "경계값 0도 허용한다",
   "traceSteps": [
    "경계값 0도 허용한다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-08",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q113-08",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "문자열을 읽는 속성 형식 키워드 · 빈칸을 채우세요.",
   "code": "class A\n{\n    public ___1___ Color\n    {\n        get\n        {\n            return \"red\";\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(new A().Color);\n    }\n}",
   "context": "",
   "answers": [
    "string"
   ],
   "accepted": [
    [
     "string"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "반환식은 문자열이다",
   "traceSteps": [
    "반환식은 문자열이다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-09",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q113-09",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    int n = 3;\n    public int N\n    {\n        get\n        {\n            return n * 2;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(new A().N);\n    }\n}",
   "context": "",
   "answers": [
    "6"
   ],
   "accepted": [
    [
     "6"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "저장 3→읽을 때 두 배",
   "traceSteps": [
    "저장 3",
    "읽을 때 두 배"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-10",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q113-10",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public int N\n    {\n        get\n        {\n            return 1;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a = new A();\n        a.N = 2;\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "쓰기 접근자가 없다",
   "traceSteps": [
    "쓰기 접근자가 없다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0200"
  },
  {
   "id": "Q113-11",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q113-11",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    int n;\n    public int N\n    {\n        set\n        {\n            n = value;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(new A().N);\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "읽기 접근자가 없다",
   "traceSteps": [
    "읽기 접근자가 없다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0154"
  },
  {
   "id": "Q113-12",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q113-12",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    int n;\n    public int N\n    {\n        get\n        {\n            return n;\n        }\n\n        set\n        {\n            if (value > 0)\n                n = value;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a = new A();\n        a.N = 5;\n        a.N = -1;\n        Console.Write(a.N);\n    }\n}",
   "context": "",
   "answers": [
    "5"
   ],
   "accepted": [
    [
     "5"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 번째 쓰기 무시→5 유지",
   "traceSteps": [
    "두 번째 쓰기 무시",
    "5 유지"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-13",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q113-13",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    int n;\n    public int N\n    {\n        get\n        {\n            Console.Write(\"G\");\n            return n;\n        }\n\n        set\n        {\n            Console.Write(\"S\");\n            n = value;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a = new A();\n        a.N = 2;\n        Console.Write(a.N);\n    }\n}",
   "context": "",
   "answers": [
    "SG2"
   ],
   "accepted": [
    [
     "SG2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "대입 S→읽기 G→결과 2",
   "traceSteps": [
    "대입 S",
    "읽기 G",
    "결과 2"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-14",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q113-14",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    int n = 1;\n    public int N\n    {\n        get\n        {\n            return n;\n        }\n\n        set\n        {\n            n = value * 2;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a = new A();\n        a.N += 2;\n        Console.Write(a.N);\n    }\n}",
   "context": "",
   "answers": [
    "6"
   ],
   "accepted": [
    [
     "6"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "1 읽기→3 대입→두 배 저장",
   "traceSteps": [
    "1 읽기",
    "3 대입",
    "두 배 저장"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-15",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q113-15",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    int n = 0;\n    public int N\n    {\n        get\n        {\n            return ++n;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a = new A();\n        Console.Write(a.N + a.N);\n    }\n}",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "읽을 때마다 증가해 1과 2",
   "traceSteps": [
    "읽을 때마다 증가해 1과 2"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-16",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q113-16",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public int X\n    {\n        get\n        {\n            return 1;\n        }\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(new A().X());\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정수 속성에 호출 괄호를 붙였다",
   "traceSteps": [
    "정수 속성에 호출 괄호를 붙였다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS1955"
  },
  {
   "id": "Q113-17",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q113-17",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "읽기 전용 속성에서 없는 접근자",
   "code": "",
   "context": "",
   "answers": [
    "set"
   ],
   "accepted": [
    [
     "set"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "대입을 허용하지 않는다",
   "traceSteps": [
    "대입을 허용하지 않는다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-18",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q113-18",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "정수 속성에 4+5 대입 시 value 값",
   "code": "",
   "context": "",
   "answers": [
    "9"
   ],
   "accepted": [
    [
     "9"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "우변을 계산한 뒤 전달한다",
   "traceSteps": [
    "우변을 계산한 뒤 전달한다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-19",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q113-19",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "일반적인 읽기와 쓰기가 모두 가능한 속성의 접근자 수",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "get과 set이다",
   "traceSteps": [
    "get과 set이다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q113-20",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q113-20",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "a.X=a.X+1에서 getter 호출 수(단순 저장형)",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "오른쪽에서만 읽는다",
   "traceSteps": [
    "오른쪽에서만 읽는다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-01",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q114-01",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "매개 변수 없는 생성자 이름 · 빈칸을 채우세요.",
   "code": "class Bus\n{\n    public ___1___()\n    {\n        Console.Write(\"출발\");\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Bus b = new Bus();\n    }\n}",
   "context": "",
   "answers": [
    "Bus"
   ],
   "accepted": [
    [
     "Bus"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "클래스와 같은 이름으로 선언한다",
   "traceSteps": [
    "클래스와 같은 이름으로 선언한다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-02",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q114-02",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "생성 시 속도 30을 넘길 인수 숫자 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    public Car(int s)\n    {\n        Console.Write(s);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new Car(___1___);\n    }\n}",
   "context": "",
   "answers": [
    "30"
   ],
   "accepted": [
    [
     "30"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "생성자 매개 변수로 30이 전달된다",
   "traceSteps": [
    "생성자 매개 변수로 30이 전달된다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-03",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q114-03",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "클래스 외부 어느 곳에서도 호출할 생성자 한정자 · 빈칸을 채우세요.",
   "code": "public class Bike\n{\n    ___1___ Bike()\n    {\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new Bike();\n    }\n}",
   "context": "",
   "answers": [
    "public"
   ],
   "accepted": [
    [
     "public"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "형식과 생성자 접근을 모두 연다",
   "traceSteps": [
    "형식과 생성자 접근을 모두 연다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-04",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q114-04",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "생성자의 색 인수 형식 키워드 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    public Car(___1___ col)\n    {\n        Console.Write(col);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new Car(\"파랑\");\n    }\n}",
   "context": "",
   "answers": [
    "string"
   ],
   "accepted": [
    [
     "string"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "문자열 리터럴을 받는다",
   "traceSteps": [
    "문자열 리터럴을 받는다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-05",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q114-05",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "생성자에서 동명 필드 전체 표현 · 빈칸을 채우세요.",
   "code": "class Box\n{\n    int n;\n    public Box(int n)\n    {\n        ___1___ = n;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new Box(5);\n    }\n}",
   "context": "",
   "answers": [
    "this.n"
   ],
   "accepted": [
    [
     "this.n"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "현재 객체 저장소를 지정한다",
   "traceSteps": [
    "현재 객체 저장소를 지정한다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-06",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q114-06",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "인수 없는 생성 호출의 끝 기호 쌍 · 빈칸을 채우세요.",
   "code": "class Star\n{\n    public Star()\n    {\n        Console.Write(\"*\");\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Star s = new Star___1___;\n    }\n}",
   "context": "",
   "answers": [
    "()"
   ],
   "accepted": [
    [
     "()"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "빈 인수 목록도 괄호가 필요하다",
   "traceSteps": [
    "빈 인수 목록도 괄호가 필요하다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-07",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q114-07",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "생성 인수로 전달할 두 변수 순서, 공백 없이 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    public Car(string c, int n)\n    {\n        Console.Write(c + n);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        int v = 3;\n        string a = \"B\";\n        new Car(___1___);\n    }\n}",
   "context": "",
   "answers": [
    "a,v"
   ],
   "accepted": [
    [
     "a,v"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "문자열 뒤에 정수가 온다",
   "traceSteps": [
    "문자열 뒤에 정수가 온다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-08",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q114-08",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "초기 속도 0을 강제로 지정할 숫자 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    public int speed = 7;\n    public Car()\n    {\n        speed = ___1___;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(new Car().speed);\n    }\n}",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "본문 대입이 초기 7을 덮는다",
   "traceSteps": [
    "본문 대입이 초기 7을 덮는다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-09",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q114-09",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public A()\n    {\n        Console.Write(\"A\");\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new A();\n        new A();\n    }\n}",
   "context": "",
   "answers": [
    "AA"
   ],
   "accepted": [
    [
     "AA"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "생성 때마다 출력",
   "traceSteps": [
    "생성 때마다 출력"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-10",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q114-10",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public A(int n)\n    {\n        Console.Write(n);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new A();\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "인수 없는 생성자가 없다",
   "traceSteps": [
    "인수 없는 생성자가 없다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS7036"
  },
  {
   "id": "Q114-11",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q114-11",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public int x = 2;\n    public A()\n    {\n        x += 3;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(new A().x);\n    }\n}",
   "context": "",
   "answers": [
    "5"
   ],
   "accepted": [
    [
     "5"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "필드 2 이후 본문에서 3 추가",
   "traceSteps": [
    "필드 2 이후 본문에서 3 추가"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-12",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q114-12",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public void A()\n    {\n        Console.Write(2);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new A();\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "반환형을 적으면 클래스와 동명인 잘못된 메서드다",
   "traceSteps": [
    "반환형을 적으면 클래스와 동명인 잘못된 메서드다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0542"
  },
  {
   "id": "Q114-13",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q114-13",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public A()\n    {\n        Console.Write(\"N\");\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a;\n        Console.Write(\"D\");\n        a = new A();\n    }\n}",
   "context": "",
   "answers": [
    "DN"
   ],
   "accepted": [
    [
     "DN"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "선언만으로 생성 안 됨→D 다음 생성 N",
   "traceSteps": [
    "선언만으로 생성 안 됨",
    "D 다음 생성 N"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-14",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q114-14",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public int x;\n    public A(int x)\n    {\n        x = x;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(new A(9).x);\n    }\n}",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "인수끼리 대입해 필드 기본값 유지",
   "traceSteps": [
    "인수끼리 대입해 필드 기본값 유지"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-15",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q114-15",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    private A()\n    {\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new A();\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "외부에서 생성자를 호출할 수 없다",
   "traceSteps": [
    "외부에서 생성자를 호출할 수 없다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0122"
  },
  {
   "id": "Q114-16",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q114-16",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public A(string s)\n    {\n        Console.Write(s);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a = new A(\"X\");\n        A b = a;\n        b = new A(\"Y\");\n    }\n}",
   "context": "",
   "answers": [
    "XY"
   ],
   "accepted": [
    [
     "XY"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "대입에는 출력 없이 두 new만 실행",
   "traceSteps": [
    "대입에는 출력 없이 두 new만 실행"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-17",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q114-17",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "클래스명이 Train이면 생성자명",
   "code": "",
   "context": "",
   "answers": [
    "Train"
   ],
   "accepted": [
    [
     "Train"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "대소문자를 그대로 따른다",
   "traceSteps": [
    "대소문자를 그대로 따른다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-18",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q114-18",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "생성자에 적어야 하는 반환형 개수",
   "code": "",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "void도 쓰지 않는다",
   "traceSteps": [
    "void도 쓰지 않는다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-19",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q114-19",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "인수 2개 생성자만 작성한 일반 클래스의 자동 무인수 생성자 수",
   "code": "",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "직접 선언했으므로 추가되지 않는다",
   "traceSteps": [
    "직접 선언했으므로 추가되지 않는다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q114-20",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q114-20",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "생성자에서 매번 speed=10이면 차 3대 초기 속도 합",
   "code": "",
   "context": "",
   "answers": [
    "30"
   ],
   "accepted": [
    [
     "30"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "별개 필드 세 개가 10씩이다",
   "traceSteps": [
    "별개 필드 세 개가 10씩이다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-01",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q115-01",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "실수 1.2에 정확히 맞는 형식 키워드 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void F(int x)\n    {\n    }\n\n    static void F(___1___ x)\n    {\n        Console.Write(x);\n    }\n\n    static void Main()\n    {\n        F(1.2);\n    }\n}",
   "context": "",
   "answers": [
    "double"
   ],
   "accepted": [
    [
     "double"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "소수 리터럴의 기본 형식을 맞춘다",
   "traceSteps": [
    "소수 리터럴의 기본 형식을 맞춘다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-02",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q115-02",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "정수 버전 선택, 2 또는 2.0 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void F(int x)\n    {\n        Console.Write(1);\n    }\n\n    static void F(double x)\n    {\n        Console.Write(2);\n    }\n\n    static void Main()\n    {\n        F(___1___);\n    }\n}",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정수 리터럴이 int와 정확히 맞는다",
   "traceSteps": [
    "정수 리터럴이 int와 정확히 맞는다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-03",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q115-03",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "무인수와 한 인수 생성자의 공통 이름 · 빈칸을 채우세요.",
   "code": "class Cat\n{\n    public Cat()\n    {\n    }\n\n    public ___1___(string s)\n    {\n        Console.Write(s);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new Cat(\"나비\");\n    }\n}",
   "context": "",
   "answers": [
    "Cat"
   ],
   "accepted": [
    [
     "Cat"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "생성자는 모두 클래스명을 쓴다",
   "traceSteps": [
    "생성자는 모두 클래스명을 쓴다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-04",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q115-04",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "두 인수 버전 선택, 3과 4를 오름차순으로 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static int Add(int a)\n    {\n        return a;\n    }\n\n    static int Add(int a, int b)\n    {\n        return a + b;\n    }\n\n    static void Main()\n    {\n        Console.Write(Add(___1___));\n    }\n}",
   "context": "",
   "answers": [
    "3,4"
   ],
   "accepted": [
    [
     "3,4"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 값이 있어야 합 7이다",
   "traceSteps": [
    "두 값이 있어야 합 7이다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-05",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q115-05",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "문자 버전 선택, A 리터럴 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void F(char c)\n    {\n        Console.Write(1);\n    }\n\n    static void F(string s)\n    {\n        Console.Write(2);\n    }\n\n    static void Main()\n    {\n        F(___1___);\n    }\n}",
   "context": "",
   "answers": [
    "'A'"
   ],
   "accepted": [
    [
     "'A'"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "작은따옴표 한 문자는 char다",
   "traceSteps": [
    "작은따옴표 한 문자는 char다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-06",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q115-06",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "첫 매개 변수가 문자열인 버전 호출, x와 s 사용 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void P(int i, string t)\n    {\n    }\n\n    static void P(string t, int i)\n    {\n        Console.Write(t);\n    }\n\n    static void Main()\n    {\n        string s = \"a\";\n        int x = 2;\n        P(___1___);\n    }\n}",
   "context": "",
   "answers": [
    "s,x"
   ],
   "accepted": [
    [
     "s,x"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "형식 순서도 후보를 구분한다",
   "traceSteps": [
    "형식 순서도 후보를 구분한다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-07",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q115-07",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "정수 배열 후보에 맞는 형식, int 사용 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void F(int n)\n    {\n    }\n\n    static void F(___1___ a)\n    {\n        Console.Write(a.Length);\n    }\n\n    static void Main()\n    {\n        F(new int[] { 2 });\n    }\n}",
   "context": "",
   "answers": [
    "int[]"
   ],
   "accepted": [
    [
     "int[]"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "단일 정수와 배열은 별개다",
   "traceSteps": [
    "단일 정수와 배열은 별개다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-08",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q115-08",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "실수 후보로 명시 변환할 형식 키워드 · 빈칸을 채우세요.",
   "code": "class Program\n{\n    static void F(int n)\n    {\n    }\n\n    static void F(double d)\n    {\n        Console.Write(d);\n    }\n\n    static void Main()\n    {\n        int a = 5;\n        F((___1___)a);\n    }\n}",
   "context": "",
   "answers": [
    "double"
   ],
   "accepted": [
    [
     "double"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "호출 전에 double로 변환한다",
   "traceSteps": [
    "호출 전에 double로 변환한다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-09",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q115-09",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int F(int x)\n    {\n        return x;\n    }\n\n    static double F(int y)\n    {\n        return y;\n    }\n\n    static void Main()\n    {\n        Console.Write(F(1));\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "이름과 매개 변수 형식이 중복된다",
   "traceSteps": [
    "이름과 매개 변수 형식이 중복된다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0111"
  },
  {
   "id": "Q115-10",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q115-10",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public A()\n    {\n        Console.Write(0);\n    }\n\n    public A(string s)\n    {\n        Console.Write(1);\n    }\n\n    public A(string s, int n)\n    {\n        Console.Write(2);\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new A(\"a\", 3);\n        new A();\n        new A(\"b\");\n    }\n}",
   "context": "",
   "answers": [
    "201"
   ],
   "accepted": [
    [
     "201"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "인수 수가 2→0→1",
   "traceSteps": [
    "인수 수가 2",
    "0",
    "1"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-11",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q115-11",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F(double n)\n    {\n        Console.Write(\"D\");\n    }\n\n    static void F(string n)\n    {\n        Console.Write(\"S\");\n    }\n\n    static void Main()\n    {\n        F(3);\n    }\n}",
   "context": "",
   "answers": [
    "D"
   ],
   "accepted": [
    [
     "D"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "int는 double로 자동 변환 가능",
   "traceSteps": [
    "int는 double로 자동 변환 가능"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-12",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q115-12",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F(int n)\n    {\n        Console.Write(\"I\");\n    }\n\n    static void F(double n)\n    {\n        Console.Write(\"D\");\n    }\n\n    static void Main()\n    {\n        F(5 / 2);\n        F(5 / 2.0);\n    }\n}",
   "context": "",
   "answers": [
    "ID"
   ],
   "accepted": [
    [
     "ID"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정수 몫 2→실수 몫 2.5",
   "traceSteps": [
    "정수 몫 2",
    "실수 몫 2.5"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-13",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q115-13",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F(int x)\n    {\n        Console.Write(x);\n    }\n\n    static void F(int x, int y)\n    {\n        Console.Write(x * y);\n    }\n\n    static void Main()\n    {\n        F(1, 2, 3);\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "세 인수 후보 없음",
   "traceSteps": [
    "세 인수 후보 없음"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS1501"
  },
  {
   "id": "Q115-14",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q115-14",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F(char c)\n    {\n        Console.Write(c);\n    }\n\n    static void F(string s)\n    {\n        Console.Write(s.Length);\n    }\n\n    static void Main()\n    {\n        F(\"A\");\n        F('A');\n    }\n}",
   "context": "",
   "answers": [
    "1A"
   ],
   "accepted": [
    [
     "1A"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "문자열은 길이 1→문자는 A",
   "traceSteps": [
    "문자열은 길이 1",
    "문자는 A"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-15",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q115-15",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static int F()\n    {\n        return 3;\n    }\n\n    static int F(int n)\n    {\n        return n + 1;\n    }\n\n    static void Main()\n    {\n        Console.Write(F(F()));\n    }\n}",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "무인수 3→한 인수 4",
   "traceSteps": [
    "무인수 3",
    "한 인수 4"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-16",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q115-16",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Program\n{\n    static void F(int x, double y)\n    {\n        Console.Write(1);\n    }\n\n    static void F(double x, int y)\n    {\n        Console.Write(2);\n    }\n\n    static void Main()\n    {\n        F(1, 1);\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "각 후보가 한 자리씩 더 적합해 모호하다",
   "traceSteps": [
    "각 후보가 한 자리씩 더 적합해 모호하다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0121"
  },
  {
   "id": "Q115-17",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q115-17",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "오버로딩에서 매개 변수 이름만 다르면 가능한가(예/아니오)",
   "code": "",
   "context": "",
   "answers": [
    "아니오"
   ],
   "accepted": [
    [
     "아니오"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "형식 목록이 같다",
   "traceSteps": [
    "형식 목록이 같다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-18",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q115-18",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "F(int), F(int,int), F(string) 중 인수 하나로 검토할 후보 수",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "개수가 맞는 두 선언이다",
   "traceSteps": [
    "개수가 맞는 두 선언이다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q115-19",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q115-19",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "1.0의 기본 형식 키워드",
   "code": "",
   "context": "",
   "answers": [
    "double"
   ],
   "accepted": [
    [
     "double"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "소수점이 있는 기본 리터럴이다",
   "traceSteps": [
    "소수점이 있는 기본 리터럴이다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-01",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q116-01",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "모든 인스턴스가 공유하는 필드 한정자 · 빈칸을 채우세요.",
   "code": "class A\n{\n    public ___1___ int count = 3;\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(A.count);\n    }\n}",
   "context": "",
   "answers": [
    "static"
   ],
   "accepted": [
    [
     "static"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "형식명으로 읽을 저장소다",
   "traceSteps": [
    "형식명으로 읽을 저장소다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-02",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q116-02",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "클래스 변수 접근에 쓸 형식명 · 빈칸을 채우세요.",
   "code": "class Bus\n{\n    public static int total = 5;\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(___1___.total);\n    }\n}",
   "context": "",
   "answers": [
    "Bus"
   ],
   "accepted": [
    [
     "Bus"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "인스턴스 이름으로 접근하지 않는다",
   "traceSteps": [
    "인스턴스 이름으로 접근하지 않는다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-03",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q116-03",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "생성마다 개수 1 증가, 후위 기호 · 빈칸을 채우세요.",
   "code": "class A\n{\n    public static int n;\n    public A()\n    {\n        n___1___;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new A();\n        Console.Write(A.n);\n    }\n}",
   "context": "",
   "answers": [
    "++"
   ],
   "accepted": [
    [
     "++"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "생성 시 공유 누적한다",
   "traceSteps": [
    "생성 시 공유 누적한다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-04",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q116-04",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "인스턴스 생성을 금지하는 클래스 한정자 · 빈칸을 채우세요.",
   "code": "___1___ class Calc\n{\n    public static int Add(int a, int b)\n    {\n        return a + b;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(Calc.Add(2, 3));\n    }\n}",
   "context": "",
   "answers": [
    "static"
   ],
   "accepted": [
    [
     "static"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정적 클래스에는 객체가 필요 없다",
   "traceSteps": [
    "정적 클래스에는 객체가 필요 없다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-05",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q116-05",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "정적 클래스 내부 메서드에 필요한 한정자 · 빈칸을 채우세요.",
   "code": "static class M\n{\n    public ___1___ int Mul(int a, int b)\n    {\n        return a * b;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(M.Mul(3, 4));\n    }\n}",
   "context": "",
   "answers": [
    "static"
   ],
   "accepted": [
    [
     "static"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정적 클래스에 인스턴스 메서드는 둘 수 없다",
   "traceSteps": [
    "정적 클래스에 인스턴스 메서드는 둘 수 없다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-06",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q116-06",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "계산기의 차를 반환할 식, a에서 b 빼기 · 빈칸을 채우세요.",
   "code": "static class CookMath\n{\n    public static int Subtract(int a, int b)\n    {\n        return ___1___;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(CookMath.Subtract(8, 3));\n    }\n}",
   "context": "",
   "answers": [
    "a-b"
   ],
   "accepted": [
    [
     "a-b"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "인수 순서대로 빼면 5다",
   "traceSteps": [
    "인수 순서대로 빼면 5다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-07",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "B",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q116-07",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "제곱근을 구하는 Math 메서드명 · 빈칸을 채우세요.",
   "code": "Console.Write(Math.___1___(81));",
   "context": "",
   "answers": [
    "Sqrt"
   ],
   "accepted": [
    [
     "Sqrt"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정적 호출로 양의 제곱근 9를 구한다",
   "traceSteps": [
    "정적 호출로 양의 제곱근 9를 구한다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-08",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q116-08",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "정적 메서드에서 전달된 객체의 s 필드 식 · 빈칸을 채우세요.",
   "code": "class Car\n{\n    public int s = 9;\n    public static int Read(Car c)\n    {\n        return ___1___;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(Car.Read(new Car()));\n    }\n}",
   "context": "",
   "answers": [
    "c.s"
   ],
   "accepted": [
    [
     "c.s"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "현재 객체가 없어 인수 c를 통해 읽는다",
   "traceSteps": [
    "현재 객체가 없어 인수 c를 통해 읽는다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-09",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q116-09",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public static int n;\n    public int id;\n    public A()\n    {\n        id = ++n;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a = new A(), b = new A();\n        Console.Write(a.id);\n        Console.Write(A.n);\n    }\n}",
   "context": "",
   "answers": [
    "12"
   ],
   "accepted": [
    [
     "12"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첫 id는 1로 남고 공유값은 2",
   "traceSteps": [
    "첫 id는 1로 남고 공유값은 2"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-10",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q116-10",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public static int n = 5;\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a = new A();\n        Console.Write(a.n);\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정적 필드를 객체로 한정했다",
   "traceSteps": [
    "정적 필드를 객체로 한정했다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0176"
  },
  {
   "id": "Q116-11",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q116-11",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "static class M\n{\n}\n\nclass Program\n{\n    static void Main()\n    {\n        new M();\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정적 클래스는 생성 불가",
   "traceSteps": [
    "정적 클래스는 생성 불가"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0712"
  },
  {
   "id": "Q116-12",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q116-12",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class Car\n{\n    int s;\n    public static int F()\n    {\n        return s;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(Car.F());\n    }\n}",
   "context": "",
   "answers": [
    ""
   ],
   "accepted": [
    [
     ""
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정적 문맥에 대상 객체가 없다",
   "traceSteps": [
    "정적 문맥에 대상 객체가 없다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "컴파일 오류",
   "finalLF": false,
   "diagnostic": "컴파일 진단 · CS0120"
  },
  {
   "id": "Q116-13",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "O",
   "difficulty": "보통",
   "originKind": "generated",
   "templateId": "Q116-13",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    public static int n;\n    public A()\n    {\n        n++;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        A a = new A();\n        A b = a;\n        Console.Write(A.n);\n    }\n}",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "참조 복사로 생성자가 재실행되지 않는다",
   "traceSteps": [
    "참조 복사로 생성자가 재실행되지 않는다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-14",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q116-14",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "static class M\n{\n    public static int Div(int a, int b)\n    {\n        return a / b;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(M.Div(8, 3));\n        Console.Write(M.Div(1, 0));\n    }\n}",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정수 몫 2 출력→0으로 나누기",
   "traceSteps": [
    "정수 몫 2 출력",
    "0으로 나누기"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "실행 중 예외",
   "finalLF": false,
   "diagnostic": "실행 중 예외 · DivideByZeroException"
  },
  {
   "id": "Q116-15",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "generated",
   "templateId": "Q116-15",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "class A\n{\n    static int n = 1;\n    public static int Get()\n    {\n        return n++;\n    }\n}\n\nclass Program\n{\n    static void Main()\n    {\n        Console.Write(A.Get());\n        Console.Write(A.Get());\n    }\n}",
   "context": "",
   "answers": [
    "12"
   ],
   "accepted": [
    [
     "12"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "생성 없이 공유값을 읽고 각각 증가",
   "traceSteps": [
    "생성 없이 공유값을 읽고 각각 증가"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-16",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "O",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q116-16",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "코드를 실행했을 때의 상태와 콘솔 출력을 적으세요.",
   "code": "Console.Write(Math.Pow(2, 3) + Math.Sqrt(16));",
   "context": "",
   "answers": [
    "12"
   ],
   "accepted": [
    [
     "12"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "거듭제곱 8과 제곱근 4의 합",
   "traceSteps": [
    "거듭제곱 8과 제곱근 4의 합"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-17",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q116-17",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "강의의 정적 계산기 클래스명",
   "code": "",
   "context": "",
   "answers": [
    "CookMath"
   ],
   "accepted": [
    [
     "CookMath"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "사칙연산을 클래스에 모은다",
   "traceSteps": [
    "사칙연산을 클래스에 모은다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-18",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q116-18",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "자동차 5대에 각각 speed 하나, static count 하나면 speed 저장소 수",
   "code": "",
   "context": "",
   "answers": [
    "5"
   ],
   "accepted": [
    [
     "5"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "개별 속도는 다섯 개다",
   "traceSteps": [
    "개별 속도는 다섯 개다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-19",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q116-19",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "계산기에서 Value로 수를 받는 증감 컨트롤 형식명",
   "code": "",
   "context": "",
   "answers": [
    "NumericUpDown"
   ],
   "accepted": [
    [
     "NumericUpDown"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "텍스트 대신 숫자를 조절한다",
   "traceSteps": [
    "텍스트 대신 숫자를 조절한다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "Q116-20",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "generated",
   "templateId": "Q116-20",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "Math에서 원주율을 제공하는 대문자 멤버",
   "code": "",
   "context": "",
   "answers": [
    "PI"
   ],
   "accepted": [
    [
     "PI"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정적 상수다",
   "traceSteps": [
    "정적 상수다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R07-01",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R07-01",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597.jpg · 292쪽 · 1번"
   ],
   "prompt": "다음 중 크기가 4인 배열을 선언하는 소스 코드로 알맞은 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "int[4] aa = new int[4];"
    },
    {
     "id": "2",
     "text": "int aa[] = new int[4];"
    },
    {
     "id": "3",
     "text": "int aa[4] = new int[];"
    },
    {
     "id": "4",
     "text": "int[] aa = new int[4];"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "형식에는 빈 대괄호, 생성식에는 크기 4를 둔다.",
   "traceSteps": [
    "형식에는 빈 대괄호, 생성식에는 크기 4를 둔다."
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R07-02",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "original",
   "templateId": "R07-02",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597.jpg · 292쪽 · 2번"
   ],
   "prompt": "크기가 5인 배열 값을 모두 더하는 소스 코드의 일부입니다. 빈칸에 알맞은 코드를 적어보세요.",
   "code": "int hap = 0;\nint i;\nfor (___1___)\n{\n    hap += aa[i];\n}",
   "context": "int[] aa는 5칸입니다. i를 0부터 1씩 증가시키고 후위 ++를 사용하세요.",
   "answers": [
    "i=0;i<5;i++"
   ],
   "accepted": [
    [
     "i=0;i<5;i++",
     "i=0;i<aa.Length;i++",
     "i=0;i<=4;i++"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "0에서 4까지만 누적한다. i는 이미 선언했다.",
   "traceSteps": [
    "0에서 4까지만 누적한다. i는 이미 선언했다."
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R07-03",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R07-03",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597.jpg · 292쪽 · 3번"
   ],
   "prompt": "크기가 4인 배열을 초기화하는 소스 코드로 알맞은 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "int[] aa = new {10, 20, 30, 40};"
    },
    {
     "id": "2",
     "text": "int aa[] = {10, 20, 30, 40};"
    },
    {
     "id": "3",
     "text": "int[] aa = {10, 20, 30, 40};"
    },
    {
     "id": "4",
     "text": "int aa = new {10, 20, 30, 40};"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정수 네 개를 중괄호 안에 열거하면 크기가 결정된다.",
   "traceSteps": [
    "정수 네 개를 중괄호 안에 열거하면 크기가 결정된다."
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R07-04",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R07-04",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597.jpg · 292쪽 · 4번"
   ],
   "prompt": "정수형 배열을 초기화하지 않았을 때의 경우로 알맞은 것을 고르세요. (new로 생성한 배열의 요소 기준)",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "모두 -1로 초기화된다."
    },
    {
     "id": "2",
     "text": "모두 0으로 초기화된다."
    },
    {
     "id": "3",
     "text": "모두 1로 초기화된다."
    },
    {
     "id": "4",
     "text": "문법상 오류가 발생한다."
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "생성 시 int 기본값은 0이다. 지역 배열 변수만 선언한 경우와 구별한다.",
   "traceSteps": [
    "생성 시 int 기본값은 0이다. 지역 배열 변수만 선언한 경우와 구별한다."
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R07-05",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "original",
   "templateId": "R07-05",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597.jpg · 292쪽 · 5번",
    "KakaoTalk_20261216_201318597_01.jpg · 293쪽 · 5번"
   ],
   "prompt": "크기가 10인 ary1과 ary2 배열에서 ary1[0]은 ary2[9]에, ary1[1]은 ary2[8]에, ary1[9]는 ary2[0]에 대입된다고 할 때 빈칸을 채우세요.",
   "code": "for (int i = 0; i < 10; i++)\n{\n    ary1[___1___] = ary2[___2___];\n}",
   "context": "",
   "answers": [
    "i",
    "9-i"
   ],
   "accepted": [
    [
     "i"
    ],
    [
     "9-i"
    ]
   ],
   "options": [],
   "grading": "review",
   "answerStatus": "검토 제외 · 풀이 의견",
   "needsReview": true,
   "explanation": "발문은 ary1을 읽어 ary2에 쓰지만 인쇄 코드는 반대다. 코드 기준 한 예는 i와 9-i다. 발문대로 고치면 ary2[9-i] = ary1[i]; 이다.",
   "traceSteps": [
    "발문은 ary1을 읽어 ary2에 쓰지만 인쇄 코드는 반대다. 코드 기준 한 예는 i와 9-i다. 발문대로 고치면 ary2[9-i] = ary1[i]; 이다."
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R07-06",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R07-06",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_01.jpg · 293쪽 · 6번"
   ],
   "prompt": "배열의 크기를 알아내는 소스 코드로 알맞은 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "배열_이름.Size()"
    },
    {
     "id": "2",
     "text": "배열_이름.Size"
    },
    {
     "id": "3",
     "text": "배열_이름.Length()"
    },
    {
     "id": "4",
     "text": "배열_이름.Length"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Length는 호출 괄호가 없는 속성이다.",
   "traceSteps": [
    "Length는 호출 괄호가 없는 속성이다."
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R07-07",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R07-07",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_01.jpg · 293쪽 · 7번"
   ],
   "prompt": "배열의 크기를 변경하는 소스 코드로 알맞은 것을 고르세요. (단, 배열의 기존 값은 그대로 유지되어야 한다.)",
   "code": "",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "Array.Resize(배열명, 새로운_크기)"
    },
    {
     "id": "2",
     "text": "Array.Size(ref 배열명, 새로운_크기)"
    },
    {
     "id": "3",
     "text": "Array.Resize(ref 배열명, 새로운_크기)"
    },
    {
     "id": "4",
     "text": "Array.Size(배열명, 새로운_크기)"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Resize는 ref로 배열 변수를 받아 공통 앞부분을 복사한다. 축소하면 잘린 부분은 사라진다.",
   "traceSteps": [
    "Resize는 ref로 배열 변수를 받아 공통 앞부분을 복사한다. 축소하면 잘린 부분은 사라진다."
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R07-08",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "original",
   "templateId": "R07-08",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_01.jpg · 293쪽 · 8번"
   ],
   "prompt": "ary 배열의 내용을 모두 출력하도록 빈칸에 코드를 적어보세요.",
   "code": "int[] ary = { 11, 22, 33, 44 };\nforeach (int ___1___)\n    Console.WriteLine(v);",
   "context": "",
   "answers": [
    "v in ary"
   ],
   "accepted": [
    [
     "v in ary"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "출력에서 v를 읽으므로 순회 변수도 v다. 11, 22, 33, 44가 한 줄씩 나온다.",
   "traceSteps": [
    "출력에서 v를 읽으므로 순회 변수도 v다. 11, 22, 33, 44가 한 줄씩 나온다."
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": true
  },
  {
   "id": "R07-09",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R07-09",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_01.jpg · 293쪽 · 9번"
   ],
   "prompt": "5행 6열 크기의 2차원 배열을 선언하는 소스 코드를 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "int[,] ary = new int[5, 6];"
    },
    {
     "id": "2",
     "text": "int[5, 6] ary = new int[,];"
    },
    {
     "id": "3",
     "text": "int[][] ary = new int[5][6];"
    },
    {
     "id": "4",
     "text": "int[5][6] ary = new int[][];"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "형식에 쉼표 하나, 생성할 때 행 5와 열 6을 차례로 쓴다.",
   "traceSteps": [
    "형식에 쉼표 하나, 생성할 때 행 5와 열 6을 차례로 쓴다."
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R07-10",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R07-10",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_02.jpg · 294쪽 · 10번"
   ],
   "prompt": "스택에 관한 설명으로 거리가 먼 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "Last In First Out 구조이다."
    },
    {
     "id": "2",
     "text": "입력 순서와 출력 순서가 반대이다."
    },
    {
     "id": "3",
     "text": "데이터를 넣는 것을 push라고 부른다."
    },
    {
     "id": "4",
     "text": "데이터를 빼는 것을 get이라고 부른다."
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "마지막으로 push한 항목을 먼저 뺀다. 제거 연산 이름은 pop이다.",
   "traceSteps": [
    "마지막으로 push한 항목을 먼저 뺀다. 제거 연산 이름은 pop이다."
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R07-11",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "S",
   "difficulty": "심화",
   "originKind": "original",
   "templateId": "R07-11",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_02.jpg · 294쪽 · 11번"
   ],
   "prompt": "[심화] [프로그램 2]를 수정해서 X, Y좌표가 가장 작은 거북이부터 정렬한 후 거북이끼리 선을 긋는 프로그램을 작성해보세요. (10, 10), (-100, -50), (50, 10)을 X+Y로 정렬하는 예입니다. 그림은 거북이 열 마리를 연결합니다.",
   "code": "힌트 1  turtleAry의 0번 X와 1번 Y 합으로 오름차순 정렬\n힌트 2  첫 거북이에서 시작\n힌트 3  앞 거북이의 좌표 보관",
   "context": "교재 예시 순서　(-100, -50), (10, 10), (50, 10)",
   "answers": [
    "for(int i=0;i<n;i++) for(int j=i+1;j<n;j++)\n if(t[i,0]+t[i,1]>t[j,0]+t[j,1])\n  for(int k=0;k<6;k++){int v=t[i,k];t[i,k]=t[j,k];t[j,k]=v;}\nfor(int i=1;i<n;i++) Draw(t[i-1,0],t[i-1,1],t[i,0],t[i,1]);"
   ],
   "accepted": [
    [
     "for(int i=0;i<n;i++) for(int j=i+1;j<n;j++)\n if(t[i,0]+t[i,1]>t[j,0]+t[j,1])\n  for(int k=0;k<6;k++){int v=t[i,k];t[i,k]=t[j,k];t[j,k]=v;}\nfor(int i=1;i<n;i++) Draw(t[i-1,0],t[i-1,1],t[i,0],t[i,1]);"
    ]
   ],
   "options": [],
   "grading": "self",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "X+Y가 -150, 20, 60 순인지 확인한다. 여섯 열을 함께 교환하고 첫 점에서 시작해 이전 좌표와 다음 좌표를 잇는다. t는 거북이 표, n은 행 수, Draw는 선 그리기를 뜻하는 의사 호출이다.",
   "traceSteps": [
    "X+Y가 -150, 20, 60 순인지 확인한다. 여섯 열을 함께 교환하고 첫 점에서 시작해 이전 좌표와 다음 좌표를 잇는다. t는 거북이 표, n은 행 수, Draw는 선 그리기를 뜻하는 의사 호출이다."
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false,
   "rubric": "X+Y가 -150, 20, 60 순인지 확인한다. 여섯 열을 함께 교환하고 첫 점에서 시작해 이전 좌표와 다음 좌표를 잇는다. t는 거북이 표, n은 행 수, Draw는 선 그리기를 뜻하는 의사 호출이다."
  },
  {
   "id": "R08-01",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R08-01",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_03.jpg · 345쪽 · 1번"
   ],
   "prompt": "문자열의 크기를 알아내는 코드로 알맞은 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "문자열.Size()"
    },
    {
     "id": "2",
     "text": "문자열.Size"
    },
    {
     "id": "3",
     "text": "문자열.Length()"
    },
    {
     "id": "4",
     "text": "문자열.Length"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "문자열도 Length 속성을 읽는다. 괄호는 붙이지 않는다.",
   "traceSteps": [
    "문자열도 Length 속성을 읽는다. 괄호는 붙이지 않는다."
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R08-02",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "original",
   "templateId": "R08-02",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_03.jpg · 345쪽 · 2번"
   ],
   "prompt": "입력된 문자열 중 'n'을 '&'로 변경합니다. 빈칸에 공통으로 들어갈 코드를 적어보세요.",
   "code": "string str = \"For Beginner\";\nfor (int i = 0; i < str.Length; i++)\n{\n    if (___1___ == 'n')\n        Console.Write(\"{0}\", '&');\n    else\n        Console.Write(\"{0}\", ___2___);\n}",
   "context": "",
   "answers": [
    "str[i]",
    "str[i]"
   ],
   "accepted": [
    [
     "str[i]"
    ],
    [
     "str[i]"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "각 문자를 읽어 n이면 &를 출력하고 나머지는 그대로 쓴다. 결과는 For Begi&&er다.",
   "traceSteps": [
    "각 문자를 읽어 n이면 &를 출력하고 나머지는 그대로 쓴다. 결과는 For Begi&&er다."
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R08-03",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "81",
    "82",
    "83"
   ],
   "type": "T",
   "difficulty": "보통",
   "originKind": "original",
   "templateId": "R08-03",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_03.jpg · 345쪽 · 3번"
   ],
   "prompt": "각 문항이 설명하는 문자열 메서드를 보기에서 골라 적어보세요.",
   "code": "StartsWith(), EndsWith(), IndexOf(), LastIndexOf(), Replace(), Substring(), Split(), ToUpper(), ToLower(), Trim(), CompareTo(), Contains()",
   "context": "",
   "answers": [
    "ToLower",
    "Replace",
    "Trim",
    "Contains",
    "LastIndexOf",
    "EndsWith",
    "Split"
   ],
   "accepted": [
    [
     "ToLower",
     "ToLower()"
    ],
    [
     "Replace",
     "Replace()"
    ],
    [
     "Trim",
     "Trim()"
    ],
    [
     "Contains",
     "Contains()"
    ],
    [
     "LastIndexOf",
     "LastIndexOf()"
    ],
    [
     "EndsWith",
     "EndsWith()"
    ],
    [
     "Split",
     "Split()"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "소문자화, 치환, 양끝 공백 제거, 포함 여부, 마지막 위치, 접미사 검사, 분리 순이다. 포함 여부와 위치는 반환형이 다르다.",
   "traceSteps": [
    "소문자화, 치환, 양끝 공백 제거, 포함 여부, 마지막 위치, 접미사 검사, 분리 순이다. 포함 여부와 위치는 반환형이 다르다."
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [
    "영문 소문자로 변경",
    "내용을 바꿈",
    "앞뒤 공백 제거",
    "특정 문자열 포함 여부",
    "여러 번 중 마지막 위치",
    "특정 문자열로 끝나는지",
    "특정 문자로 분리"
   ],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R08-04",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "M",
   "difficulty": "심화",
   "originKind": "original",
   "templateId": "R08-04",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_04.jpg · 346쪽 · 4번"
   ],
   "prompt": "문자열이 모두 숫자로만 구성되었는지 확인합니다. 빈칸에 들어갈 코드가 차례대로 나열된 것을 고르세요.",
   "code": "string str = \"12345678\";\nbook ok = true;\nforeach (char c in str)\n{\n    if (___1___) ok = false;\n}\nif (___2___) Console.WriteLine(\"모두 숫자.\");\nelse Console.WriteLine(\"일부 문자.\");",
   "context": "인쇄 상태를 그대로 살린 검토용 문항입니다.",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "!Char.IsDigit(c), ok"
    },
    {
     "id": "2",
     "text": "!Char.IsDigit(c), !ok"
    },
    {
     "id": "3",
     "text": "Char.IsDigit(c), !ok"
    },
    {
     "id": "4",
     "text": "Char.IsDigit(c), ok"
    }
   ],
   "grading": "review",
   "answerStatus": "검토 제외 · 풀이 의견",
   "needsReview": true,
   "explanation": "인쇄된 book은 bool로 고쳐야 한다. 숫자가 아닌 경우에만 ok를 false로 내리고 마지막에 ok를 검사한다.",
   "traceSteps": [
    "인쇄된 book은 bool로 고쳐야 한다. 숫자가 아닌 경우에만 ok를 false로 내리고 마지막에 ok를 검사한다."
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": true,
   "diagnostic": "컴파일 진단 · CS0246"
  },
  {
   "id": "R08-05",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R08-05",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_04.jpg · 346쪽 · 5번"
   ],
   "prompt": "메서드에 관한 내용으로 가장 거리가 먼 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "메서드를 다른 언어에서는 함수로도 부른다."
    },
    {
     "id": "2",
     "text": "메서드는 커피 자판기와 비유할 수 있다."
    },
    {
     "id": "3",
     "text": "메서드는 매개 변수가 반드시 1개 이상 있어야 한다."
    },
    {
     "id": "4",
     "text": "메서드의 데이터형과 반환값의 데이터형은 동일해야 한다."
    }
   ],
   "grading": "review",
   "answerStatus": "검토 제외 · 풀이 의견",
   "needsReview": true,
   "explanation": "무인수 메서드도 가능해 ③이 출제 의도로 보인다. ④도 엄밀히는 반환식이 반환형으로 암시적 변환 가능하면 되므로 복수 해석이 생긴다.",
   "traceSteps": [
    "무인수 메서드도 가능해 ③이 출제 의도로 보인다. ④도 엄밀히는 반환식이 반환형으로 암시적 변환 가능하면 되므로 복수 해석이 생긴다."
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R08-06",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "T",
   "difficulty": "보통",
   "originKind": "original",
   "templateId": "R08-06",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_04.jpg · 346쪽 · 6번"
   ],
   "prompt": "입력된 두 값을 더해서 반환하는 메서드이지만 문법적 오류가 발생한 상태입니다. 오류가 발생한 원인에 대해 간단히 설명해보세요.",
   "code": "static double Add(int v1, int v2)\n{\n    int result;\n    result = v1 + v2;\n    return result;\n}",
   "context": "",
   "answers": [
    "문법 오류 없음"
   ],
   "accepted": [
    [
     "문법 오류 없음"
    ]
   ],
   "options": [],
   "grading": "review",
   "answerStatus": "검토 제외 · 풀이 의견",
   "needsReview": true,
   "explanation": "두 int의 합을 int에 저장하고 반환할 때 double로 암시적 변환한다. 제시 코드에는 주장한 오류가 없다.",
   "traceSteps": [
    "두 int의 합을 int에 저장하고 반환할 때 double로 암시적 변환한다. 제시 코드에는 주장한 오류가 없다."
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R08-07",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "original",
   "templateId": "R08-07",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_05.jpg · 347쪽 · 7번"
   ],
   "prompt": "다음에 제시된 소스 코드의 실행 결과를 적어보세요.",
   "code": "static int value = 100;\nstatic void Func1()\n{\n    value = 200;\n    Console.WriteLine(\"{0}\", value);\n}\nstatic void Main(string[] args)\n{\n    Func1();\n    Console.WriteLine(\"{0}\", value);\n}",
   "context": "Program 클래스 내부입니다.",
   "answers": [
    "200\n200"
   ],
   "accepted": [
    [
     "200\n200"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Func1 안에 새 지역 선언이 없어 공유 필드가 100에서 200으로 바뀐다. Main도 200을 읽는다.",
   "traceSteps": [
    "Func1 안에 새 지역 선언이 없어 공유 필드가 100에서 200으로 바뀐다. Main도 200을 읽는다."
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": true
  },
  {
   "id": "R08-08",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R08-08",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_05.jpg · 347쪽 · 8번"
   ],
   "prompt": "반환값과 관련된 메서드입니다. 문법상 오류인 코드를 고르세요.",
   "code": "static double value;  // 전역 변수",
   "context": "",
   "answers": [
    "0"
   ],
   "accepted": [
    [
     "0"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "double Func() { return value; }"
    },
    {
     "id": "2",
     "text": "double Func() { return 3.14; }"
    },
    {
     "id": "3",
     "text": "double Func() { return 3; }"
    },
    {
     "id": "4",
     "text": "double Func() { return 3 * value; }"
    }
   ],
   "grading": "review",
   "answerStatus": "검토 제외 · 풀이 의견",
   "needsReview": true,
   "explanation": "각 보기를 따로 정의하면 모두 유효하다. 3도 double로 암시적 변환되고 3 * value도 double이다.",
   "traceSteps": [
    "각 보기를 따로 정의하면 모두 유효하다. 3도 double로 암시적 변환되고 3 * value도 double이다."
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R08-09",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R08-09",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_05.jpg · 347쪽 · 9번"
   ],
   "prompt": "반환할 값이 2개인 메서드의 반환 방법으로 알맞은 것을 고르세요.",
   "code": "",
   "context": "각 보기를 int[] 반환 메서드 안에 넣는 경우를 비교하세요.",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "return 100, 200;"
    },
    {
     "id": "2",
     "text": "return 100 200;"
    },
    {
     "id": "3",
     "text": "return [100, 200];"
    },
    {
     "id": "4",
     "text": "return new int[] {100, 200};"
    }
   ],
   "grading": "review",
   "answerStatus": "검토 제외 · 풀이 의견",
   "needsReview": true,
   "explanation": "교재의 int[] 문맥은 ④다. C# 12 이상에서 int[] 반환형이면 ③ 컬렉션 식도 유효하다. 버전을 지정하지 않아 제외했다.",
   "traceSteps": [
    "교재의 int[] 문맥은 ④다. C# 12 이상에서 int[] 반환형이면 ③ 컬렉션 식도 유효하다. 버전을 지정하지 않아 제외했다."
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R08-10",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "O",
   "difficulty": "심화",
   "originKind": "original",
   "templateId": "R08-10",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_06.jpg · 348쪽 · 10번"
   ],
   "prompt": "실행 결과로 출력되는 값을 차례대로 적어보세요.",
   "code": "static void Func(ref int n1, int n2)\n{\n    n1 ++;\n    n2 ++;\n}\nstatic void Main(string[] args)\n{\n    int n1 = 10, n2 = 20;\n    Func(ref n1, n2);\n    Console.WriteLine(\"{0} {1}\", n1, n2);\n}",
   "context": "Program 클래스 내부입니다.",
   "answers": [
    "11 20"
   ],
   "accepted": [
    [
     "11 20"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "n1은 ref라 호출자의 10이 11이 된다. n2는 복사본만 21이고 호출자는 20이다.",
   "traceSteps": [
    "n1은 ref라 호출자의 10이 11이 된다. n2는 복사본만 21이고 호출자는 20이다."
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": true
  },
  {
   "id": "R08-11",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "S",
   "difficulty": "심화",
   "originKind": "original",
   "templateId": "R08-11",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_06.jpg · 348쪽 · 11번"
   ],
   "prompt": "[심화] 〈현재 시각〉 버튼을 클릭하면 거북이가 현재 시각의 시, 분, 초를 그리도록 작성하세요. 오전은 시침이 파란색, 오후는 빨간색입니다. 화면을 초기화하고 GetTime()으로 크기 3인 배열을 받으세요. 눈금 12개를 그린 뒤 세 바늘의 길이와 두께를 다르게 하세요.",
   "code": "힌트 1  시 12등분, 분·초 60등분\n힌트 2  시침에 분·초, 분침에 초 반영\n힌트 3  DateTime.Now, 인쇄의 dataTime.Hour는 dateTime.Hour로 통일",
   "context": "인쇄 힌트 3에는 dataTime.Hour가 섞여 있습니다. 풀이에서는 같은 시각 변수로 통일합니다.",
   "answers": [
    "int[] GetTime(){DateTime t=DateTime.Now;return new int[]{t.Hour,t.Minute,t.Second};}\nClear(); int[] a=GetTime();\nfor(int i=0;i<12;i++) Tick(i*30);\nHand(a[0]%12*30+a[1]*0.5+a[2]/120.0,50,6,a[0]<12?\"Blue\":\"Red\");\nHand(6*a[1]+a[2]/10.0,70,3,\"Black\");\nHand(6*a[2],90,1,\"Black\");"
   ],
   "accepted": [
    [
     "int[] GetTime(){DateTime t=DateTime.Now;return new int[]{t.Hour,t.Minute,t.Second};}\nClear(); int[] a=GetTime();\nfor(int i=0;i<12;i++) Tick(i*30);\nHand(a[0]%12*30+a[1]*0.5+a[2]/120.0,50,6,a[0]<12?\"Blue\":\"Red\");\nHand(6*a[1]+a[2]/10.0,70,3,\"Black\");\nHand(6*a[2],90,1,\"Black\");"
    ]
   ],
   "options": [],
   "grading": "self",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "시각은 한 번 읽는다. Clear, Tick, Hand는 화면 초기화, 눈금, 바늘의 의사 호출이다. 18시 48분 9초로 점검하면 시침 204.075도, 분침 288.9도, 초침 54도다. 정수 나눗셈을 피한다.",
   "traceSteps": [
    "시각은 한 번 읽는다. Clear, Tick, Hand는 화면 초기화, 눈금, 바늘의 의사 호출이다. 18시 48분 9초로 점검하면 시침 204.075도, 분침 288.9도, 초침 54도다. 정수 나눗셈을 피한다."
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false,
   "rubric": "시각은 한 번 읽는다. Clear, Tick, Hand는 화면 초기화, 눈금, 바늘의 의사 호출이다. 18시 48분 9초로 점검하면 시침 204.075도, 분침 288.9도, 초침 54도다. 정수 나눗셈을 피한다."
  },
  {
   "id": "R09-01",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R09-01",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_07.jpg · 396쪽 · 1번"
   ],
   "prompt": "윈폼 프로젝트를 생성하기 위한 템플릿으로 알맞은 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "콘솔 앱"
    },
    {
     "id": "2",
     "text": "콘솔 앱(.NET Framework)"
    },
    {
     "id": "3",
     "text": "Windows Forms 앱(.NET Framework)"
    },
    {
     "id": "4",
     "text": "Windows 앱"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "강의에서 고른 Windows Forms 앱의 .NET Framework 버전이다.",
   "traceSteps": [
    "강의에서 고른 Windows Forms 앱의 .NET Framework 버전이다."
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R09-02",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R09-02",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_07.jpg · 396쪽 · 2번"
   ],
   "prompt": "윈폼의 속성을 변경하는 방법에 관한 설명으로 거리가 먼 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "윈폼을 클릭하면 오른쪽에 [속성] 창이 나온다."
    },
    {
     "id": "2",
     "text": "윈폼을 더블클릭하면 속성 중 기본으로 설정된 항목이 자동 선택된다."
    },
    {
     "id": "3",
     "text": "[속성] 창에서 폰트, 색상, 크기 등을 변경할 수 있다."
    },
    {
     "id": "4",
     "text": "[속성] 창에서 (Name) 속성 및 (Text) 속성을 변경할 수 있다."
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "폼 빈 곳을 더블클릭하면 기본 Load 처리기가 열린다. 속성 변경은 속성 창에서 한다.",
   "traceSteps": [
    "폼 빈 곳을 더블클릭하면 기본 Load 처리기가 열린다. 속성 변경은 속성 창에서 한다."
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R09-03",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R09-03",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_07.jpg · 396쪽 · 3번"
   ],
   "prompt": "윈폼에 Button을 추가하는 방법에 관한 설명으로 거리가 먼 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "[도구 상자]의 [공용 컨트롤]에 Button이 있다."
    },
    {
     "id": "2",
     "text": "[공용 컨트롤]의 Button을 더블클릭하면 자동으로 윈폼 화면으로 들어온다."
    },
    {
     "id": "3",
     "text": "추가 후 BackColor, ForeColor, Font 등을 조절할 수 있다."
    },
    {
     "id": "4",
     "text": "Button은 윈폼 화면에 최대 3개까지만 추가할 수 있다."
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "도구 상자로 여러 번 추가할 수 있다. 세 개로 제한되지 않는다.",
   "traceSteps": [
    "도구 상자로 여러 번 추가할 수 있다. 세 개로 제한되지 않는다."
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R09-04",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R09-04",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_07.jpg · 396쪽 · 4번"
   ],
   "prompt": "윈폼의 빈 곳을 더블클릭하면 자동으로 완성되는 메서드를 고르세요. 폼 이름은 MyForm입니다.",
   "code": "",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "Load.MyForm()"
    },
    {
     "id": "2",
     "text": "MyForm.Load()"
    },
    {
     "id": "3",
     "text": "Load_MyForm()"
    },
    {
     "id": "4",
     "text": "MyForm_Load()"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "기본 이름은 폼 이름 뒤에 _Load를 붙인다. 실제 처리기에는 이벤트 인수가 있다.",
   "traceSteps": [
    "기본 이름은 폼 이름 뒤에 _Load를 붙인다. 실제 처리기에는 이벤트 인수가 있다."
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R09-05",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R09-05",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_07.jpg · 396쪽 · 5번"
   ],
   "prompt": "터틀 그래픽을 사용하기 위해 윈폼 코드의 제일 상단에 써줘야 하는 문장으로 알맞은 것을 고르세요.",
   "code": "",
   "context": "교재에서 사용하는 외부 라이브러리 이름을 기준으로 판단하세요.",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "import Nakov.TurtleGraphics"
    },
    {
     "id": "2",
     "text": "use Nakov.TurtleGraphics"
    },
    {
     "id": "3",
     "text": "include Nakov.TurtleGraphics"
    },
    {
     "id": "4",
     "text": "using Nakov.TurtleGraphics"
    }
   ],
   "grading": "review",
   "answerStatus": "검토 제외 · 풀이 의견",
   "needsReview": true,
   "explanation": "키워드는 using이다. 인쇄 보기에는 종결 기호가 없다. 라이브러리를 참조한 뒤 using Nakov.TurtleGraphics; 로 쓴다.",
   "traceSteps": [
    "키워드는 using이다. 인쇄 보기에는 종결 기호가 없다. 라이브러리를 참조한 뒤 using Nakov.TurtleGraphics; 로 쓴다."
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R09-06",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "T",
   "difficulty": "보통",
   "originKind": "original",
   "templateId": "R09-06",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_08.jpg · 397쪽 · 6번"
   ],
   "prompt": "각 문항이 설명하는 속성으로 알맞은 것을 보기에서 골라 적어보세요.",
   "code": "BackColor, Background, Foreground, TextColor, ButtonColor, ForeColor, Width, Height, Count, Size, Volume, Location, Text, String, Name, Font",
   "context": "",
   "answers": [
    "Location",
    "ForeColor",
    "BackColor",
    "Text",
    "Size"
   ],
   "accepted": [
    [
     "Location"
    ],
    [
     "ForeColor"
    ],
    [
     "BackColor"
    ],
    [
     "Text"
    ],
    [
     "Size"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "위치는 좌표, 글자색은 전경, 배경은 뒤쪽, 글자는 표시 문구, 크기는 폭과 높이의 쌍이다.",
   "traceSteps": [
    "위치는 좌표, 글자색은 전경, 배경은 뒤쪽, 글자는 표시 문구, 크기는 폭과 높이의 쌍이다."
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [
    "버튼의 위치",
    "버튼의 글자 색상",
    "버튼의 배경 색상",
    "버튼의 글자",
    "버튼의 크기"
   ],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R09-07",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R09-07",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_08.jpg · 397쪽 · 7번"
   ],
   "prompt": "디자인 창에서 버튼을 더블클릭하면 자동 생성되는 기본 이벤트를 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "버튼이름_Press()"
    },
    {
     "id": "2",
     "text": "버튼이름_Click()"
    },
    {
     "id": "3",
     "text": "버튼이름_DoubleClick()"
    },
    {
     "id": "4",
     "text": "버튼이름_Enter()"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "설계 도중의 더블클릭으로 실행 중의 Click 처리기를 만든다.",
   "traceSteps": [
    "설계 도중의 더블클릭으로 실행 중의 Click 처리기를 만든다."
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R09-08",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "original",
   "templateId": "R09-08",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_08.jpg · 397쪽 · 8번"
   ],
   "prompt": "아이디와 비밀번호가 일치하면 윈폼 창을 닫는 코드입니다. 빈칸에 들어갈 코드를 적어보세요.",
   "code": "if (tb_id.Text == \"\" || tb_pass.Text == \"\")\n    MessageBox.Show(\"아이디와 비밀번호를 입력하세요\");\nelse\n{\n    if (tb_id.Text == \"hanbit\" && tb_pass.Text == \"css\")\n    {\n        MessageBox.Show(tb_id.Text + \"님 어서오세요~ 지금 창을 닫습니다.\");\n        ___1___;\n    }\n    else\n        MessageBox.Show(\"아이디와 비밀번호를 다시 확인하세요.\");\n}",
   "context": "Form의 인스턴스 클릭 처리기 내부입니다. tb_id와 tb_pass는 TextBox입니다. 실제 서비스가 아닌 교재의 조건문 실습입니다.",
   "answers": [
    "this.Close()"
   ],
   "accepted": [
    [
     "this.Close()",
     "Close()"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "빈 입력을 거른 뒤 두 값 모두 맞으면 안내를 띄우고 현재 폼을 닫는다. 세미콜론은 이미 있다.",
   "traceSteps": [
    "빈 입력을 거른 뒤 두 값 모두 맞으면 안내를 띄우고 현재 폼을 닫는다. 세미콜론은 이미 있다."
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R09-09",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "92",
    "93"
   ],
   "type": "T",
   "difficulty": "보통",
   "originKind": "original",
   "templateId": "R09-09",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_09.jpg · 398쪽 · 9번"
   ],
   "prompt": "각 문항이 설명하는 컨트롤에 해당하는 것을 보기에서 골라 적어보세요.",
   "code": "Label, TextBox, Button, CheckBox, RadioButton, GroupBox, RichTextBox, ComboBox, ListBox, DateTimePicker, MaskedTextBox",
   "context": "",
   "answers": [
    "MaskedTextBox",
    "GroupBox",
    "RichTextBox",
    "CheckBox",
    "ComboBox"
   ],
   "accepted": [
    [
     "MaskedTextBox"
    ],
    [
     "GroupBox"
    ],
    [
     "RichTextBox"
    ],
    [
     "CheckBox"
    ],
    [
     "ComboBox"
    ]
   ],
   "options": [],
   "grading": "review",
   "answerStatus": "검토 제외 · 풀이 의견",
   "needsReview": true,
   "explanation": "입력 마스크, 묶음, 여러 줄, 복수 체크, 펼침 목록 순이다. 세 번째는 Multiline=true인 TextBox도 가능하고 ListBox도 설정에 따라 다중 선택할 수 있다.",
   "traceSteps": [
    "입력 마스크, 묶음, 여러 줄, 복수 체크, 펼침 목록 순이다. 세 번째는 Multiline=true인 TextBox도 가능하고 ListBox도 설정에 따라 다중 선택할 수 있다."
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [
    "날짜·숫자·우편번호·전화번호 등을 지정 입력",
    "다른 컨트롤을 묶음",
    "여러 줄의 글자 입력",
    "여러 개를 동시에 선택",
    "항목들이 펼쳐지면 하나 선택"
   ],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R09-10",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "T",
   "difficulty": "보통",
   "originKind": "original",
   "templateId": "R09-10",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_09.jpg · 398쪽 · 10번"
   ],
   "prompt": "각 문항이 설명하는 마우스 이벤트를 보기에서 골라 적어보세요.",
   "code": "Click, DoubleClick, MouseCaptureChanged, MouseDown, MouseEnter, MouseHover, MouseLeave, MouseMove, MouseUp",
   "context": "",
   "answers": [
    "MouseEnter",
    "MouseLeave",
    "MouseUp",
    "DoubleClick",
    "MouseHover"
   ],
   "accepted": [
    [
     "MouseEnter"
    ],
    [
     "MouseLeave"
    ],
    [
     "MouseUp"
    ],
    [
     "DoubleClick"
    ],
    [
     "MouseHover"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "진입과 이탈은 경계 통과, Up은 버튼 해제, DoubleClick은 두 번 클릭, Hover는 일정 시간 머무르는 경우다.",
   "traceSteps": [
    "진입과 이탈은 경계 통과, Up은 버튼 해제, DoubleClick은 두 번 클릭, Hover는 일정 시간 머무르는 경우다."
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [
    "컨트롤에 올라갈 때",
    "컨트롤 밖으로 나갈 때",
    "마우스 버튼을 뗄 때",
    "더블클릭할 때",
    "일정 시간 컨트롤 내부에 고정될 때"
   ],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R09-11",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R09-11",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_09.jpg · 398쪽 · 11번"
   ],
   "prompt": "키보드 이벤트 메서드의 파라미터 중 키보드와 관련된 정보를 포함하는 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "3"
   ],
   "accepted": [
    [
     "3"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "EventArgs e"
    },
    {
     "id": "2",
     "text": "KeyEvent e"
    },
    {
     "id": "3",
     "text": "KeyEventArgs e"
    },
    {
     "id": "4",
     "text": "KeyBoardArgs e"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "KeyDown과 KeyUp의 두 번째 인수는 KeyEventArgs 형식이다.",
   "traceSteps": [
    "KeyDown과 KeyUp의 두 번째 인수는 KeyEventArgs 형식이다."
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R09-12",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R09-12",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_09.jpg · 398쪽 · 12번"
   ],
   "prompt": "메뉴 및 대화 상자와 관련된 설명으로 거리가 먼 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "메뉴는 도구 모음의 MenuStrip 컨트롤을 사용한다."
    },
    {
     "id": "2",
     "text": "메뉴 이름이 [저장]이라면 선택할 때 발생되는 메서드 이름은 저장ToolStripMenuItem_Select()가 된다."
    },
    {
     "id": "3",
     "text": "파일 열기 대화 상자는 OpenFileDialog다."
    },
    {
     "id": "4",
     "text": "색상 선택 대화 상자는 ColorDialog다."
    },
    {
     "id": "5",
     "text": "폴더 선택 대화 상자는 FolderBrowserDialog다."
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "메뉴 항목의 기본 실행은 Click에 연결한다. Select라는 이름으로 자동 생성되는 것이 아니다.",
   "traceSteps": [
    "메뉴 항목의 기본 실행은 Click에 연결한다. Select라는 이름으로 자동 생성되는 것이 아니다."
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R11-01",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R11-01",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_10.jpg · 500쪽 · 1번"
   ],
   "prompt": "객체지향과 관련된 설명으로 거리가 먼 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "4"
   ],
   "accepted": [
    [
     "4"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "클래스는 객체지향에서 중요한 개념이다."
    },
    {
     "id": "2",
     "text": "C++, 자바 등도 객체지향을 지원한다."
    },
    {
     "id": "3",
     "text": "C#은 완전한 객체지향 언어이다."
    },
    {
     "id": "4",
     "text": "파이썬은 객체지향을 지원하지 않는다."
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "파이썬도 클래스와 객체를 지원한다. ③은 교재의 분류 표현이다.",
   "traceSteps": [
    "파이썬도 클래스와 객체를 지원한다. ③은 교재의 분류 표현이다."
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R11-02",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "original",
   "templateId": "R11-02",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_10.jpg · 500쪽 · 2번"
   ],
   "prompt": "자동차(Car) 클래스에 속도(speed) 속성과 속도 올리기(UpSpeed) 메서드를 생성합니다. 빈칸에 알맞은 코드를 적어보세요.",
   "code": "class ___1___\n{\n    public int ___2___;\n    public void ___3___(int value)\n    {\n        speed = speed + value;\n    }\n}",
   "context": "",
   "answers": [
    "Car",
    "speed",
    "UpSpeed"
   ],
   "accepted": [
    [
     "Car"
    ],
    [
     "speed"
    ],
    [
     "UpSpeed"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "클래스, int 필드, void 메서드 순이다. speed는 코드상 필드이며 기존 값에 value를 더한다.",
   "traceSteps": [
    "클래스, int 필드, void 메서드 순이다. speed는 코드상 필드이며 기존 값에 value를 더한다."
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R11-03",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R11-03",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_10.jpg · 500쪽 · 3번"
   ],
   "prompt": "자동차(Car) 클래스의 인스턴스를 생성하는 소스 코드를 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "Car myCar1 = new Car();"
    },
    {
     "id": "2",
     "text": "Car myCar1 = Car();"
    },
    {
     "id": "3",
     "text": "Car myCar1; myCar1 = Car();"
    },
    {
     "id": "4",
     "text": "new myCar1 = Car();"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "형식 Car의 변수를 선언하고 new로 무인수 생성자를 호출한다.",
   "traceSteps": [
    "형식 Car의 변수를 선언하고 new로 무인수 생성자를 호출한다."
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R11-04",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R11-04",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_10.jpg · 500쪽 · 4번"
   ],
   "prompt": "필드 및 메서드를 사용하는 방법으로 알맞은 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "3,4"
   ],
   "accepted": [
    [
     "3,4"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "인스턴스_이름.필드_이름() 형식으로 사용한다."
    },
    {
     "id": "2",
     "text": "인스턴스_이름().메서드_이름 형식으로 사용한다."
    },
    {
     "id": "3",
     "text": "인스턴스_이름.메서드_이름() 형식으로 사용한다."
    },
    {
     "id": "4",
     "text": "인스턴스_이름.필드_이름 형식으로 사용한다."
    }
   ],
   "grading": "review",
   "answerStatus": "검토 제외 · 풀이 의견",
   "needsReview": true,
   "explanation": "인수 없는 메서드는 ③처럼 호출하고 일반 필드는 ④처럼 읽는다. 복수 정답 안내가 없다.",
   "traceSteps": [
    "인수 없는 메서드는 ③처럼 호출하고 일반 필드는 ④처럼 읽는다. 복수 정답 안내가 없다."
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R11-05",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "T",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R11-05",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_11.jpg · 501쪽 · 5번"
   ],
   "prompt": "클래스를 사용하는 단계를 알맞게 나열해보세요. (알파벳을 붙여서 입력)",
   "code": "A. 인스턴스 생성\nB. 클래스 선언\nC. 필드 / 메서드 사용",
   "context": "",
   "answers": [
    "BAC"
   ],
   "accepted": [
    [
     "BAC"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "B로 형식을 먼저 정의하고 A로 생성해 C에서 사용한다.",
   "traceSteps": [
    "B로 형식을 먼저 정의하고 A로 생성해 C에서 사용한다."
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R11-06",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R11-06",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_11.jpg · 501쪽 · 6번"
   ],
   "prompt": "GET○○○() 및 SET○○○() 메서드를 사용하는 이유로 가장 알맞은 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "메서드에 대한 직접 접근을 제한하기 위함이다."
    },
    {
     "id": "2",
     "text": "필드에 대한 직접 접근을 제한하기 위함이다."
    },
    {
     "id": "3",
     "text": "클래스에 대한 직접 접근을 제한하기 위함이다."
    },
    {
     "id": "4",
     "text": "인스턴스에 대한 직접 접근을 제한하기 위함이다."
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "필드를 숨기고 읽기와 쓰기 과정에서 검사를 할 수 있다.",
   "traceSteps": [
    "필드를 숨기고 읽기와 쓰기 과정에서 검사를 할 수 있다."
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R11-07",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R11-07",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_11.jpg · 501쪽 · 7번"
   ],
   "prompt": "메서드에 주로 설정하는 액세스 한정자로 알맞은 것을 고르세요. (교재의 외부 호출용 메서드 기준)",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "private"
    },
    {
     "id": "2",
     "text": "public"
    },
    {
     "id": "3",
     "text": "protected"
    },
    {
     "id": "4",
     "text": "internal"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "외부 사용을 허용하려면 public이다. 모든 메서드에 강제되는 규칙은 아니다.",
   "traceSteps": [
    "외부 사용을 허용하려면 public이다. 모든 메서드에 강제되는 규칙은 아니다."
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R11-08",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "B",
   "difficulty": "보통",
   "originKind": "original",
   "templateId": "R11-08",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_11.jpg · 501쪽 · 8번"
   ],
   "prompt": "세터를 표현한 소스 코드입니다. 빈칸에 알맞은 코드를 적어보세요.",
   "code": "class Car {\n    private string col;\n    public void SetColor(string col) {\n        ___1___ = col;\n    }\n}",
   "context": "",
   "answers": [
    "this.col"
   ],
   "accepted": [
    [
     "this.col"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "매개 변수와 이름이 같아 this로 필드를 지정한다. col = col은 인수 자신에 대한 대입이다.",
   "traceSteps": [
    "매개 변수와 이름이 같아 this로 필드를 지정한다. col = col은 인수 자신에 대한 대입이다."
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R11-09",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "B",
   "difficulty": "심화",
   "originKind": "original",
   "templateId": "R11-09",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_12.jpg · 502쪽 · 9번"
   ],
   "prompt": "Get○○○(), Set○○○() 메서드 효과를 내는 코드입니다. 빈칸에 알맞은 코드를 적어보세요.",
   "code": "pclass Car\n{\n    private int _speed = 0;\n    public int Speed\n    {\n        ___1___ { return _speed; }\n        ___2___ { _speed = value; }\n    }\n}\ninternal class Program\n{\n    static void Main(string[] args)\n    {\n        Car car1 = new Car();\n        car1.___3___ = 100;\n        Console.WriteLine(\"차량 속도 => {0}\", car1.___4___);\n    }\n}",
   "context": "",
   "answers": [
    "get",
    "set",
    "Speed",
    "Speed"
   ],
   "accepted": [
    [
     "get"
    ],
    [
     "set"
    ],
    [
     "Speed"
    ],
    [
     "Speed"
    ]
   ],
   "options": [],
   "grading": "review",
   "answerStatus": "검토 제외 · 풀이 의견",
   "needsReview": true,
   "explanation": "인쇄 pclass를 class로 수정한다. get은 _speed를 읽고 set은 value를 저장한다. 두 곳 모두 대문자 Speed로 접근해 100을 출력한다.",
   "traceSteps": [
    "인쇄 pclass를 class로 수정한다. get은 _speed를 읽고 set은 value를 저장한다. 두 곳 모두 대문자 Speed로 접근해 100을 출력한다."
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": true,
   "diagnostic": "컴파일 진단 · CS1513"
  },
  {
   "id": "R11-10",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "T",
   "difficulty": "보통",
   "originKind": "original",
   "templateId": "R11-10",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_12.jpg · 502쪽 · 10번"
   ],
   "prompt": "다음 보기가 설명하는 것이 무엇인지 맞춰보세요.",
   "code": "같은 클래스 내에서 메서드의 이름이 같아도 파라미터의 개수나 데이터 타입만 다르면 선언을 여러 개 할 수 있는 것을 말한다.",
   "context": "",
   "answers": [
    "메서드 오버로딩"
   ],
   "accepted": [
    [
     "메서드 오버로딩",
     "오버로딩",
     "Overloading"
    ]
   ],
   "options": [],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "입력 형식이나 개수로 같은 이름의 여러 선언을 구별한다. 반환형만 바꿔서는 안 된다.",
   "traceSteps": [
    "입력 형식이나 개수로 같은 이름의 여러 선언을 구별한다. 반환형만 바꿔서는 안 된다."
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R11-11",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R11-11",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_12.jpg · 502쪽 · 11번"
   ],
   "prompt": "클래스 변수에 대한 설명으로 거리가 먼 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "2"
   ],
   "accepted": [
    [
     "2"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "클래스 안에 공간이 할당된다."
    },
    {
     "id": "2",
     "text": "필요하다면 인스턴스에 공간을 할당할 수 있다."
    },
    {
     "id": "3",
     "text": "인스턴스 생성 이전에 공간이 할당된다."
    },
    {
     "id": "4",
     "text": "클래스_이름.필드_이름, 클래스_이름.메서드_이름() 형식으로 접근한다."
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정적 필드는 형식 단위로 공유한다. 인스턴스별 공간이 별도로 생기지 않는다. ③은 생성 전에도 접근 가능하다는 교재 표현이다.",
   "traceSteps": [
    "정적 필드는 형식 단위로 공유한다. 인스턴스별 공간이 별도로 생기지 않는다. ③은 생성 전에도 접근 가능하다는 교재 표현이다."
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R11-12",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "original",
   "templateId": "R11-12",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_13.jpg · 503쪽 · 12번"
   ],
   "prompt": "정적 클래스에 대한 설명으로 가장 알맞은 것을 고르세요.",
   "code": "",
   "context": "",
   "answers": [
    "2,4"
   ],
   "accepted": [
    [
     "2,4"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "인스턴스로 만들 수 있다."
    },
    {
     "id": "2",
     "text": "C#에서 제공하는 Math 클래스는 정적 클래스이다."
    },
    {
     "id": "3",
     "text": "인스턴스를 생성한 후 사용할 수 있다."
    },
    {
     "id": "4",
     "text": "Static Class라고 부른다."
    }
   ],
   "grading": "review",
   "answerStatus": "검토 제외 · 풀이 의견",
   "needsReview": true,
   "explanation": "System.Math는 실제 정적 클래스이고 영어 명칭도 static class다. ②와 ④ 모두 성립한다.",
   "traceSteps": [
    "System.Math는 실제 정적 클래스이고 영어 명칭도 static class다. ②와 ④ 모두 성립한다."
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "R11-13",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111",
    "94"
   ],
   "type": "S",
   "difficulty": "심화",
   "originKind": "original",
   "templateId": "R11-13",
   "sourceRefs": [
    "KakaoTalk_20261216_201318597_13.jpg · 503쪽 · 13번"
   ],
   "prompt": "[심화] 506쪽 [응용예제 20]에서 마우스 오른쪽 버튼을 클릭하면 사각형, 가운데 버튼을 클릭하면 원이 그려지도록 기능을 추가해보세요.",
   "code": "힌트 1  선, 사각형, 원 배열 따로 사용\n힌트 2  e.Button을 MouseButtons.Left, Right, Middle과 비교\n힌트 3  g.DrawRectangle(), g.DrawEllipse()",
   "context": "원문의 506쪽 응용예제는 제공 범위 밖입니다. 추가할 분기와 저장 방식을 중심으로 서술하세요.",
   "answers": [
    "if(e.Button==MouseButtons.Right) g.DrawRectangle(pen,x,y,d,d);\nelse if(e.Button==MouseButtons.Middle) g.DrawEllipse(pen,x,y,d,d);\nelse if(e.Button==MouseButtons.Left) g.DrawLine(pen,x,y,e.X,e.Y);"
   ],
   "accepted": [
    [
     "if(e.Button==MouseButtons.Right) g.DrawRectangle(pen,x,y,d,d);\nelse if(e.Button==MouseButtons.Middle) g.DrawEllipse(pen,x,y,d,d);\nelse if(e.Button==MouseButtons.Left) g.DrawLine(pen,x,y,e.X,e.Y);"
    ]
   ],
   "options": [],
   "grading": "self",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "506쪽 원 예제는 미제공이다. 이벤트 분기, 도형별 별도 배열 보관, 다시 그리기, 원의 폭과 높이 일치를 확인한다. 예시는 그리기 분기만 보인다. g는 Graphics, pen은 펜, x,y는 시작점, d는 양의 지름이다.",
   "traceSteps": [
    "506쪽 원 예제는 미제공이다. 이벤트 분기, 도형별 별도 배열 보관, 다시 그리기, 원의 폭과 높이 일치를 확인한다. 예시는 그리기 분기만 보인다. g는 Graphics, pen은 펜, x,y는 시작점, d는 양의 지름이다."
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false,
   "rubric": "506쪽 원 예제는 미제공이다. 이벤트 분기, 도형별 별도 배열 보관, 다시 그리기, 원의 폭과 높이 일치를 확인한다. 예시는 그리기 분기만 보인다. g는 Graphics, pen은 펜, x,y는 시작점, d는 양의 지름이다."
  }
 ],
 "checks": [
  {
   "id": "C71-0",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C71-0",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "크기 6의 마지막 첨자",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "7"
    },
    {
     "id": "2",
     "text": "6"
    },
    {
     "id": "3",
     "text": "0"
    },
    {
     "id": "1",
     "text": "5"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "0에서 시작해 다섯 번 이동한다",
   "traceSteps": [
    "0에서 시작해 다섯 번 이동한다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C71-1",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C71-1",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "선언만 하고 대입하지 않은 지역 배열 변수로 요소를 읽으면",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "무출력"
    },
    {
     "id": "1",
     "text": "컴파일 오류"
    },
    {
     "id": "2",
     "text": "0 출력"
    },
    {
     "id": "3",
     "text": "자동 생성"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "지역 변수는 읽기 전에 할당해야 한다",
   "traceSteps": [
    "지역 변수는 읽기 전에 할당해야 한다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C71-2",
   "chapterId": "07",
   "relatedLessonId": "71",
   "conceptIds": [
    "71"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C71-2",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 4-19"
   ],
   "prompt": "new int[2] 직후 두 번째 값",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "1"
    },
    {
     "id": "3",
     "text": "2"
    },
    {
     "id": "1",
     "text": "0"
    },
    {
     "id": "4",
     "text": "-1"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정수 요소는 자동으로 0이 된다",
   "traceSteps": [
    "정수 요소는 자동으로 0이 된다"
   ],
   "commonMistakes": "배열 변수만 선언하면 읽을 칸이 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C72-0",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C72-0",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "길이 8에서 2와 거울 위치인 첨자",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "4"
    },
    {
     "id": "4",
     "text": "7"
    },
    {
     "id": "2",
     "text": "6"
    },
    {
     "id": "1",
     "text": "5"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "7에서 2를 뺀다",
   "traceSteps": [
    "7에서 2를 뺀다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C72-1",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C72-1",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "첨자가 필요할 때 적합한 반복 형태",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "인덱스 for"
    },
    {
     "id": "4",
     "text": "return"
    },
    {
     "id": "2",
     "text": "값만 받는 foreach"
    },
    {
     "id": "3",
     "text": "단일 if"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "카운터를 첨자로 바로 쓴다",
   "traceSteps": [
    "카운터를 첨자로 바로 쓴다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C72-2",
   "chapterId": "07",
   "relatedLessonId": "72",
   "conceptIds": [
    "72"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C72-2",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 12-25"
   ],
   "prompt": "a.Length가 세는 대상",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "요소"
    },
    {
     "id": "3",
     "text": "마지막 첨자"
    },
    {
     "id": "4",
     "text": "0이 아닌 값"
    },
    {
     "id": "2",
     "text": "바이트"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "기본값인 칸도 센다",
   "traceSteps": [
    "기본값인 칸도 센다"
   ],
   "commonMistakes": "Length 자체를 첫 역순 첨자로 쓰면 한 칸 넘는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C73-0",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C73-0",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "{8,4,2}를 한 칸으로 줄이면 남는 값",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "4"
    },
    {
     "id": "1",
     "text": "8"
    },
    {
     "id": "3",
     "text": "2"
    },
    {
     "id": "4",
     "text": "0"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "앞에서부터 복사한다",
   "traceSteps": [
    "앞에서부터 복사한다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C73-1",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C73-1",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "Resize가 길이를 늘릴 때 보존하는 쪽",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "마지막 한 칸만"
    },
    {
     "id": "4",
     "text": "아무것도 없음"
    },
    {
     "id": "1",
     "text": "기존 앞부분"
    },
    {
     "id": "3",
     "text": "새 값만"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "앞에서부터 공통 길이를 복사한다",
   "traceSteps": [
    "앞에서부터 공통 길이를 복사한다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C73-2",
   "chapterId": "07",
   "relatedLessonId": "73",
   "conceptIds": [
    "73"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C73-2",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 26-34"
   ],
   "prompt": "foreach(int x in a)에서 x는",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "요소 값"
    },
    {
     "id": "4",
     "text": "길이"
    },
    {
     "id": "2",
     "text": "배열 전체"
    },
    {
     "id": "3",
     "text": "항상 첨자"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "각 칸의 정수를 읽는다",
   "traceSteps": [
    "각 칸의 정수를 읽는다"
   ],
   "commonMistakes": "0을 종료 신호로 쓴다면 크기를 늘리기 전에 검사한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C74-0",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C74-0",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "int[,,]의 차원 수",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "2"
    },
    {
     "id": "1",
     "text": "3"
    },
    {
     "id": "4",
     "text": "4"
    },
    {
     "id": "2",
     "text": "1"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "쉼표 수보다 하나 많다",
   "traceSteps": [
    "쉼표 수보다 하나 많다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C74-1",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C74-1",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "2행 4열의 Length",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "6"
    },
    {
     "id": "3",
     "text": "4"
    },
    {
     "id": "2",
     "text": "2"
    },
    {
     "id": "1",
     "text": "8"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "행과 열의 곱이다",
   "traceSteps": [
    "행과 열의 곱이다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C74-2",
   "chapterId": "07",
   "relatedLessonId": "74",
   "conceptIds": [
    "74"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C74-2",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 36-54"
   ],
   "prompt": "[0,1] 위치는",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "둘째 행 둘째 열"
    },
    {
     "id": "3",
     "text": "첫 행 첫 열"
    },
    {
     "id": "2",
     "text": "둘째 행 첫 열"
    },
    {
     "id": "1",
     "text": "첫 행 둘째 열"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "행과 열 모두 0부터 센다",
   "traceSteps": [
    "행과 열 모두 0부터 센다"
   ],
   "commonMistakes": "행 개수와 열 개수가 다르면 순서를 바꾸는 순간 범위를 넘을 수 있다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C75-0",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C75-0",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "A,B,C를 넣고 두 번째로 꺼낼 문자",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "없음"
    },
    {
     "id": "1",
     "text": "B"
    },
    {
     "id": "2",
     "text": "A"
    },
    {
     "id": "3",
     "text": "C"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "C 다음 B가 나온다",
   "traceSteps": [
    "C 다음 B가 나온다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C75-1",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C75-1",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "빈 주차장 top은",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "5"
    },
    {
     "id": "4",
     "text": "마지막 첨자"
    },
    {
     "id": "2",
     "text": "1"
    },
    {
     "id": "1",
     "text": "0"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "다음 빈칸을 가리킨다",
   "traceSteps": [
    "다음 빈칸을 가리킨다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C75-2",
   "chapterId": "07",
   "relatedLessonId": "75",
   "conceptIds": [
    "75"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C75-2",
   "sourceRefs": [
    "Ch07_배열(수정본) (2).pptx · 슬라이드 56-62"
   ],
   "prompt": "데이터를 넣는 연산",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "get"
    },
    {
     "id": "1",
     "text": "push"
    },
    {
     "id": "2",
     "text": "pop"
    },
    {
     "id": "4",
     "text": "peek"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "pop은 빼기다",
   "traceSteps": [
    "pop은 빼기다"
   ],
   "commonMistakes": "비어 있을 때 먼저 줄이면 -1을 읽는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C81-0",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C81-0",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "\"C#\"의 # 위치",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "1"
    },
    {
     "id": "2",
     "text": "0"
    },
    {
     "id": "3",
     "text": "2"
    },
    {
     "id": "4",
     "text": "3"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 번째 문자다",
   "traceSteps": [
    "두 번째 문자다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C81-1",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C81-1",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "문자열 인덱서가 주는 형식",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "char"
    },
    {
     "id": "3",
     "text": "int"
    },
    {
     "id": "4",
     "text": "bool"
    },
    {
     "id": "2",
     "text": "string"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "한 문자만 반환한다",
   "traceSteps": [
    "한 문자만 반환한다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C81-2",
   "chapterId": "08",
   "relatedLessonId": "81",
   "conceptIds": [
    "81"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C81-2",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 7-14"
   ],
   "prompt": "앞부분 검사에 사용하는 메서드",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "Trim"
    },
    {
     "id": "1",
     "text": "StartsWith"
    },
    {
     "id": "4",
     "text": "Split"
    },
    {
     "id": "2",
     "text": "EndsWith"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "접미사는 EndsWith다",
   "traceSteps": [
    "접미사는 EndsWith다"
   ],
   "commonMistakes": "문자열의 첨자에는 값을 쓸 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C82-0",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C82-0",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "\"XYZ\"에서 X의 IndexOf 결과",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "0"
    },
    {
     "id": "4",
     "text": "3"
    },
    {
     "id": "3",
     "text": "-1"
    },
    {
     "id": "2",
     "text": "1"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "맨 앞에서 성공한다",
   "traceSteps": [
    "맨 앞에서 성공한다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C82-1",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C82-1",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "검색에 실패한 IndexOf의 값",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "-1"
    },
    {
     "id": "3",
     "text": "1"
    },
    {
     "id": "4",
     "text": "길이"
    },
    {
     "id": "2",
     "text": "0"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "0은 첫 위치의 성공이다",
   "traceSteps": [
    "0은 첫 위치의 성공이다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C82-2",
   "chapterId": "08",
   "relatedLessonId": "82",
   "conceptIds": [
    "82"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C82-2",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 15-20"
   ],
   "prompt": "Split이 반환하는 형식",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "string"
    },
    {
     "id": "1",
     "text": "string[]"
    },
    {
     "id": "4",
     "text": "bool"
    },
    {
     "id": "3",
     "text": "char"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "부분 문자열 여러 개를 담는다",
   "traceSteps": [
    "부분 문자열 여러 개를 담는다"
   ],
   "commonMistakes": "Substring의 둘째 인수를 끝 첨자로 착각하기 쉽다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C83-0",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C83-0",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "\"Ab!\"를 대문자로 바꾸면",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "AB!"
    },
    {
     "id": "2",
     "text": "Ab!"
    },
    {
     "id": "3",
     "text": "ab!"
    },
    {
     "id": "4",
     "text": "AB"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "기호는 유지된다",
   "traceSteps": [
    "기호는 유지된다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C83-1",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C83-1",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "양끝 공백을 처리할 메서드",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "CompareTo"
    },
    {
     "id": "2",
     "text": "Contains"
    },
    {
     "id": "4",
     "text": "ToUpper"
    },
    {
     "id": "1",
     "text": "Trim"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "대소문자나 포함 여부와 별개다",
   "traceSteps": [
    "대소문자나 포함 여부와 별개다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C83-2",
   "chapterId": "08",
   "relatedLessonId": "83",
   "conceptIds": [
    "83"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C83-2",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 21-31"
   ],
   "prompt": "Char.IsDigit('7')의 값",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "7"
    },
    {
     "id": "2",
     "text": "False"
    },
    {
     "id": "4",
     "text": "55"
    },
    {
     "id": "1",
     "text": "True"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "숫자 문자인지 판단한다",
   "traceSteps": [
    "숫자 문자인지 판단한다"
   ],
   "commonMistakes": "Trim만으로 단어 사이 공백까지 사라지지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C84-0",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C84-0",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "Sub(8,3)에서 첫 매개 변수에 전달되는 값",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "5"
    },
    {
     "id": "2",
     "text": "3"
    },
    {
     "id": "1",
     "text": "8"
    },
    {
     "id": "4",
     "text": "11"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "첫 인수부터 대응한다",
   "traceSteps": [
    "첫 인수부터 대응한다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C84-1",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C84-1",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "메서드를 선언만 하면",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "반복 실행"
    },
    {
     "id": "3",
     "text": "컴파일 오류"
    },
    {
     "id": "2",
     "text": "즉시 실행"
    },
    {
     "id": "1",
     "text": "호출까지 실행 안 됨"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "본문은 호출했을 때 실행된다",
   "traceSteps": [
    "본문은 호출했을 때 실행된다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C84-2",
   "chapterId": "08",
   "relatedLessonId": "84",
   "conceptIds": [
    "84"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C84-2",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 33-55"
   ],
   "prompt": "함수의 입력을 받는 선언부 변수",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "반환값"
    },
    {
     "id": "4",
     "text": "형식명"
    },
    {
     "id": "3",
     "text": "네임스페이스"
    },
    {
     "id": "1",
     "text": "매개 변수"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "인수의 값이 대응된다",
   "traceSteps": [
    "인수의 값이 대응된다"
   ],
   "commonMistakes": "선언을 적는 것만으로는 본문이 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C85-0",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C85-0",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "클래스 밖의 독립 전역 값처럼 소개된 static 필드의 소속은",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "지역 블록"
    },
    {
     "id": "3",
     "text": "매개 변수"
    },
    {
     "id": "1",
     "text": "클래스"
    },
    {
     "id": "2",
     "text": "반복문"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "선언 위치는 클래스 내부다",
   "traceSteps": [
    "선언 위치는 클래스 내부다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C85-1",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C85-1",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "여러 정적 메서드의 공유 상태에 적합한 선언",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "상수 리터럴"
    },
    {
     "id": "2",
     "text": "각 메서드 지역 변수"
    },
    {
     "id": "1",
     "text": "static 필드"
    },
    {
     "id": "3",
     "text": "반복 변수"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "클래스에 하나의 저장소를 둔다",
   "traceSteps": [
    "클래스에 하나의 저장소를 둔다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C85-2",
   "chapterId": "08",
   "relatedLessonId": "85",
   "conceptIds": [
    "85"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C85-2",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 56-60"
   ],
   "prompt": "같은 이름의 지역 변수와 필드 중 우선 읽는 것",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "항상 필드"
    },
    {
     "id": "1",
     "text": "지역 변수"
    },
    {
     "id": "4",
     "text": "둘 다 불가"
    },
    {
     "id": "3",
     "text": "둘의 합"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "더 가까운 선언을 선택한다",
   "traceSteps": [
    "더 가까운 선언을 선택한다"
   ],
   "commonMistakes": "한 메서드의 지역 변수는 다른 메서드에서 직접 읽을 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C86-0",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C86-0",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "결과를 호출자에게 돌려주는 키워드",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "static"
    },
    {
     "id": "1",
     "text": "return"
    },
    {
     "id": "4",
     "text": "new"
    },
    {
     "id": "2",
     "text": "void"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "나머지는 형식, 한정자, 생성에 쓰인다",
   "traceSteps": [
    "나머지는 형식, 한정자, 생성에 쓰인다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C86-1",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C86-1",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "값을 돌려주지 않는 반환형",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "double"
    },
    {
     "id": "4",
     "text": "string"
    },
    {
     "id": "2",
     "text": "int"
    },
    {
     "id": "1",
     "text": "void"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "출력은 가능하다",
   "traceSteps": [
    "출력은 가능하다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C86-2",
   "chapterId": "08",
   "relatedLessonId": "86",
   "conceptIds": [
    "86"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C86-2",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 61-71"
   ],
   "prompt": "반환값을 받지 않고 호출하면 자동 출력되는가",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "컴파일 오류"
    },
    {
     "id": "3",
     "text": "항상 반환값"
    },
    {
     "id": "2",
     "text": "항상 0"
    },
    {
     "id": "1",
     "text": "자동 출력 없음"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "별도 출력 호출이 있어야 한다",
   "traceSteps": [
    "별도 출력 호출이 있어야 한다"
   ],
   "commonMistakes": "return 이후 같은 경로의 문장은 실행되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C87-0",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C87-0",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "배열을 값으로 넘기면 무엇이 복사되는가",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "첫 값만"
    },
    {
     "id": "2",
     "text": "모든 요소"
    },
    {
     "id": "4",
     "text": "길이만"
    },
    {
     "id": "1",
     "text": "참조"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "참조 복사로 같은 배열에 접근한다",
   "traceSteps": [
    "참조 복사로 같은 배열에 접근한다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C87-1",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C87-1",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "ref 표기가 필요한 위치",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "선언과 호출"
    },
    {
     "id": "3",
     "text": "선언만"
    },
    {
     "id": "4",
     "text": "반환 위치만"
    },
    {
     "id": "2",
     "text": "호출만"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "양쪽 모두 같은 전달 방식을 명시한다",
   "traceSteps": [
    "양쪽 모두 같은 전달 방식을 명시한다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C87-2",
   "chapterId": "08",
   "relatedLessonId": "87",
   "conceptIds": [
    "87"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C87-2",
   "sourceRefs": [
    "Ch08_문자열과 메서드 (1).pptx · 슬라이드 72-89"
   ],
   "prompt": "중복 후보를 건너뛰려면",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "new"
    },
    {
     "id": "1",
     "text": "continue"
    },
    {
     "id": "2",
     "text": "break"
    },
    {
     "id": "3",
     "text": "return"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "다음 반복으로 넘어간다",
   "traceSteps": [
    "다음 반복으로 넘어간다"
   ],
   "commonMistakes": "배열 요소 수정과 매개 변수에 새 배열을 대입하는 일은 다르다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C91-0",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C91-0",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "폼의 기본 로드 처리기를 만들 때 더블클릭할 곳",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "폼 빈 곳"
    },
    {
     "id": "4",
     "text": "솔루션 이름"
    },
    {
     "id": "3",
     "text": "도구 상자 제목"
    },
    {
     "id": "2",
     "text": "버튼"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "버튼을 고르면 버튼의 Click 대상이 된다",
   "traceSteps": [
    "버튼을 고르면 버튼의 Click 대상이 된다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C91-1",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C91-1",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "버튼에 표시되는 문구",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "Text"
    },
    {
     "id": "3",
     "text": "Font"
    },
    {
     "id": "4",
     "text": "Location"
    },
    {
     "id": "2",
     "text": "Name"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Name은 식별용이다",
   "traceSteps": [
    "Name은 식별용이다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C91-2",
   "chapterId": "09",
   "relatedLessonId": "91",
   "conceptIds": [
    "91"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C91-2",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 7-26"
   ],
   "prompt": "최초 폼 표시 준비 이벤트",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "Click"
    },
    {
     "id": "1",
     "text": "Load"
    },
    {
     "id": "3",
     "text": "KeyUp"
    },
    {
     "id": "4",
     "text": "MouseLeave"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "나머지는 입력 관련이다",
   "traceSteps": [
    "나머지는 입력 관련이다"
   ],
   "commonMistakes": "처리기 이름만 같아도 자동 실행된다고 착각하기 쉽다. 이벤트 연결이 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C92-0",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C92-0",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "체크 상태의 자료형",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "string"
    },
    {
     "id": "4",
     "text": "Color"
    },
    {
     "id": "3",
     "text": "int"
    },
    {
     "id": "1",
     "text": "bool"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Checked는 참과 거짓이다",
   "traceSteps": [
    "Checked는 참과 거짓이다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C92-1",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C92-1",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "복수 항목을 각각 켜는 컨트롤",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "Label"
    },
    {
     "id": "3",
     "text": "Button"
    },
    {
     "id": "1",
     "text": "CheckBox"
    },
    {
     "id": "4",
     "text": "GroupBox"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "독립적인 선택 상태가 있다",
   "traceSteps": [
    "독립적인 선택 상태가 있다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C92-2",
   "chapterId": "09",
   "relatedLessonId": "92",
   "conceptIds": [
    "92"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C92-2",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 28-35"
   ],
   "prompt": "모든 조건이 참이어야 하는 논리 연산자",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "=="
    },
    {
     "id": "2",
     "text": "!"
    },
    {
     "id": "4",
     "text": "+"
    },
    {
     "id": "1",
     "text": "&&"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "두 bool 값의 논리곱이다",
   "traceSteps": [
    "두 bool 값의 논리곱이다"
   ],
   "commonMistakes": "독립적인 여러 선택을 else if로 묶으면 뒤의 체크가 빠진다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C93-0",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C93-0",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "계층을 보여 줄 컨트롤",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "TreeView"
    },
    {
     "id": "4",
     "text": "TrackBar"
    },
    {
     "id": "3",
     "text": "Label"
    },
    {
     "id": "2",
     "text": "ListBox"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "자식을 둔 항목을 표시한다",
   "traceSteps": [
    "자식을 둔 항목을 표시한다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C93-1",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C93-1",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "ListBox에서 항목 집합을 담는 속성",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "Items"
    },
    {
     "id": "2",
     "text": "Text"
    },
    {
     "id": "3",
     "text": "Value"
    },
    {
     "id": "4",
     "text": "Nodes"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Nodes는 트리에서 사용한다",
   "traceSteps": [
    "Nodes는 트리에서 사용한다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C93-2",
   "chapterId": "09",
   "relatedLessonId": "93",
   "conceptIds": [
    "93"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C93-2",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 36-46"
   ],
   "prompt": "그림을 표시하는 컨트롤",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "TreeNode"
    },
    {
     "id": "3",
     "text": "ComboBox"
    },
    {
     "id": "4",
     "text": "Label만 가능"
    },
    {
     "id": "1",
     "text": "PictureBox"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Image 속성과 SizeMode를 제공한다",
   "traceSteps": [
    "Image 속성과 SizeMode를 제공한다"
   ],
   "commonMistakes": "노드를 추가하는 것만으로 PictureBox에 이미지가 뜨지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C94-0",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C94-0",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "문자 입력 중심 이벤트",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "MouseUp"
    },
    {
     "id": "2",
     "text": "KeyUp"
    },
    {
     "id": "1",
     "text": "KeyPress"
    },
    {
     "id": "4",
     "text": "Load"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "나머지는 키 해제, 마우스, 폼 준비다",
   "traceSteps": [
    "나머지는 키 해제, 마우스, 폼 준비다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C94-1",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C94-1",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "버튼을 뗄 때 발생하는 이벤트",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "MouseEnter"
    },
    {
     "id": "1",
     "text": "MouseUp"
    },
    {
     "id": "2",
     "text": "MouseDown"
    },
    {
     "id": "3",
     "text": "MouseMove"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "Down은 누를 때다",
   "traceSteps": [
    "Down은 누를 때다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C94-2",
   "chapterId": "09",
   "relatedLessonId": "94",
   "conceptIds": [
    "94"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C94-2",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 48-58"
   ],
   "prompt": "Ctrl 상태를 읽는 KeyEventArgs 속성",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "KeyValue"
    },
    {
     "id": "1",
     "text": "Control"
    },
    {
     "id": "3",
     "text": "Alt"
    },
    {
     "id": "2",
     "text": "Shift"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "보조 키마다 별도 속성이 있다",
   "traceSteps": [
    "보조 키마다 별도 속성이 있다"
   ],
   "commonMistakes": "KeyValue를 문자로 바꿔도 실제 입력한 대소문자를 그대로 재현하지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C95-0",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C95-0",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "유효한 RGB 최댓값",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "255"
    },
    {
     "id": "2",
     "text": "256"
    },
    {
     "id": "3",
     "text": "100"
    },
    {
     "id": "4",
     "text": "-1"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "0부터 255까지 256단계다",
   "traceSteps": [
    "0부터 255까지 256단계다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C95-1",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C95-1",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "파일 선택 승인에 해당하는 결과",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "DialogResult.OK"
    },
    {
     "id": "3",
     "text": "False"
    },
    {
     "id": "2",
     "text": "DialogResult.Cancel"
    },
    {
     "id": "4",
     "text": "Color.Red"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "취소 시 파일을 읽지 않는다",
   "traceSteps": [
    "취소 시 파일을 읽지 않는다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C95-2",
   "chapterId": "09",
   "relatedLessonId": "95",
   "conceptIds": [
    "95"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C95-2",
   "sourceRefs": [
    "Ch09_윈폼 프로그래밍(수정본) (1).pptx · 슬라이드 60-72"
   ],
   "prompt": "색상 선택 대화 상자",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "OpenFileDialog"
    },
    {
     "id": "1",
     "text": "ColorDialog"
    },
    {
     "id": "4",
     "text": "SaveFileDialog"
    },
    {
     "id": "3",
     "text": "FontDialog"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "다른 것은 파일이나 글꼴용이다",
   "traceSteps": [
    "다른 것은 파일이나 글꼴용이다"
   ],
   "commonMistakes": "가로는 Width, 세로는 Height다. 행 번호를 첫 인수로 쓰면 축이 바뀐다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C111-0",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C111-0",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "Car a=new Car(); Car b=a; 에서 생성된 차 수",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "2"
    },
    {
     "id": "3",
     "text": "0"
    },
    {
     "id": "4",
     "text": "3"
    },
    {
     "id": "1",
     "text": "1"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "new가 한 번만 실행된다",
   "traceSteps": [
    "new가 한 번만 실행된다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C111-1",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C111-1",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "자동차의 가속 동작을 구현할 멤버",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "네임스페이스"
    },
    {
     "id": "1",
     "text": "메서드"
    },
    {
     "id": "3",
     "text": "지역 상수"
    },
    {
     "id": "2",
     "text": "필드"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "동작은 호출 가능한 코드다",
   "traceSteps": [
    "동작은 호출 가능한 코드다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C111-2",
   "chapterId": "11",
   "relatedLessonId": "111",
   "conceptIds": [
    "111"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C111-2",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 7-23"
   ],
   "prompt": "서로 독립인 차 두 대를 만들 new 횟수",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "2"
    },
    {
     "id": "4",
     "text": "4"
    },
    {
     "id": "3",
     "text": "1"
    },
    {
     "id": "2",
     "text": "0"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "각각 생성해야 한다",
   "traceSteps": [
    "각각 생성해야 한다"
   ],
   "commonMistakes": "참조 변수에 다른 변수를 대입해도 새 차가 생기지는 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C112-0",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C112-0",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "클래스 내부 필드의 기본 접근",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "protected"
    },
    {
     "id": "1",
     "text": "private"
    },
    {
     "id": "3",
     "text": "internal"
    },
    {
     "id": "2",
     "text": "public"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "클래스 멤버는 기본 비공개다",
   "traceSteps": [
    "클래스 멤버는 기본 비공개다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C112-1",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C112-1",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "외부에서 직접 쓰지 못하게 할 필드 한정자",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "private"
    },
    {
     "id": "4",
     "text": "void"
    },
    {
     "id": "3",
     "text": "static"
    },
    {
     "id": "2",
     "text": "public"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "static은 공유 여부다",
   "traceSteps": [
    "static은 공유 여부다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C112-2",
   "chapterId": "11",
   "relatedLessonId": "112",
   "conceptIds": [
    "112"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C112-2",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 25-38"
   ],
   "prompt": "현재 객체를 지정하는 키워드",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "new"
    },
    {
     "id": "3",
     "text": "ref"
    },
    {
     "id": "4",
     "text": "class"
    },
    {
     "id": "1",
     "text": "this"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "동명 매개 변수와 구분한다",
   "traceSteps": [
    "동명 매개 변수와 구분한다"
   ],
   "commonMistakes": "인수와 필드 이름이 같으면 단순 이름은 인수를 가리킨다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C113-0",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C113-0",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "단순 대입 a.X=3에서 먼저 실행되는 X 접근자",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "new"
    },
    {
     "id": "2",
     "text": "get"
    },
    {
     "id": "3",
     "text": "return"
    },
    {
     "id": "1",
     "text": "set"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "왼쪽의 속성에 쓴다",
   "traceSteps": [
    "왼쪽의 속성에 쓴다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C113-1",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C113-1",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "읽을 때 실행되는 접근자",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "get"
    },
    {
     "id": "3",
     "text": "value"
    },
    {
     "id": "2",
     "text": "set"
    },
    {
     "id": "4",
     "text": "this"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "set은 대입에서 실행된다",
   "traceSteps": [
    "set은 대입에서 실행된다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C113-2",
   "chapterId": "11",
   "relatedLessonId": "113",
   "conceptIds": [
    "113"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C113-2",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 35-42"
   ],
   "prompt": "set이 받는 암시적 이름",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "value"
    },
    {
     "id": "2",
     "text": "get"
    },
    {
     "id": "3",
     "text": "return"
    },
    {
     "id": "4",
     "text": "void"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "대입 오른쪽에서 계산한 값이다",
   "traceSteps": [
    "대입 오른쪽에서 계산한 값이다"
   ],
   "commonMistakes": "속성 안에서 같은 속성을 다시 호출하면 반복 호출될 수 있어 저장 필드 이름을 구분한다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C114-0",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C114-0",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "객체 초기화 전용 멤버는",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "생성자"
    },
    {
     "id": "3",
     "text": "네임스페이스"
    },
    {
     "id": "4",
     "text": "반복문"
    },
    {
     "id": "2",
     "text": "지역 변수"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "생성 시 호출되는 멤버다",
   "traceSteps": [
    "생성 시 호출되는 멤버다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C114-1",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C114-1",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "생성자 반환형 표기",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "3",
     "text": "int"
    },
    {
     "id": "1",
     "text": "생략"
    },
    {
     "id": "4",
     "text": "class"
    },
    {
     "id": "2",
     "text": "void"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "이름 앞에 반환형을 두지 않는다",
   "traceSteps": [
    "이름 앞에 반환형을 두지 않는다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C114-2",
   "chapterId": "11",
   "relatedLessonId": "114",
   "conceptIds": [
    "114"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C114-2",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 44-50"
   ],
   "prompt": "생성자가 자동 실행되는 때",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "대입할 때마다"
    },
    {
     "id": "1",
     "text": "객체 생성 시"
    },
    {
     "id": "2",
     "text": "단순 선언 시"
    },
    {
     "id": "3",
     "text": "필드를 읽을 때마다"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "인스턴스를 만들 때 동작한다",
   "traceSteps": [
    "인스턴스를 만들 때 동작한다"
   ],
   "commonMistakes": "매개 변수 생성자만 직접 쓰면 인수 없는 생성자가 자동 추가되지 않는다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C115-0",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C115-0",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "F(int)와 동시에 선언 가능한 매개 변수 목록",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "double x"
    },
    {
     "id": "2",
     "text": "int y"
    },
    {
     "id": "4",
     "text": "int number"
    },
    {
     "id": "3",
     "text": "int z"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정수 이름만 바꾼 세 후보는 중복된다",
   "traceSteps": [
    "정수 이름만 바꾼 세 후보는 중복된다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C115-1",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C115-1",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "오버로딩 구별에 부족한 차이",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "반환 형식만"
    },
    {
     "id": "2",
     "text": "인수 개수"
    },
    {
     "id": "3",
     "text": "인수 형식"
    },
    {
     "id": "4",
     "text": "서로 다른 형식의 순서"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "반환형은 호출 구분에 쓰지 않는다",
   "traceSteps": [
    "반환형은 호출 구분에 쓰지 않는다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C115-2",
   "chapterId": "11",
   "relatedLessonId": "115",
   "conceptIds": [
    "115"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C115-2",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 52-58"
   ],
   "prompt": "F(int)와 F(double) 중 F(3)의 선택",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "2",
     "text": "double 버전"
    },
    {
     "id": "3",
     "text": "둘 다"
    },
    {
     "id": "4",
     "text": "모호함"
    },
    {
     "id": "1",
     "text": "int 버전"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "정확한 형식이 우선한다",
   "traceSteps": [
    "정확한 형식이 우선한다"
   ],
   "commonMistakes": "반환형이나 매개 변수 이름만 바꿔서는 구별할 수 없다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C116-0",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C116-0",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "일반 클래스의 같은 static 필드를 세 객체가 공유할 때 저장소 수",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "3"
    },
    {
     "id": "1",
     "text": "1"
    },
    {
     "id": "3",
     "text": "2"
    },
    {
     "id": "2",
     "text": "0"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "생성 대수와 관계없이 하나다",
   "traceSteps": [
    "생성 대수와 관계없이 하나다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C116-1",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C116-1",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "정적 메서드에 접근할 때 점 앞에 올 이름",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "4",
     "text": "생성자 인수"
    },
    {
     "id": "3",
     "text": "반복 변수"
    },
    {
     "id": "2",
     "text": "지역 정수"
    },
    {
     "id": "1",
     "text": "클래스명"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "현재 객체 없이 호출한다",
   "traceSteps": [
    "현재 객체 없이 호출한다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  },
  {
   "id": "C116-2",
   "chapterId": "11",
   "relatedLessonId": "116",
   "conceptIds": [
    "116"
   ],
   "type": "M",
   "difficulty": "기초",
   "originKind": "check",
   "templateId": "C116-2",
   "sourceRefs": [
    "Ch11_객체지향 프로그래밍 기본 (1).pptx · 슬라이드 60-77"
   ],
   "prompt": "정적 클래스로 만들 수 있는 인스턴스 수",
   "code": "",
   "context": "",
   "answers": [
    "1"
   ],
   "accepted": [
    [
     "1"
    ]
   ],
   "options": [
    {
     "id": "1",
     "text": "0"
    },
    {
     "id": "2",
     "text": "1"
    },
    {
     "id": "4",
     "text": "제한 없음"
    },
    {
     "id": "3",
     "text": "2"
    }
   ],
   "grading": "auto",
   "answerStatus": "풀이로 도출한 정답",
   "needsReview": false,
   "explanation": "new로 만들 수 없다",
   "traceSteps": [
    "new로 만들 수 없다"
   ],
   "commonMistakes": "정적 메서드에는 this가 없으므로 인스턴스 필드를 읽으려면 객체가 필요하다.",
   "labels": [],
   "outputStatus": "정상 출력",
   "finalLF": false
  }
 ],
 "src": {
  "07": [
   "Ch07_배열(수정본) (2).pptx",
   63
  ],
  "08": [
   "Ch08_문자열과 메서드 (1).pptx",
   90
  ],
  "09": [
   "Ch09_윈폼 프로그래밍(수정본) (1).pptx",
   73
  ],
  "11": [
   "Ch11_객체지향 프로그래밍 기본 (1).pptx",
   78
  ],
  "photos": [
   "KakaoTalk_20261216_201318597.jpg",
   "KakaoTalk_20261216_201318597_01.jpg",
   "KakaoTalk_20261216_201318597_02.jpg",
   "KakaoTalk_20261216_201318597_03.jpg",
   "KakaoTalk_20261216_201318597_04.jpg",
   "KakaoTalk_20261216_201318597_05.jpg",
   "KakaoTalk_20261216_201318597_06.jpg",
   "KakaoTalk_20261216_201318597_07.jpg",
   "KakaoTalk_20261216_201318597_08.jpg",
   "KakaoTalk_20261216_201318597_09.jpg",
   "KakaoTalk_20261216_201318597_10.jpg",
   "KakaoTalk_20261216_201318597_11.jpg",
   "KakaoTalk_20261216_201318597_12.jpg",
   "KakaoTalk_20261216_201318597_13.jpg"
  ]
 },
 "pages": [
  292,
  293,
  294,
  345,
  346,
  347,
  348,
  396,
  397,
  398,
  500,
  501,
  502,
  503
 ]
};
if(typeof module!="undefined")module.exports=DATA;