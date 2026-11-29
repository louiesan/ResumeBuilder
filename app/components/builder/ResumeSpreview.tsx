"use client";

import MinimalTemplate from "./templates/MinimalTemplate";
import MinimalImageTemplate from "./templates/MinimalImageTemplate";
import ModernTemplate from "./templates/ModernTemplate";
import { ExcessiveTemplate } from "./templates/ExcessiveTemplate";
import MarketingTemplate from "./templates/MarketingTemplate";
import ModernSidebarTemplate from "./templates/ModernSidebarTemplate";
import { DesignerTemplate } from "./templates/Designer";
import GoldenTemplate from "./templates/GoldenTemplate";
import AcademicTemplate from "./templates/Academic";
import { TechDeveloper } from "./templates/TechDevelopper";
export const ResumeSpreview = ({ data }: { data: any }) => {
  function selectTemplate() {
    switch (data.template) {
      case "minimal-image":
        return (
          <MinimalImageTemplate accentColor={data.accentColor} data={data} />
        );

      case "minimal-template":
        return <MinimalTemplate accentColor={data.accentColor} data={data} />;
      case "modern-template":
        return <ModernTemplate accentColor={data.accentColor} data={data} />;
      case "Excessive-template":
        return <ExcessiveTemplate accentColor={data.accentColor} data={data} />;
      case "Marketing-template":
        return <MarketingTemplate accentColor={data.accentColor} data={data} />;
      case "TechDev-template":
        return <TechDeveloper accentColor={data.accentColor} data={data} />;
      case "academic-template":
        return <AcademicTemplate accentColor={data.accentColor} data={data} />;
      case "Designer-template":
        return <DesignerTemplate accentColor={data.accentColor} data={data} />;
      case "Golden-template":
        return (
          <div className="w-full overflow-hidden rounded-md bg-white p-4">
            <GoldenTemplate accentColor={data.accentColor} data={data} />
          </div>
        );
      case "academic-template":
        return <AcademicTemplate accentColor={data.accentColor} data={data} />;
      case "SideBar-template":
        return (
          <ModernSidebarTemplate accentColor={data.accentColor} data={data} />
        );
      default:
        return <MinimalTemplate accentColor={data.accentColor} data={data} />;
    }
  }
  return (
    <div className="w-full h-full relative bg-white lg:hidden ">
      <div className="scale-50 sm:scale-85 absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-full h-full max-w-170 min-w-170 bg-white drop-shadow-lg drop-shadow-gray-600/40">
        {selectTemplate()}
      </div>
    </div>
  );
};
