# Release Process

## 1. Release Types

| Release Type | Description |
|---|---|
| Alpha | Internal technical validation |
| Demo | Stakeholder demonstration |
| MVP | First usable release |
| Beta | Controlled user testing |
| Production | Public or business-critical release |
| Hotfix | Urgent production fix |

## 2. Release Checklist

- [ ] Scope confirmed
- [ ] PRs merged
- [ ] CI passes
- [ ] Tests pass
- [ ] Documentation updated
- [ ] Version updated if applicable
- [ ] Migration reviewed if applicable
- [ ] Environment variables checked
- [ ] Release notes prepared
- [ ] Rollback plan prepared
- [ ] Deployment completed
- [ ] Smoke test completed
- [ ] Monitoring checked if applicable

## 3. Release Notes Template

```markdown
# Release Notes - vX.Y.Z

## Summary

TBC

## Added

- TBC

## Changed

- TBC

## Fixed

- TBC

## Known Limitations

- TBC

## Deployment Notes

- TBC

## Rollback Notes

- TBC
```

## 4. Post-release Validation

After deployment:

- [ ] App starts
- [ ] Login works if applicable
- [ ] Critical workflow works
- [ ] Logs checked
- [ ] Error monitoring checked
- [ ] Performance acceptable
- [ ] Stakeholder informed
