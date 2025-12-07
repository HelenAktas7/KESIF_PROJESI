import argparse
import time
from app.database.connection import init_engine, Base
from app.services.category_service import seed_categories

DEFAULT_CATEGORIES = [
    ("Yoresel Lezzetler", "food"),
    ("Derin Tarih", "history"),
    ("Sonsuz Macera", "adventure")
]

def create_tables():
    engine, _ = init_engine()
    Base.metadata.create_all(bind=engine)
    print("Tables created")

def seed():
    seed_categories(DEFAULT_CATEGORIES)
    print("Categories seeded")

def main():
    parser = argparse.ArgumentParser(description="DB tools for kesif backend")
    parser.add_argument("--create-tables", action="store_true")
    parser.add_argument("--seed-categories", action="store_true")
    args = parser.parse_args()

    for _ in range(10):
        try:
            if args.create_tables:
                create_tables()
            if args.seed_categories:
                seed()
            return
        except Exception as e:
            print("DB not ready yet, retrying...", e)
            time.sleep(2)
    print("Failed to initialize DB after retries")

if __name__ == "__main__":
    main()
