/**
 * @see https://umijs.org/docs/max/access#access
 * */
import {ADMIN_USER} from "@/constants";

export default function access(
  initialState: { currentUser?: API.CurrentUser } | undefined,
) {
  const { currentUser } = initialState ?? {};
  return {
    canAdmin: currentUser && currentUser.authority === ADMIN_USER,
  };
}
