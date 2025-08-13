import React from 'react'

export default function Page({ params }: { params: { techerId: string } }) {
    const { techerId } = params;
    return (
        <div>
            <h1 className="text-3xl font-bold text-center">
                สวัสดี อาจารย์ รหัส : {techerId}, ยินดีต้อนรับสู่หน้าของอาจารย์
            </h1>
            <hr />
            <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repudiandae magni inventore, eligendi autem fuga non rem tempore minus nemo iure a quibusdam dolorum provident. Id ea neque aut est asperiores?
            </p>
        </div>
    )
}
