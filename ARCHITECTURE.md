# Architecture

Folder and file structure of the project.

```
secure-document-workspace/
├── server/
│   ├── src/
│   │   ├── app.ts                      express app, mounts all routes
│   │   ├── server.ts                   connect db, start server
│   │   ├── types.d.ts                  express request.user type
│   │   │
│   │   ├── config/
│   │   │   ├── db.ts                   mongodb connection
│   │   │   └── env.ts                  env variables
│   │   │
│   │   ├── common/
│   │   │   ├── app-error.ts            AppError class
│   │   │   ├── file-type.ts            pdf/csv/txt + size check
│   │   │   └── types.ts                shared types
│   │   │
│   │   ├── middleware/
│   │   │   ├── authenticate.ts         read session, load user
│   │   │   ├── authorize.ts            role gate
│   │   │   ├── upload.ts               multer
│   │   │   └── error-handler.ts        central error handler
│   │   │
│   │   ├── infrastructure/
│   │   │   └── storage.service.ts      save/read/delete files on disk
│   │   │
│   │   ├── jobs/
│   │   │   └── purge-trash.job.ts      delete trash older than 7 days
│   │   │
│   │   ├── scripts/
│   │   │   └── seed.ts                 seed the 4 demo users
│   │   │
│   │   └── modules/
│   │       ├── auth/                   login, logout, me
│   │       ├── users/                  list users, change role
│   │       ├── documents/              model, routes, controller, service,
│   │       │                           policy (rules) + authorize (guard)
│   │       ├── sharing/                share model, grant/revoke
│   │       ├── share-links/            temporary view-only links
│   │       └── trash/                  list, restore, permanent delete
│   │
│   ├── tests/
│   ├── storage/                        uploaded files (git ignored)
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── client/
│   ├── src/
│   │   ├── App.tsx                      routes
│   │   ├── main.tsx                     entry
│   │   ├── index.css                   tailwind + theme
│   │   │
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx
│   │   │   ├── DocumentsPage.tsx
│   │   │   ├── TrashPage.tsx
│   │   │   ├── AdminPage.tsx
│   │   │   └── SharePage.tsx           public view-only page
│   │   │
│   │   ├── features/
│   │   │   ├── auth/                   api, RoleRoute
│   │   │   ├── documents/             table, upload, versions, api, hook
│   │   │   ├── sharing/               share dialog, api
│   │   │   ├── share-links/           api
│   │   │   ├── trash/                 api
│   │   │   └── admin/                 manage roles, api
│   │   │
│   │   ├── components/
│   │   │   ├── AppLayout.tsx          top bar + nav
│   │   │   ├── DataTable.tsx
│   │   │   ├── FilePreview.tsx
│   │   │   ├── UploadButton.tsx
│   │   │   └── ui/                    Button, Input, Select, Card,
│   │   │                              Badge, Modal, StateViews
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.tsx
│   │   │
│   │   ├── hooks/
│   │   │   └── useFetch.ts
│   │   │
│   │   ├── lib/
│   │   │   ├── api.ts                 axios instance
│   │   │   ├── apiError.ts
│   │   │   ├── cn.ts
│   │   │   └── format.ts
│   │   │
│   │   └── types/
│   │
│   ├── package.json
│   └── vite.config.ts
│
├── ARCHITECTURE.md
├── DECISIONS.md
├── README.md
└── docker-compose.yml
```
