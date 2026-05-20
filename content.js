(function () {

    console.log("AI Cleaner Loaded");

    // 已处理图片
    const handledSrc = new Set();

    // 创建净化按钮
    function createButton(img) {

        // 已处理跳过
        if (handledSrc.has(img.src)) return;

        handledSrc.add(img.src);

        const wrapper = img.parentElement;

        if (!wrapper) return;

        // 防止重复按钮
        if (wrapper.querySelector('.ai-clean-btn')) return;

        // 父容器相对定位
        const style = getComputedStyle(wrapper);

        if (style.position === 'static') {
            wrapper.style.position = 'relative';
        }

        // 创建按钮
        const btn = document.createElement('button');

        btn.className = 'ai-clean-btn';

        btn.innerText = '净化';

        // 按钮样式
        btn.style.position = 'absolute';

        // 左上角
        btn.style.left = '12px';
        btn.style.top = '12px';

        btn.style.right = 'auto';
        btn.style.bottom = 'auto';

        btn.style.zIndex = '999999';

        btn.style.padding = '10px 16px';

        btn.style.border = 'none';

        btn.style.borderRadius = '14px';

        btn.style.background = 'rgba(0,0,0,0.78)';

        btn.style.backdropFilter = 'blur(12px)';

        btn.style.color = '#fff';

        btn.style.fontSize = '14px';

        btn.style.fontWeight = '600';

        btn.style.cursor = 'pointer';

        btn.style.transition = 'all 0.2s ease';

        btn.style.opacity = '0.82';

        btn.style.boxShadow = '0 4px 14px rgba(0,0,0,0.2)';

        // hover
        btn.onmouseenter = () => {

            btn.style.opacity = '1';

            btn.style.transform = 'translateY(-1px)';
        };

        btn.onmouseleave = () => {

            btn.style.opacity = '0.82';

            btn.style.transform = 'translateY(0)';
        };

        // 点击净化下载
        btn.onclick = async (e) => {

            e.preventDefault();

            e.stopPropagation();

            try {

                btn.innerText = '处理中...';

                // 拉取原图
                const response = await fetch(img.src);

                const blob = await response.blob();

                // 转 bitmap
                const bitmap = await createImageBitmap(blob);

                // 创建 canvas
                const canvas = document.createElement('canvas');

                canvas.width = bitmap.width;

                canvas.height = bitmap.height;

                const ctx = canvas.getContext('2d');

                // 重绘（关键）
                ctx.drawImage(bitmap, 0, 0);

                // 导出
                canvas.toBlob((cleanBlob) => {

                    const url = URL.createObjectURL(cleanBlob);

                    const a = document.createElement('a');

                    a.href = url;

                    a.download = 'cleaned_' + Date.now() + '.png';

                    document.body.appendChild(a);

                    a.click();

                    a.remove();

                    setTimeout(() => {

                        URL.revokeObjectURL(url);

                    }, 3000);

                    btn.innerText = '净化';

                }, 'image/png');

            } catch (err) {

                console.error(err);

                btn.innerText = '失败';

                setTimeout(() => {

                    btn.innerText = '净化';

                }, 2000);
            }
        };

        // 添加按钮
        wrapper.appendChild(btn);
    }

    // 扫描图片
    function scanImages() {

        const images = document.querySelectorAll('img');

        images.forEach(img => {

            // 无src跳过
            if (!img.src) return;

            // 小图跳过
            if (img.width < 300) return;

            // 隐藏图层跳过
            if (img.offsetParent === null) return;

            // 避免重复
            if (handledSrc.has(img.src)) return;

            createButton(img);
        });
    }

    // 初始扫描
    scanImages();

    // 监听DOM变化
    const observer = new MutationObserver(() => {

        scanImages();

    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

})();