import Logo from '../assets/logo.png';

const BrandHeader = ({ heading, subtitle, email }: {
    heading: string,
    subtitle: string,
    email?: string | null
}) => {
    return (
        <header className="flex flex-col items-center text-center mb-7">
            {/* Logo Row */}
            <div className="inline-flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shadow-sm">
                    <img src={Logo} alt='logo' loading='lazy' />
                </div>
                <span className="text-[21px] font-bold tracking-tight text-[#111827]">
                    Connectly
                </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-[28px] sm:text-[30px] font-bold tracking-tight text-[#111827] leading-tight">
                {heading}
            </h1>

            {/* Subtitle */}
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4b5563] max-w-[320px]">
                {subtitle}
                {email && <span className="font-semibold text-[#111827]">{' '}{email}</span>}
            </p>
        </header>
    );
};

export default BrandHeader;