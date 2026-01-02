import { FeedWrapper } from "@/components/feed-wrapper";
import { StickyWrapper } from "@/components/sticky-wrapper";
import { Header } from "./header";
import { UserProgress } from "@/components/user-progress";

const LearnPage = () => {
    return (
        <div className="flex flex-row-reverse gap-[48px] px-6">
            <StickyWrapper>
                <UserProgress
                    activeCourse={{ title: "Spanish", imageSource: "/es.svg" }}
                    hearts={5}
                    points={100}
                    hasActiveSubscription={true} />
            </StickyWrapper>
            <FeedWrapper>
                <Header title="Spannish" />
                <div className="space-y-4">
                    <div className="flex items-center justify-between">

                    </div>
                </div>
            </FeedWrapper>
        </div>
    );
};

export default LearnPage;
