import { Separator } from "~/components/ui/separator";
import { SidebarTrigger } from "~/components/ui/sidebar";
import { ProfileDropdown } from "./profile-dropdown";
import { getSupabaseAuthServer } from "~/lib/supabase/auth-server";

export async function SiteHeader() {
  const supabase = await getSupabaseAuthServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <div className="ml-auto flex items-center gap-2">
          <ProfileDropdown
            user={{
              name: user.user_metadata?.name ?? "User",
              email: user.email ?? "",
              avatar: user.user_metadata?.avatar_url ?? "",
            }}
          />
        </div>
      </div>
    </header>
  );
}
