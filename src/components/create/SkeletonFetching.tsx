import SkeletonBlock from '../common/SkeletonBlock';

export default function SkeletonFetching({ appName }: { appName: string }) {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-4 flex items-center gap-2 text-sm text-text-1">
        <span className="h-2 w-2 animate-skeleton rounded-full bg-accent" />
        Fetching "{appName}" from ServiceNow…
      </div>
      <div className="flex flex-col gap-3 border border-border-2 bg-bg-1 p-5">
        <SkeletonBlock width="40%" height="11px" />
        <SkeletonBlock width="70%" height="18px" />
        <div className="mt-3 grid grid-cols-2 gap-4">
          <SkeletonBlock height="42px" />
          <SkeletonBlock height="42px" />
          <SkeletonBlock height="42px" />
          <SkeletonBlock height="42px" />
        </div>
      </div>
    </div>
  );
}
