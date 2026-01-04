import { pgTable, serial, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";

// Örnek tablo - ihtiyacınıza göre düzenleyebilirsiniz
export const courses = pgTable("courses", {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    imageSource: text("image_source").notNull(),
});