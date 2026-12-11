import { Skeleton } from "@/components/ui/Skeleton";
import { Container, Grid, Section, Stack } from "@av-digital/components";

export default function ProductsSkeleton() {
  return (
    <Container size="xl">
      <Section classname="space-y-5">
        <Grid>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-3">
              <Skeleton className="w-full h-60 rounded-xl animate-pulse" />
              <Skeleton className="h-4 w-7/10 animate-pulse" />
              <Skeleton className="h-4 w-5/10 animate-pulse" />
              <Stack gap="md" classname="items-center">
              <Skeleton className="h-10 w-5/10 rounded-lg animate-pulse" />
              </Stack>
            </div>
          ))}
        </Grid>
      </Section>
    </Container>
  );
}
