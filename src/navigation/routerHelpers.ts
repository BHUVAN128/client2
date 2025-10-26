import { router } from 'expo-router';

export function pushRoute(path: string) {
  // Central helper to avoid casting across the codebase
  // Use router.push with a typed path if you have generated route types
  return router.push(path as any);
}

export function replaceRoute(path: string) {
  return router.replace(path as any);
}

export function goBack() {
  return router.back();
}

export default { pushRoute, replaceRoute, goBack };
