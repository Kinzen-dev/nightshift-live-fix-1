export function greet(user) {
  return 'Hi ' + (user?.name ?? 'there');
}
