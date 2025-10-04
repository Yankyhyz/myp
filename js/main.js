$(document).ready(function() {
    // 导航栏滚动效果
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.header').addClass('header-scrolled');
        } else {
            $('.header').removeClass('header-scrolled');
        }
    });

    // 导航菜单项点击效果
    $('.main-nav a').click(function(e) {
        $('.main-nav a').removeClass('active');
        $(this).addClass('active');
    });

    // 作品筛选
    $('.filter-btn').click(function() {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        const filter = $(this).data('filter');
        
        if(filter === 'all') {
            $('.work-item').show();
        } else {
            $('.work-item').hide();
            $('.work-item[data-category="' + filter + '"]').show();
        }
    });

    // 资源分类功能
    $('.category-btn').click(function() {
        $('.category-btn').removeClass('active');
        $(this).addClass('active');
        
        const category = $(this).data('category');
        
        if(category === 'all') {
            $('.resource-card').show();
        } else {
            $('.resource-card').hide();
            $('.resource-card[data-type="' + category + '"]').show();
        }
    });

    // 资源评分功能
    $('.rate-btn').click(function() {
        const rating = prompt('请为该资源评分(1-5分)：');
        if(rating && !isNaN(rating) && rating >= 1 && rating <= 5) {
            alert('评分成功！');
            // 这里可以添加向后端发送评分的Ajax请求
        } else {
            alert('请输入1-5之间的有效分数！');
        }
    });

    // 评论提交功能
    $('.comment-form button').click(function() {
        const comment = $('.comment-form textarea').val();
        if(comment.trim()) {
            // 这里可以添加向后端发送评论的Ajax请求
            alert('评论提交成功！');
            $('.comment-form textarea').val('');
        } else {
            alert('请输入评论内容！');
        }
    });

    // 账户相关功能
    // 登录表单提交
    $('#loginForm').submit(function(e) {
        e.preventDefault();
        const username = $('#loginUsername').val();
        const password = $('#loginPassword').val();
        
        // 这里添加登录验证逻辑
        if(username && password) {
            alert('登录成功！');
            // 显示个人信息面板
            $('.account-form').hide();
            $('.account-panel').show();
        } else {
            alert('请填写完整的登录信息！');
        }
    });

    // 注册表单提交
    $('#registerForm').submit(function(e) {
        e.preventDefault();
        const username = $('#registerUsername').val();
        const email = $('#registerEmail').val();
        const password = $('#registerPassword').val();
        const confirmPass = $('#confirmPassword').val();

        if(password !== confirmPass) {
            alert('两次输入的密码不一致！');
            return;
        }

        if(username && email && password) {
            alert('注册成功！请登录。');
            // 清空表单
            this.reset();
        } else {
            alert('请填写完整的注册信息！');
        }
    });

    // 修改密码表单提交
    $('#settingsForm').submit(function(e) {
        e.preventDefault();
        alert('密码修改成功！');
    });

    // 更换头像
    $('.change-avatar').click(function() {
        // 这里可以添加更换头像的逻辑
        alert('此功能正在开发中...');
    });

    // 滚动显示动画
    function revealOnScroll() {
        $('.scroll-reveal').each(function() {
            const elementTop = $(this).offset().top;
            const windowHeight = $(window).height();
            const scrolled = $(window).scrollTop();

            if (elementTop < (scrolled + windowHeight - 100)) {
                $(this).addClass('active');
            }
        });
    }

    // 初始检查
    revealOnScroll();

    // 滚动时检查
    $(window).scroll(function() {
        revealOnScroll();
    });

    // 统计数字动画
    $('.stat-number').each(function() {
        const $this = $(this);
        const countTo = parseInt($this.text());
        
        $this.text('0');
        
        $({ countNum: 0 }).animate({
            countNum: countTo
        }, {
            duration: 2000,
            easing: 'swing',
            step: function() {
                $this.text(Math.floor(this.countNum));
            },
            complete: function() {
                $this.text(this.countNum + '+');
            }
        });
    });

    // 平滑滚动
    $('a[href*="#"]').on('click', function(e) {
        e.preventDefault();
        
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top - 100
        }, 500, 'swing');
    });

    // 导航栏滚动效果增强
    let lastScroll = 0;
    $(window).scroll(function() {
        const currentScroll = $(this).scrollTop();
        
        if (currentScroll > lastScroll && currentScroll > 200) {
            $('.header').addClass('header-hidden');
        } else {
            $('.header').removeClass('header-hidden');
        }
        
        if (currentScroll > 50) {
            $('.header').addClass('header-scrolled');
        } else {
            $('.header').removeClass('header-scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // 添加视差滚动效果
    $(window).scroll(function() {
        const scrolled = $(window).scrollTop();
        $('.hero-section').css('background-position', 'center ' + (scrolled * 0.5) + 'px');
    });

    // 账户页面交互
    $(document).ready(function() {
        // 切换登录/注册表单
        $('.auth-tab').click(function() {
            $('.auth-tab').removeClass('active');
            $(this).addClass('active');
            
            const tab = $(this).data('tab');
            $('.auth-form').removeClass('active');
            $(`#${tab}Form`).addClass('active');
        });

        // 登录表单提交
        $('#loginForm').submit(function(e) {
            e.preventDefault();
            // 这里添加登录逻辑
            $('#authForms').hide();
            $('#userDashboard').show();
        });

        // 注册表单提交
        $('#registerForm').submit(function(e) {
            e.preventDefault();
            const password = $('#registerPassword').val();
            const confirmPass = $('#confirmPassword').val();

            if (password !== confirmPass) {
                alert('两次输入的密码不一致！');
                return;
            }

            // 这里添加注册逻辑
            alert('注册成功！请登录');
            $('.auth-tab[data-tab="login"]').click();
        });

        // 进度条动画
        $('.progress').each(function() {
            const width = $(this).css('width');
            $(this).css('width', '0').animate({
                width: width
            }, 1000);
        });

        // 设置保存
        $('#settingsForm').submit(function(e) {
            e.preventDefault();
            alert('设置已保存！');
        });
    });
}); 