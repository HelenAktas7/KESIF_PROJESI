export default function SectionTitle({ title, subtitle }) {
    return (
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">{title}</h2>
            {subtitle && (
                <p className="text-gray-500">{subtitle}</p>
            )}
        </div>
    );
}
