import TenantResolver from "@/components/TenantResolver";
import { Suspense } from "react";

const Layout = async ({ children }) => {
  return (
    <div>
      <Suspense fallback={<div>Loading tenant...</div>}>
        <TenantResolver >
          {children}
        </TenantResolver>
      </Suspense>

    </div>
  );
};

export default Layout;