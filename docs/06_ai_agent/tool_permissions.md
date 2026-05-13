# AI Tool Permissions

## 1. Permission Matrix

| Tool | Read | Write | Execute | Production Access | Approval Required |
|---|---:|---:|---:|---:|---:|
| File System | Yes | TBC | TBC | No | TBC |
| GitHub | Yes | TBC | No | TBC | TBC |
| Database | TBC | TBC | No | No by default | Yes |
| Deployment | TBC | TBC | Yes | TBC | Yes |
| AI Model API | Yes | No | Yes | TBC | TBC |
| Design Tool | Yes | TBC | No | No | TBC |

## 2. Approval Gates

Require human approval for:

- production deployment
- database destructive changes
- payment configuration
- credential changes
- user data export
- security policy changes
- deleting files or records
