# Booklog API

読んだ本のメモを管理する簡単なAPIです。

## API一覧

| メソッド | URL | 内容 |
|---|---|---|
| GET | /read_memo | 本の一覧を取得 |
| GET | /read_memo/:id | 指定したidの本を取得 |
| POST | /read_memo | 本を登録 |
| PUT | /read_memo/:id | 指定したidの本を更新 |
| DELETE | /read_memo/:id | 指定したidの本を削除 |

## 使用技術

- Node.js
- Express
- Postman
