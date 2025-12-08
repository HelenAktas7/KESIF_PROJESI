import AdminLayout from "../components/AdminLayout";
export default function Dashboard() {
    return (
        <AdminLayout>
            <h1 className="text-3xl font-bold text-green-700">
                Hoş Geldiniz 👋
            </h1>

            <p className="text-gray-700 mt-3">
                Keşif platformu yönetim paneline giriş yaptınız.
            </p>
        </AdminLayout>
    );
}
