import React from 'react'

export default function Page({ params }: { params: { stuCode: string } }) {
    const { stuCode } = params;
    return (
        <div>
            <h1 className="text-3xl font-bold text-center">
                สวัสดี น.ศ รหัส : {stuCode}, ยินดีต้อนรับสู่หน้าของนักศึกษา
            </h1>
            <hr />
            <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repudiandae magni inventore, eligendi autem fuga non rem tempore minus nemo iure a quibusdam dolorum provident. Id ea neque aut est asperiores?
            </p>
        </div>
    )
}
