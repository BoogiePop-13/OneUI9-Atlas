"""Chinese icon labels and search aliases for oneui-icons at 35dc3c38.

Names are editorial search aids. Keep upstream stems as the source of identity.
Each row contains a base stem, a short label, then optional search terms.
"""

import re

_GROUPS = {
    "常用操作": """
add 添加 新建 加号 增加 新增 plus 新增项目
add_favorite 添加收藏 加入收藏 喜欢
add_home 添加到主屏 添加到主页 桌面
attach 附件 添加附件 回形针
back_and_forth 往返 双向
bookmark 书签 收藏
bookmark_list 书签列表 收藏夹
checkbox_checked 已勾选 复选框 已选中 对勾
checkbox_unchecked 未勾选 复选框 未选中
clear 清扫 清除 清空 清理
clipboard 剪贴板 粘贴 剪切板
close 关闭 取消 叉号
compose 撰写 新建 编辑
compose_edit 编辑内容 修改 撰写 重命名 改名
copy 复制 拷贝 副本 复制文件 复制到
copy_link 复制链接 拷贝链接
decline 拒绝 取消
delete 删除 垃圾桶 回收站 移除 丢弃 删掉
disable 停用 禁用 关闭
edit 编辑 修改 铅笔 重命名 改名 rename
enable 启用 开启
error 错误 异常 感叹号
error2 错误提示 异常 感叹号
explore 探索 发现
fab_sys_close 浮动关闭按钮 悬浮 叉号
favorite_off 取消收藏 未收藏 爱心 喜欢
favorite_on 已收藏 添加收藏 爱心 喜欢
favorites_list 收藏列表 收藏夹
filter_by 筛选 过滤
find 查找定位 搜索 寻找
flag 旗帜 标记
heart 爱心 心形 喜欢 收藏
help 帮助 问号
history 历史记录 最近
ic_info 信息提示 详情
info 信息 详情 关于
like 喜欢 点赞
link 链接 链条
link_sharing 链接分享 分享链接 共享
list_add 添加到列表 新增
list_filter 筛选列表 过滤
list_search 搜索列表 查找
list_sort 列表排序
minus 减号 减少 缩小
more 更多 菜单 竖三点 更多选项 三点 三个点 省略号 overflow menu 更多操作 三个小点 三个圆点 三个竖点
move 移动 移至 剪切 移动文件 移动到 搬移 转移 移动至
open 打开
pin 固定 置顶 图钉
pin_off 取消固定 取消置顶 图钉
quick_share 快速分享 快速共享 快传 互传
read 朗读 语音
read1 阅读 书本
redo 重做 恢复
refresh 刷新 重新加载
remove 移除 删除 减号
reorder 重新排序 拖动排序
reorder_favorites 收藏排序
revert 还原 恢复 撤销
reverted 已还原 恢复
save 保存 存储
save_copy 保存副本 另存为 复制
search 搜索 查找 放大镜 查询 搜寻
select_all 全选 全部选中
selected 已选中 选择 对号 勾选 确认 完成
share 分享 共享 发送 转发 分享到
show_action_list 显示操作列表 菜单
star 星标 五角星 收藏
support 支持 帮助
sync 同步 刷新
tag 标签 标记
tips 提示 技巧
tool 工具
touch_and_hold 长按 按住
tw_ic_ab_edit_mtrl 工具栏编辑 修改 重命名 铅笔
undo 撤销 撤回 返回上一步
unknown 未知
warning 警告 警示 感叹号
""",
    "导航与布局": """
align_bottom 底部对齐 下对齐
align_top 顶部对齐 上对齐
all_apps 全部应用 应用列表
apps 应用 应用程序 应用抽屉
arrow_down 向下箭头 下拉
arrow_down2 向下箭头·2 下拉
arrow_left 向左箭头 返回 上一个 返回箭头
arrow_left2 向左箭头·2 返回
arrow_right 向右箭头 前进 下一个
arrow_right2 向右箭头·2 前进
arrow_to_left 移至左侧 左箭头
arrow_to_right 移至右侧 右箭头
arrow_up 向上箭头 收起
arrow_up2 向上箭头·2 收起
back 返回 后退 上一步 左箭头 返回键 返回箭头
back_old 返回（旧版） 后退 上一步 左箭头 返回键
close_all_tabs 关闭所有标签页 网页
close_left_tab 关闭左侧标签页
close_right_tab 关闭右侧标签页
collapse 收起 折叠 合拢
context 场景 上下文
drawer 抽屉 侧滑菜单 导航栏
edge_panels 侧屏面板 侧边栏
expand 展开 扩展
expand_alt 展开（另一款） 扩展
expand_horizontal 水平展开 横向
expand_vertical 垂直展开 纵向
fit_to_screen 适应屏幕 全屏
go_to_bottom 跳到底部 回到底部 滚动到底 向下 到底部 返回底部
go_to_top 回到顶部 返回顶部 回顶部 回顶 置顶 向上 回最上面 置顶箭头
grouped_tabs 标签页组 分组
home 主页 首页 主屏 主屏幕 桌面 房子 返回主页 主界面 住宅
ic_horizontal_resizing 调整宽度 水平缩放
ic_mw_divider_option_btn_rotate_3w_lr2_mtrl 三窗口左右旋转 分屏 多窗口
ic_mw_divider_option_btn_rotate_3w_parallelh_mtrl 三窗口横向旋转 分屏 多窗口
ic_mw_divider_option_btn_rotate_3w_parallelv_mtrl 三窗口纵向旋转 分屏 多窗口
ic_restart_fullscreen 全屏重启
ic_samsung_sysbar_docked_dark 导航栏分屏（深色） 多窗口
ic_samsung_sysbar_ime 导航栏输入法 键盘
ic_split_view 分屏视图 多窗口
ic_vertical_resizing 调整高度 垂直缩放
list 列表 清单
list_extended 多行列表
list_grid 网格列表 宫格
list_view_by 切换列表视图 排列方式
minimize 最小化 缩小
navigationbar 导航栏 导航条
new_tab 新建标签页 网页
open_link_right 右侧打开链接
open_split_view 打开分屏 多窗口
page_navigator 页面导航
recent 最近记录 历史 最近使用
recent_timeline 最近时间线 历史
recent_view 最近查看 历史记录
resize 调整大小 缩放
sesl_fastscroll_thumb_alpha 快速滚动滑块 滚动条
sidebar 侧边栏 菜单
smart_popup 智能弹窗 悬浮窗
snap_left 靠左停放 贴靠左侧
snap_right 靠右停放 贴靠右侧
split_screen 分屏 多窗口
swipe_down 向下滑动 下拉
swipe_left 向左滑动
swipe_right 向右滑动
swipe_up 向上滑动 上拉
sysbar_back 导航栏返回 返回键 后退 上一步
sysbar_back_ime 收起键盘 返回键 隐藏键盘 输入法
sysbar_docked 导航栏分屏 多窗口
sysbar_home 导航栏主页 首页 主屏幕 主页键 返回主页
sysbar_recent 导航栏最近任务 多任务 后台
tabs 标签页 选项卡
tabs_from_devices 其他设备的标签页
view_table 表格视图
widget 小组件 桌面部件 控件
""",
    "文件与存储": """
accounts_backup 帐户与备份 账号 账户
add_pdf 添加PDF 新增文档
add_pdf_new 添加PDF（新版） 新增文档
analyze_storage 分析存储 空间
apk 安装包 安卓应用
audio_folder 音频文件夹 音乐目录
backups 备份
clear_storage 清理存储 释放空间 清空
cloud 云端 云盘 云存储
compressed 压缩文件 压缩包 解压 zip
create_folder 新建文件夹 创建文件夹 添加目录
device_memory 设备内存 存储
document 文档 文件
download 下载 保存 向下箭头
download_circle 圆形下载 保存 向下箭头
empty_trash 清空回收站 删除 垃圾桶
folder 文件夹 文件目录 我的文件 文件管理
folder_check 选中文件夹 勾选 目录
folder_down 下载文件夹 目录
folder_home 文件夹主页 主目录 首页
folder_open 打开文件夹 目录
folder_root 根文件夹 根目录
folder_shrink 收起文件夹 目录
folder_to_left 文件夹移至左侧 移动文件夹 目录
folder_to_right 文件夹移至右侧 移动文件夹 目录
google_drive 谷歌云端硬盘 云盘 网盘
import 导入
manage_storage 管理存储 存储空间
network_storage 网络存储 网盘 NAS
network_storage_manage 管理网络存储 网盘 NAS
one_drive 微软云盘 网盘
plug_in_download 下载插件
plug_in_manager 插件管理
remove_from_folder 从文件夹移除 删除 目录
samsung_cloud_drive 三星云盘 云存储
sd_card SD卡 存储卡 内存卡
storage_share 存储共享 文件分享
upload 上传 导出 向上箭头
""",
    "通话与消息": """
account_circle 圆形帐户 头像 账户 账号 个人
add_contact 添加联系人 新建联系人 通讯录
advanced_call 高级通话 电话
ai_call_answer 智能接听 电话 来电 AI
ai_call_screening 智能来电筛选 通话过滤 AI
alwaysask 始终询问
bluetooth_call 蓝牙通话 电话
bluetooth_video_call 蓝牙视频通话
business_number 工作号码 商务电话
call 通话 电话 拨打 呼叫
call_captions 通话字幕
call_log 通话记录 电话 历史
call_on_hold 通话保持 等待
call_on_other_devices 在其他设备上通话 电话
call_reject 拒接 来电 挂断电话
call_screening 来电筛选 通话过滤
call_screening_message 来电筛选消息
call_sharing 通话共享 分享
call_text_other_device 跨设备通话和短信
call_transcribe 通话转写 录音转文字
chat_translation 聊天翻译 对话
clear_default_call 清除默认通话
community 社区 社群
community1 社区·1 社群
community2 社区·2 社群
contact 联系人 通讯录 人像
contact_relationships 联系人关系 通讯录
dialing_keyboard 拨号键盘 拨号盘 数字键盘 电话
direct_voicemail 直接转入语音信箱 留言
during_call 通话中 电话
during_call_profile 通话中头像
email 邮件 邮箱 电子邮件 信封
email_read 已读邮件 信封
email_sent 已发送邮件 发件箱
emergency_call 紧急呼叫 急救电话 SOS
group 群组 分组 群聊
group_sharing 群组分享 共享
hd_calling 高清通话 HD
ic_foldable_send 折叠屏发送
ic_foldable_voice 折叠屏语音
inbox 收件箱 邮件
incoming_call 来电 呼入 接听电话
incoming_forwarded_call 来电转接 呼叫转移
incoming_message 收到消息 短信 接收信息
incoming_video_call 视频来电 视频通话
intimate_conversation 私密对话 聊天
merge_calls 合并通话 电话会议
message 消息 短信 信息 聊天 对话 气泡
message_bot 聊天机器人 消息
message_group 群聊 群组消息
message_new 新消息 新建短信
message_phishing 钓鱼短信 诈骗消息
message_quick_response 快速回复 消息 短信
message_schedule 定时消息 定时短信
message_spam 垃圾短信 骚扰消息
missed_call 未接来电 未接电话
one_way_video_call 单向视频通话
outbox 发件箱 邮件
outgoing_call 拨出电话 去电 呼出 通话
outgoing_message 发出消息 发送短信
outgoing_video_call 拨出视频通话
phone 电话 手机 拨号 通话
phone1 电话·1 手机 拨号 通话
phone2 电话·2 手机 拨号 通话
phone_call_someone 拨打联系人电话 通话
phone_new 电话（新版） 手机 拨号 通话
profile 个人资料 人像 头像 用户
profile_card 个人名片 联系人
quickpanel_icon_video_call_effects 视频通话效果 快捷面板
real_time_text 实时文本 RTT
receiving_message_from_keywords 按关键词接收消息 短信
receiving_message_from_someone 接收指定联系人消息 短信
receiving_message_including_some_keywords 接收含关键词的消息 短信
record_call 通话录音 电话录音
reply 回复 回信
reply_all 回复全部
report_spam 举报骚扰 垃圾短信
secure_call 安全通话 加密电话
secure_video_call 安全视频通话 加密
send 发送 纸飞机 发出 发消息
send2 发送·2 纸飞机 发出
send_alt 发送（另一款） 纸飞机
smart_reply 智能回复
split_calls 拆分通话
start_real_time_text 开启实时文本 RTT
subscreen_notification_icon_reply 外屏回复 通知
swap_calls 切换通话
text_on_other_devices 跨设备短信
video_call 视频通话 视频电话
video_call_non_capable 视频通话不可用 视频电话
wifi_call_spr 无线通话（Sprint） WiFi 电话
wifi_call_vzw 无线通话（Verizon） WiFi 电话
wifi_video_call 无线视频通话 WiFi 电话
wifi_video_call_non_capable 无线视频通话不可用 WiFi 电话
wifi_video_call_tmo_global 无线视频通话（T-Mobile） WiFi 电话
wifi_video_call_vzw 无线视频通话（Verizon） WiFi 电话
""",
    "声音与媒体": """
amplify_sound 声音放大 音量 增强
audio 音频 音符 音乐 音量 音效
audio2 音频·2 音符 音乐 声波
audio_jack 耳机插孔 音频接口
audio_melon Melon音乐 音频
audio_noti 通知音量 声音 铃声 提示音
audio_noti_mute 通知静音 音量 消音
audio_share 音频分享 音乐共享
audio_system 系统音量 声音 提示音
audio_system_mute 系统静音 音量 消音
beep_once 单次提示音 哔声
control_next 下一首 下一个 下一曲 快进 切歌
control_next2 下一首·2 下一个 下一曲 快进 切歌
control_pause 暂停 停播 媒体控制 播放暂停
control_pause_circle 圆形暂停 媒体控制 播放暂停
control_play 播放 开始 播放器 三角
control_play_circle 圆形播放 开始 播放器
control_previous 上一首 上一个 上一曲 快退 切歌
control_previous2 上一首·2 上一个 上一曲 快退 切歌
control_stop 停止播放 方形
convert_recording 转换录音
dolby_atmos 杜比全景声 音效
equalizer 均衡器 音效
equalizer2 均衡器·2 音效
explicit 成人内容限制 分级
fab_video_controls_open 打开视频控件 播放 悬浮
hide_video 隐藏视频
ic_audio_accessibility 辅助功能音量 声音 无障碍
ic_audio_bixby Bixby音量 语音助手 声音
ic_audio_bluetooth 蓝牙音量 音频 声音
ic_audio_call 通话音量 电话 声音
ic_audio_media_mute 媒体静音 音量 消音 无声
ic_audio_media_note 媒体音符 音量 音乐
ic_audio_media_wave_l 媒体高音量 声波 扬声器 喇叭
ic_audio_media_wave_s 媒体低音量 声波 扬声器 喇叭
ic_notifications_mute 通知静音模式 音量 无声 消音
ic_notifications_sound 通知声音 音量 铃声
ic_notifications_vibrate 通知振动模式 震动 音量
ic_ringtone_sound 来电铃声 声音 音量
interview_microphone 采访麦克风 话筒 录音
large_recording 长录音
list_audio 音频列表 歌单 播放列表
listen 听取 收听 聆听
live_caption 实时字幕
media_gestures 媒体手势 播放控制
media_volume 媒体音量 声音 扬声器 喇叭
mic 麦克风 话筒 录音
mic1 麦克风·1 话筒 录音
microphone_settings 麦克风设置 话筒
mono_audio 单声道 音频
movie 电影 影片 视频
music 音乐 音符 歌曲
music_alt 音乐（另一款） 音符 歌曲
mute_recording 录音静音 消音 无声
old_recordings 旧录音
popup_player 弹窗播放器 画中画 视频
quickpanel_icon_audio_eraser 音频橡皮擦 消音 降噪
quickpanel_icon_mic_mode 麦克风模式 话筒
recording_cleanup 清理录音
repeat 循环播放 重复
repeat1 单曲循环 重复播放
repeat_all 全部循环 重复播放
repeat_off 关闭循环 重复播放
short_recording 短录音
shuffle 随机播放 打乱
shuffle_off 关闭随机播放
sound 声音 音量 扬声器 喇叭 响铃 有声
sound_balance 左右声道平衡 声音 音量
sound_bluetooth 蓝牙声音 音量 扬声器
sound_mute 静音 音量 消音 无声 禁音 喇叭 音量静音 静音模式 关闭声音
sound_mute_all 关闭所有声音 全部静音 音量 无声
sound_vibrate 振动模式 震动 音量 手机振动 震动模式 振动模式
source 输入源 信号源
spam_recording 骚扰录音
speaker_summary 发言人摘要 说话人
speech_person 发言人 说话人
speed 速度 倍速
speed_player 播放速度 倍速
transcribe_recording 录音转写 语音转文字
transcript_viewer 查看转写文本 录音
tw_ic_audio_accessibility_mtrl 辅助音量 无障碍 声音
tw_ic_audio_alarm_mtrl 闹钟音量 闹铃 声音
tw_ic_audio_wire_earphone_mtrl 有线耳机音量 声音
vibrate 振动 震动 手机振动 音量 震动模式 振动模式
video 视频 影片
voice 语音 声音
voice_focus 语音聚焦 人声
voice_recorder 录音机 麦克风
voice_wakeup 语音唤醒
volume 音量 声音 扬声器 喇叭 音量控制
volume_down 降低音量 音量减 调小音量 小声 喇叭
volume_edit 调节音量 音量设置
volume_up 提高音量 音量加 调大音量 大声 喇叭
""",
    "相机与图库": """
action_video_enhancer 增强视频动作
ai_colour 智能调色 AI
album 相册 图库 照片集
aperture 光圈 镜头
astro_photo 星空摄影 天文
astro_portrait 星空人像 天文
auto_frame 自动取景 构图
bg_blur 背景虚化 模糊
burst_shot 连拍 拍照
camera 相机 拍照 照相机 摄像头
camera_blur 相机虚化 模糊
camera_new 相机（新版） 拍照 照相机 摄像头
camera_share 共享相机 相机分享 摄像头
camera_timer_10 10秒自拍 倒计时 相机
camera_timer_2 2秒自拍 倒计时 相机
camera_timer_5 5秒自拍 倒计时 相机
camera_timer_off 关闭自拍计时 倒计时 相机
change_image 更换图片 替换照片
cinematic_look 电影质感 胶片
color_mix_hue 混色色相 调色
color_mix_luminance 混色亮度 调色
color_mix_saturation 混色饱和度 调色
create_movie 创建影片 视频
crop_bottom_left 左下裁剪
crop_bottom_right 右下裁剪
crop_to_fit 裁剪适配
crop_top_left 左上裁剪
crop_top_right 右上裁剪
exposure 曝光
extract_from_video 从视频提取 截帧
eyes 眼睛 美颜
fg_flash_off 关闭闪光灯
fg_flash_on 开启闪光灯
filter_tab 滤镜选项卡
flip_h 水平翻转 镜像
focus_peaking 峰值对焦
gallery 图库 相册 照片 图片 图集
gallery_album 图库相册 照片集
gallery_story 图库故事 相册 照片
gif 动图 动画
icon360 全景360° 全景照片
image 图片 图像 照片 相册
image_alt 图片（另一款） 图像 照片
image_error 图片加载失败 图像 错误
image_search 图片搜索 搜图 识图
image_stack 图片堆叠 照片组
image_visual 视觉图像 图片
images 多张图片 照片 相册
jpeg JPEG图片 照片
ken_burns 平移缩放效果 运镜
lightbalance 光线平衡
long_legs 长腿 美颜
makeup 美妆 美颜
memory_collection 回忆集 相册
motion 运动效果 动态
motion_blur 动态模糊
motion_photo 动态照片 实况
motion_photo_auto 自动动态照片 实况
motion_photo_off 关闭动态照片 实况
multi_auto_focus 多点自动对焦
multiple_exposure 多重曝光
nd_filter 减光镜 中性密度滤镜
object 对象
object_eraser 对象橡皮擦 消除物体
panoramic_video 全景视频
perspective_horizontal 水平透视 校正
perspective_vertical 垂直透视 校正
photo_editor_blur 照片模糊 虚化
portrait_video 人像视频
ratio 画幅比例 长宽比
ratio11 方形1∶1 长宽比 画幅 比例 1:1
ratio112nd 方形1∶1（款2） 长宽比 画幅 比例 1:1
ratio169 宽屏16∶9 长宽比 画幅 比例 16:9
ratio1692nd 宽屏16∶9（款2） 长宽比 画幅 比例 16:9
ratio2nd 画幅比例（款2） 长宽比
ratio34 纵向3∶4 长宽比 画幅 比例 3:4
ratio342nd 纵向3∶4（款2） 长宽比 画幅 比例 3:4
ratio43 横向4∶3 长宽比 画幅 比例 4:3
ratio432nd 横向4∶3（款2） 长宽比 画幅 比例 4:3
ratio916 竖屏9∶16 长宽比 画幅 比例 9:16
ratio9162nd 竖屏9∶16（款2） 长宽比 画幅 比例 9:16
ratio_free 自由比例 长宽比 画幅
ratio_free2nd 自由比例（款2） 长宽比 画幅
ratio_full 全屏比例 长宽比 画幅
ratio_full2nd 全屏比例（款2） 长宽比 画幅
ratio_landscape_off 关闭横向比例 长宽比 画幅
ratio_landscape_on 开启横向比例 长宽比 画幅
ratio_portrait_off 关闭纵向比例 长宽比 画幅
ratio_portrait_on 开启纵向比例 长宽比 画幅
raw RAW原片 图片
raw_jpeg RAW与JPEG 原片 图片
record 录像 录制 视频
rectify 裁剪校正
rotate 旋转
saturation 饱和度
shadow 阴影
single_take_customized_option_boomerang_on 一键多拍·回旋视频
single_take_customized_option_collage_on 一键多拍·拼图
single_take_customized_option_cropped_shot_on 一键多拍·裁剪照片
single_take_customized_option_dynamic_slow_mo_on 一键多拍·动态慢动作
single_take_customized_option_filtered_photo_on 一键多拍·滤镜照片
single_take_customized_option_highlight_video_on 一键多拍·精彩片段
slim_face 瘦脸 美颜
split_video 分割视频 剪辑
spot_remover 祛斑 去除瑕疵 美颜
strech 画面拉伸
switch_video_camera 切换摄像头 前后镜头 视频
tint 色调
tone_tab 色调选项卡
transform 变换
trim 修剪 剪切 裁剪 剪辑
video_360 全景视频360°
video_capture 视频截帧 截图
video_dissolve 视频叠化 转场
video_enhancer 视频增强
video_filter 视频滤镜
zebra_stripes 斑马纹 曝光
""",
    "编辑与输入": """
basic 标点符号 问号 感叹号
bracket 括号
brush 画笔 笔刷
copy_translation 复制译文 翻译
cursor_select_handle_left 左侧选择手柄 光标
cursor_select_handle_middle 中间选择手柄 光标
cursor_select_handle_right 右侧选择手柄 光标
deco_bubble 装饰气泡 表情
emoji 表情符号 笑脸
emoji2 表情符号·2 笑脸
emoji_category_action 动作表情
emoji_category_angry 生气表情
emoji_category_animal 动物表情
emoji_category_greeting 问候表情
emoji_category_happy 开心表情 笑脸
emoji_category_love 爱心表情
emoji_category_sad 难过表情 哭脸
emoji_category_surprise 惊讶表情
emoji_category_trouble 苦恼表情
font_size 字号 字体大小
hand_writing 手写 笔迹
hand_writing_change_style 更改手写样式
hand_writing_convert_text 手写转文字
hand_writing_input 手写输入
headers_and_bullets 标题与项目符号
hide_keyboard 隐藏键盘 收起键盘 输入法
highlight 高亮 荧光笔
ic_foldable_emoji 折叠屏表情
ic_ksh_key_meta Meta键 键盘
insert_table 插入表格
kaomoji 颜文字 表情
keyboard 键盘 输入法
keyboard_arrow_down 键盘向下箭头 输入法
keyboard_arrow_left 键盘向左箭头 输入法
keyboard_arrow_right 键盘向右箭头 输入法
keyboard_arrow_up 键盘向上箭头 输入法
keyboard_btn_delete 删除键 退格 退格键 键盘 输入法
keyboard_btn_enter 回车键 换行 键盘 输入法
keyboard_btn_shift 上档键 大小写 换挡 键盘 输入法
keyboard_btn_space 空格键 键盘 输入法
keyboard_fixed 固定键盘 输入法
keyboard_floating 悬浮键盘 输入法
keyboard_japanese_email 日文邮箱键 键盘 输入法
keyboard_japanese_email02 日文邮箱键2 键盘 输入法
keyboard_japanese_small 日文小写键 键盘 输入法
keyboard_japanese_url 日文网址键 键盘 输入法
keyboard_japanese_url_jp 日文域名键 键盘 输入法
keyboard_language_en_nomal 英文键盘 输入法
keyboard_language_kr_nomal 韩文键盘 输入法
keyboard_language_nomal 切换语言 键盘 输入法
keyboard_mode 键盘模式 输入法
keyboard_mode_floating 浮动键盘模式 输入法
keyboard_mode_one_hand 单手键盘模式 输入法
keyboard_mode_split 分离键盘模式 输入法
keyboard_mode_standard 标准键盘模式 输入法
keyboard_numeric_thai 泰语数字键盘 输入法
keyboard_numeric_vietnamese 越南语数字键盘 输入法
keyboard_sound 键盘声音 输入法
keyboard_split 分离键盘 输入法
keyboard_standard 标准键盘 输入法
keyboard_vibration 键盘振动 震动 输入法
keyboard_zwnj 零宽不连字 键盘 输入法
lasso 套索 选区
lasso_add 套索添加 选区
lasso_auto 自动套索 选区
lasso_remove 套索移除 选区
lecture_notes 课堂笔记
letters 希腊字母
memo 备忘录 便签 笔记
memo_scanner 扫描备忘录 便签 笔记
next_paragraph 下一段 段落
notes 笔记 便签 备忘录
notes_new 笔记（新版） 便签 备忘录
page_settings 页面设置
page_template 页面模板
page_theme 页面主题
palette 调色板 颜色
paste_plain_text 粘贴纯文本 剪贴板
pen 书写笔 手写
pen_calligraphy 书法笔
pen_calligraphy_brush 书法毛笔
pen_drawing 绘图笔
pen_eraser 橡皮擦 擦除
pen_fountain 钢笔
pen_marker 记号笔 马克笔
pen_marker_round 圆头记号笔 马克笔
pen_mode 画笔模式
pen_mosaic 马赛克笔
pencil 铅笔 绘画
previous_paragraph 上一段 段落
resize_keyboard 调整键盘大小
select_all_text 全选文本 全选文字
selection_lasso 套索选择 选区
selection_rectangle 矩形选择 选区
shape 形状
shorten_text 缩短文本 精简文字
speak_keyboard_input 朗读键盘输入
spelling_and_grammar 拼写与语法 校对
spoid 吸管 取色器
sticker 贴纸
sticker_edit 编辑贴纸
summary_style 摘要样式
symbol_dollar 美元符号 货币
symbols 符号
text 文字 文本
text_align 文字对齐 文本
text_align_center 居中对齐 文字 文本
text_align_left 左对齐 文字 文本
text_align_right 右对齐 文字 文本
text_animation 文字动画 文本
text_bold 粗体 加粗 文字 文本
text_check_off 取消勾选 文字 文本
text_check_on 勾选列表 文字 文本
text_direct_writing 直接书写 文字 文本
text_dot 项目符号 文字 文本
text_font_bg_color 字体背景色 文字 文本
text_font_color 字体颜色 文字 文本
text_indent 增加缩进 文字 文本
text_italic 斜体 文字 文本
text_numbering 编号 文字 文本
text_outdent 减少缩进 文字 文本
text_setting 文字设置 文本
text_strikethrough 删除线 文字 文本
text_style_bold 粗体样式 加粗 文字 文本
text_style_default 默认样式 文字 文本
text_style_glow 发光样式 文字 文本
text_style_italic 斜体样式 文字 文本
text_style_round 圆体样式 文字 文本
text_style_stroke 描边样式 文字 文本
text_style_thin 细体样式 文字 文本
text_style_underline 下划线样式 文字 文本
text_underline 下划线 文字 文本
topical 主题列表 项目符号
translate 翻译
transliteration 音译 转写
writing_style 写作风格
""",
    "系统与设置": """
accessibility 辅助功能 无障碍
accessibility2 辅助功能·2 无障碍
action_run_a_quick_command 执行快捷指令
ai 人工智能 星光 AI
ai_assistant 智能助手 AI
ai_transcribe 智能转写 AI 语音转文字
air_action 隔空操作 手势
always_get_key_notifications 始终接收重要通知
alwys_on_display 息屏显示 熄屏 常亮显示 AOD
app_closed 应用已关闭
automation 自动化
battery 电池 电量
battery_power_saving 电池省电模式 节电
battery_saver_new 省电模式（新版） 节电 电池
battery_unknown 未知电量 电池
batterylevel 电量水平 电池
bixby 三星语音助手
brightness 亮度 太阳 显示
charging 充电 电池 闪电
charging1 充电·1 电池 闪电
color_adjustment 颜色调整 色彩校正
color_inversion 颜色反转 反色
confirm_before_next_action 操作前确认
contrast 对比度
dark 深色模式 暗色 黑暗 夜间
dark_website 深色网页 暗色
device_health 设备维护 设备健康
digital_wellbeing 数字健康 数字生活
do_not_disturb 勿扰模式 免打扰 请勿打扰
dual_app 应用分身 双开
edge_light 侧屏闪光 边缘灯效
enhanced_processing 增强处理 性能
eye_comfort_shield 护眼模式 蓝光
flashlight 手电筒 照明
flex_mode 立式交互模式 折叠 悬停
force_stop 强制停止 结束运行
hear 听觉 耳朵
hearing_loud 高音量听觉
hearing_none 无听觉
hearing_normal 正常听觉
ic_assistant_attention_indicator 助手注意提示
ic_category_accessibility 辅助功能分类 无障碍 设置分类
ic_category_battery_performance 电池与性能 设置分类
ic_category_capture 屏幕捕捉 截屏 设置分类
ic_category_connected_devices 已连接的设备 设置分类
ic_category_connections 连接设置 设置分类
ic_category_display 显示设置 设置分类
ic_category_mode 模式 设置分类
ic_category_nowplaying 正在播放 设置分类
ic_category_security_privacy 安全与隐私 设置分类
ic_category_sound 声音设置 音量 设置分类
ic_category_utilities 实用工具 设置分类
ic_charging_noti 充电通知 电池
ic_cover_charging 外屏充电 电池
ic_head_tracking 头部跟踪
ic_icon_charging 充电标志 电池
ic_icon_superfast 超级快充 电池 充电
ic_magnification_button_window 窗口放大 放大镜
ic_magnification_menu_expand 展开放大菜单 放大镜
ic_magnification_menu_large 大号放大镜
ic_magnification_menu_medium 中号放大镜
ic_magnification_menu_resize 调整放大镜大小
ic_magnification_menu_small 小号放大镜
ic_note_task_shortcut_keyguard 锁屏笔记快捷方式
ic_quick_panel_icon_accessibility_color_adjustment 快捷颜色调整 辅助功能
ic_quick_panel_icon_extra_dim 额外调暗 亮度
ic_quick_settings 快捷设置 快速面板
ic_rotate_device_off 关闭自动旋转 锁定方向
ic_samsung_sysbar_accessibility_button 导航栏辅助功能 无障碍
ic_screen_capture 捕捉屏幕 截屏 截图
ic_screen_record 屏幕录制 录屏
ic_summarize_notification 通知摘要
ic_suw_quickpanel_separated 独立快捷面板
keyguard_battery_protection 锁屏电池保护
labs 实验室
lockscreen_wallpaper 锁屏壁纸 背景
magnifying_glass01 放大镜1
magnifying_glass02 放大镜2
magnifying_glass03 放大镜3
modes_and_routines 模式与日常程序 自动化
notice 公告 提醒
notification 通知角标 消息 提醒
notification1 通知铃铛 提醒
notification_vibrate 通知振动 震动
notification_with_keyword 关键词通知
nowbar_battery_charging_icon 实时栏充电 电池
nowbar_battery_fast_charging_icon 实时栏快充 电池 充电
original_website_theme 网页原始主题
power 电源 开关 关机
prompt_from_menu 菜单提示
qs_setting_edit_remove_badge 移除快捷设置 删除
quick_command 快捷指令 快速命令
quick_panel_icon_blue_light_filter 蓝光过滤 护眼
quick_panel_icon_eye_comfort_shield 快捷护眼模式 蓝光
refresh_rate 屏幕刷新率
restart 重启 重新启动
routines_old 日常程序（旧版） 自动化
samsung_account 三星帐户 账号 账户
save_battery 节省电量 电池
screen_capture 屏幕截图 截屏
screen_flash_noti 屏幕闪光通知
screen_resolution 屏幕分辨率
screen_shortcuts 屏幕快捷方式
screen_timeout 屏幕超时 自动熄屏
screen_zoom 屏幕缩放
screenshot 截图 截屏 屏幕快照
script 脚本工具 扳手
settings 设置 齿轮 设定 偏好
subscreen_notification_icon_open_app 外屏打开应用 通知
system_alert_window 系统悬浮窗
systemui_ic_able 无障碍按钮 辅助功能
theme 主题
theme_park 主题公园
tw_ic_ab_power_mtrl 工具栏电源 关机
tw_ic_ab_setting_mtrl 工具栏设置 齿轮
tw_ic_ai_assistant 系统智能助手 AI
tw_ic_do_end_session 结束会话
tw_ic_do_poweroff 关机 电源
tw_ic_do_prokioskmode 专用终端模式
tw_ic_do_restart 电源菜单重启 重新启动
vision 视觉 视力
wallpaper 壁纸 背景
wallpaper_blur 壁纸虚化 模糊
""",
    "安全与隐私": """
biometric_type_face 面部识别 人脸识别 人脸解锁 生物识别
biometric_type_fingerprint 指纹识别 指纹解锁 生物识别
block 屏蔽 阻止 拦截 禁止 黑名单
cookie 浏览器Cookie 网站数据
emergency 紧急情况 求救 SOS
fingerprint_error_move 指纹位置错误 重新放置手指
fingerprint_error_timeout 指纹验证超时
fingerprint_error_wipe 请擦拭指纹传感器
knox 三星安全平台
lock 锁定 上锁 锁头 加锁
lock2 锁定·2 上锁 锁头 加锁
lock_phone 锁定手机 锁屏
lockscreen 锁屏 锁定屏幕
new_secret_tab 新建私密标签页 无痕 隐私
page_lock 锁定页面 加锁
page_unlock 解锁页面
parental_control 家长控制 儿童
password_hide 隐藏密码 眼睛 闭眼
password_show 显示密码 眼睛 睁眼
pin_bouncer_confirm 确认PIN码 密码
privacy 隐私 隐私保护
privacy_display 防窥显示 隐私屏幕
private_share 私密分享 隐私共享
quick_panel_icon_cameraaccess_off 禁止访问相机 摄像头权限
report 举报 报告
scam_guard 诈骗防护 防骗 拦截
secret_mode 私密模式 无痕 隐私
security 安全 防护 盾牌
security2 安全·2 防护 盾牌
security3 安全·3 防护 盾牌
trusted_contact 受信任联系人
tw_ic_do_emergencymode 紧急模式 SOS
tw_ic_do_emergencysos 紧急求救 SOS
tw_ic_do_lockdown 锁定模式 安全锁定
tw_ic_do_safemode 安全模式
unlock 解锁 开锁
unlock_phone 解锁手机
work_private 工作与个人资料
work_profile 工作资料 公文包
""",
    "网络与连接": """
airplane_mode 飞行模式 飞机 离线
auto_hotspot 自动热点
auto_sync 自动同步
bluetooth 蓝牙 蓝牙连接 BT
bluetooth_device 蓝牙设备 配对
bluetooth_device_connect 连接蓝牙设备 蓝牙连接 配对
bluetooth_device_disconnect 断开蓝牙设备 蓝牙断开 取消配对
bluetooth_headset 蓝牙耳机 耳麦
bluetooth_off 关闭蓝牙 蓝牙关闭
clipboard_devices 跨设备剪贴板 复制 粘贴
continue_apps_on_other_devices 跨设备继续使用应用 接续
dex 三星桌面模式 DeX
ic_auracast 广播音频 蓝牙 Auracast
ic_quick_panel_icon_wifi_no_detected 未发现无线网络 WiFi WLAN
ic_satellite_not_connected 卫星未连接
internet_web_search 网页搜索 浏览器
internet_website 网站 网址 网页 浏览器
link_to_windows 连接至Windows 电脑 跨设备
link_to_windows2 连接至Windows·2 电脑 跨设备
list_sim1 手机卡1 SIM卡
list_sim2 手机卡2 SIM卡
list_sim3 手机卡3 SIM卡
list_sim_call 通话卡 电话 SIM卡 手机卡
list_sim_heart 爱心手机卡 SIM卡
list_sim_home 家庭卡 SIM卡 手机卡
list_sim_internet 上网卡 SIM卡 手机卡
list_sim_mms 彩信卡 SIM卡 手机卡
list_sim_office 办公卡 SIM卡 手机卡
list_sim_sms 短信卡 SIM卡 手机卡
list_sim_travel 旅行卡 SIM卡 手机卡
list_sim_trip 出差卡 SIM卡 手机卡
mobile_data_qs 移动数据 蜂窝网络 流量 快捷面板
mobile_hotspot 移动热点 个人热点 网络共享
multi_control 多重控制 跨设备
nearby_devices 附近设备 蓝牙 发现
nearby_devices2 附近设备·2 蓝牙 发现
nfc 近场通信 NFC 感应
nfc2 近场通信·2 NFC 感应
offline 离线 断网
old_mobile_data 移动数据（旧版） 蜂窝网络 流量
qr_code 二维码 扫码
qr_code_scanner 扫描二维码 扫码 扫一扫
quick_panel_icon_data_connection 数据连接 移动数据 流量
quick_panel_icon_wifi 无线网络开关 WiFi WLAN 快捷面板
satellite 卫星 卫星连接
satellite1 卫星·1 卫星连接
second_screen 第二屏幕 副屏 投屏
sim SIM卡 手机卡
smart_view 智能投屏 屏幕镜像
smartthings 智能家居平台 三星智家
smartthings2 智能家居平台·2 三星智家
switch_sim 切换SIM卡 手机卡 双卡
tw_ic_do_mobiledata 移动数据开关 蜂窝网络 流量
ultra_data_saving 超级省流量 移动数据
unbind 解除绑定 解绑 取消配对
usb USB连接 数据线
vpn_connect 连接VPN 虚拟专用网络
vpn_disconnect 断开VPN 虚拟专用网络
wifi 无线网络 WiFi WLAN 无线局域网
wifi1 无线网络·1 WiFi WLAN 无线局域网
wifi2 无线网络·2 WiFi WLAN 无线局域网
wifi3 无线网络·3 WiFi WLAN 无线局域网
wifi_network 无线网络连接 WiFi WLAN
wifi_no_connection 无线网络未连接 WiFi WLAN 断网
wifi_secure 安全无线网络 WiFi WLAN 加密
""",
    "状态栏": """
cellular0 蜂窝信号0格 手机信号 蜂窝网络
cellular0_light 蜂窝信号0格（浅色） 手机信号 蜂窝网络
cellular1 蜂窝信号1格 手机信号 蜂窝网络
cellular1_light 蜂窝信号1格（浅色） 手机信号 蜂窝网络
cellular2 蜂窝信号2格 手机信号 蜂窝网络
cellular2_light 蜂窝信号2格（浅色） 手机信号 蜂窝网络
cellular3 蜂窝信号3格 手机信号 蜂窝网络
cellular3_light 蜂窝信号3格（浅色） 手机信号 蜂窝网络
cellular4 蜂窝信号4格 手机信号 蜂窝网络
cellular4_light 蜂窝信号4格（浅色） 手机信号 蜂窝网络
datatype_1x 网络类型·1X 蜂窝数据 蜂窝网络
datatype_2g 网络类型·2G 蜂窝数据 蜂窝网络
datatype_3g 网络类型·3G 蜂窝数据 蜂窝网络
datatype_3gplus 网络类型·3G+ 蜂窝数据 蜂窝网络
datatype_4g 网络类型·4G 蜂窝数据 蜂窝网络
datatype_4gplus 网络类型·4G+ 蜂窝数据 蜂窝网络
datatype_5g 网络类型·5G 蜂窝数据 蜂窝网络
datatype_5ga 网络类型·5GA 蜂窝数据 蜂窝网络
datatype_e 网络类型·E 蜂窝数据 蜂窝网络
datatype_g 网络类型·G 蜂窝数据 蜂窝网络
datatype_h 网络类型·H 蜂窝数据 蜂窝网络
datatype_hplus 网络类型·H+ 蜂窝数据 蜂窝网络
datatype_limited 网络类型·受限 蜂窝数据 蜂窝网络
ic_satellite_connected_0 卫星连接信号0格 卫星信号
ic_satellite_connected_1 卫星连接信号1格 卫星信号
ic_satellite_connected_2 卫星连接信号2格 卫星信号
ic_stat_notify_email 邮件通知 信封
ic_stat_sys_phone_call 电话状态 通话
sec_ic_wifi7_signal_0 Wi-Fi7信号0格 无线网络 WiFi WLAN 无线局域网 WiFi7
sec_ic_wifi7_signal_1 Wi-Fi7信号1格 无线网络 WiFi WLAN 无线局域网 WiFi7
sec_ic_wifi7_signal_2 Wi-Fi7信号2格 无线网络 WiFi WLAN 无线局域网 WiFi7
sec_ic_wifi7_signal_3 Wi-Fi7信号3格 无线网络 WiFi WLAN 无线局域网 WiFi7
sec_ic_wifi7_signal_4 Wi-Fi7信号4格 无线网络 WiFi WLAN 无线局域网 WiFi7
sec_ic_wifi_signal_0 Wi-Fi信号0格 无线网络 WiFi WLAN 无线局域网
sec_ic_wifi_signal_1 Wi-Fi信号1格 无线网络 WiFi WLAN 无线局域网
sec_ic_wifi_signal_2 Wi-Fi信号2格 无线网络 WiFi WLAN 无线局域网
sec_ic_wifi_signal_3 Wi-Fi信号3格 无线网络 WiFi WLAN 无线局域网
sec_ic_wifi_signal_4 Wi-Fi信号4格 无线网络 WiFi WLAN 无线局域网
sec_ic_wifi_signal_lock_0 加密Wi-Fi信号0格 无线网络 WiFi WLAN 无线局域网 安全 锁定
sec_ic_wifi_signal_lock_1 加密Wi-Fi信号1格 无线网络 WiFi WLAN 无线局域网 安全 锁定
sec_ic_wifi_signal_lock_2 加密Wi-Fi信号2格 无线网络 WiFi WLAN 无线局域网 安全 锁定
sec_ic_wifi_signal_lock_3 加密Wi-Fi信号3格 无线网络 WiFi WLAN 无线局域网 安全 锁定
sec_ic_wifi_signal_lock_4 加密Wi-Fi信号4格 无线网络 WiFi WLAN 无线局域网 安全 锁定
sec_ic_wifi_signal_lock_wifi5_0 加密Wi-Fi5信号0格 无线网络 WiFi WLAN 无线局域网 WiFi5 安全 锁定
sec_ic_wifi_signal_lock_wifi5_1 加密Wi-Fi5信号1格 无线网络 WiFi WLAN 无线局域网 WiFi5 安全 锁定
sec_ic_wifi_signal_lock_wifi5_2 加密Wi-Fi5信号2格 无线网络 WiFi WLAN 无线局域网 WiFi5 安全 锁定
sec_ic_wifi_signal_lock_wifi5_3 加密Wi-Fi5信号3格 无线网络 WiFi WLAN 无线局域网 WiFi5 安全 锁定
sec_ic_wifi_signal_lock_wifi5_4 加密Wi-Fi5信号4格 无线网络 WiFi WLAN 无线局域网 WiFi5 安全 锁定
sec_ic_wifi_signal_lock_wifi6_0 加密Wi-Fi6信号0格 无线网络 WiFi WLAN 无线局域网 WiFi6 安全 锁定
sec_ic_wifi_signal_lock_wifi6_1 加密Wi-Fi6信号1格 无线网络 WiFi WLAN 无线局域网 WiFi6 安全 锁定
sec_ic_wifi_signal_lock_wifi6_2 加密Wi-Fi6信号2格 无线网络 WiFi WLAN 无线局域网 WiFi6 安全 锁定
sec_ic_wifi_signal_lock_wifi6_3 加密Wi-Fi6信号3格 无线网络 WiFi WLAN 无线局域网 WiFi6 安全 锁定
sec_ic_wifi_signal_lock_wifi6_4 加密Wi-Fi6信号4格 无线网络 WiFi WLAN 无线局域网 WiFi6 安全 锁定
sec_ic_wifi_signal_lock_wifi6e_0 加密Wi-Fi6E信号0格 无线网络 WiFi WLAN 无线局域网 WiFi6E 安全 锁定
sec_ic_wifi_signal_lock_wifi6e_1 加密Wi-Fi6E信号1格 无线网络 WiFi WLAN 无线局域网 WiFi6E 安全 锁定
sec_ic_wifi_signal_lock_wifi6e_2 加密Wi-Fi6E信号2格 无线网络 WiFi WLAN 无线局域网 WiFi6E 安全 锁定
sec_ic_wifi_signal_lock_wifi6e_3 加密Wi-Fi6E信号3格 无线网络 WiFi WLAN 无线局域网 WiFi6E 安全 锁定
sec_ic_wifi_signal_lock_wifi6e_4 加密Wi-Fi6E信号4格 无线网络 WiFi WLAN 无线局域网 WiFi6E 安全 锁定
sec_ic_wifi_signal_wifi5_0 Wi-Fi5信号0格 无线网络 WiFi WLAN 无线局域网 WiFi5
sec_ic_wifi_signal_wifi5_1 Wi-Fi5信号1格 无线网络 WiFi WLAN 无线局域网 WiFi5
sec_ic_wifi_signal_wifi5_2 Wi-Fi5信号2格 无线网络 WiFi WLAN 无线局域网 WiFi5
sec_ic_wifi_signal_wifi5_3 Wi-Fi5信号3格 无线网络 WiFi WLAN 无线局域网 WiFi5
sec_ic_wifi_signal_wifi5_4 Wi-Fi5信号4格 无线网络 WiFi WLAN 无线局域网 WiFi5
sec_ic_wifi_signal_wifi6_0 Wi-Fi6信号0格 无线网络 WiFi WLAN 无线局域网 WiFi6
sec_ic_wifi_signal_wifi6_1 Wi-Fi6信号1格 无线网络 WiFi WLAN 无线局域网 WiFi6
sec_ic_wifi_signal_wifi6_2 Wi-Fi6信号2格 无线网络 WiFi WLAN 无线局域网 WiFi6
sec_ic_wifi_signal_wifi6_3 Wi-Fi6信号3格 无线网络 WiFi WLAN 无线局域网 WiFi6
sec_ic_wifi_signal_wifi6_4 Wi-Fi6信号4格 无线网络 WiFi WLAN 无线局域网 WiFi6
sec_ic_wifi_signal_wifi6e_0 Wi-Fi6E信号0格 无线网络 WiFi WLAN 无线局域网 WiFi6E
sec_ic_wifi_signal_wifi6e_1 Wi-Fi6E信号1格 无线网络 WiFi WLAN 无线局域网 WiFi6E
sec_ic_wifi_signal_wifi6e_2 Wi-Fi6E信号2格 无线网络 WiFi WLAN 无线局域网 WiFi6E
sec_ic_wifi_signal_wifi6e_3 Wi-Fi6E信号3格 无线网络 WiFi WLAN 无线局域网 WiFi6E
sec_ic_wifi_signal_wifi6e_4 Wi-Fi6E信号4格 无线网络 WiFi WLAN 无线局域网 WiFi6E
stat_notify_operator_logo_kt KT运营商标识
stat_notify_operator_logo_lgu LGU运营商标识
stat_notify_operator_logo_org ORG运营商标识
stat_notify_operator_logo_skt SKT运营商标识
stat_sys_6ewifi_signal_0 Wi-Fi6E信号0格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi6E
stat_sys_6ewifi_signal_1 Wi-Fi6E信号1格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi6E
stat_sys_6ewifi_signal_2 Wi-Fi6E信号2格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi6E
stat_sys_6ewifi_signal_3 Wi-Fi6E信号3格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi6E
stat_sys_6ewifi_signal_4 Wi-Fi6E信号4格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi6E
stat_sys_battery_background_off_power_saving_mode 省电模式电池（无底色） 节电
stat_sys_battery_charging_error 电池充电异常 错误
stat_sys_battery_low_percentage_background_off 低电量百分比（无底色） 电池
stat_sys_battery_percentage_background_off 电量百分比（无底色） 电池
stat_sys_battery_protection_background_off 电池保护（无底色）
stat_sys_battery_protection_percentage_off 电池保护（无百分比）
stat_sys_battery_warning 电池警告 低电量
stat_sys_branded_vpn 品牌VPN图标
stat_sys_data_3g_na 3G不可用 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_4g_na 4G不可用 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_4g_plus_na 4G+不可用 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_4glte_na 4GLTE不可用 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_5g_na 5G不可用 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_5g_plus_na 5G+不可用 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_5ge_na 5GE不可用 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_5guc_na 5GUC不可用 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_1x 1X已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_1x_chn 1X已连接（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_1x_vzw 1X已连接（Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_2g 2G已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_2g_chn 2G已连接（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_2g_kt 2G已连接（KT） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_3g 3G已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_3g_chn 3G已连接（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_3g_kt 3G已连接（KT） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_3g_plus 3G+已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_3g_plus_chn 3G+已连接（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_3g_tmo 3G已连接（T-Mobile） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_3g_vzw 3G已连接（Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_4_half_g 4.5G已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_4g 4G已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_4g_att 4G已连接（AT&T） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_4g_chn 4G已连接（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_4g_lte_ltn 4GLTE已连接（拉美） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_4g_plus 4G+已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_4g_plus_chn 4G+已连接（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_4g_tmo 4G已连接（T-Mobile） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_4g_uscc 4G已连接（USCC） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_4g_vzw 4G已连接（Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g 5G已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_att 5G已连接（AT&T） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_available_kt 5G可用（KT） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_connected_kt 5G连接状态（KT） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_one_shaped 5G已连接（连体） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_one_shaped_chn 5G已连接（连体·中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_plus_att 5G+已连接（AT&T） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_plus_connected 5G+连接状态 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_plus_enlarged 5G+已连接（放大） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_plus_one_shaped 5G+已连接（连体） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_plus_uscc 5G+已连接（USCC） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_tmo 5G已连接（T-Mobile） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_uc_tmo 5GUC已连接（T-Mobile） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_uscc 5G已连接（USCC） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_uwb_vzw 5GUWB已连接（Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5g_vzw 5G已连接（Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5ga_br 5GA已连接（巴西） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5ga_chn 5GA已连接（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_5ge_att 5GE已连接（AT&T） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_e E已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_e_chn E已连接（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_e_vzw E已连接（Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_g G已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_g_chn G已连接（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_g_vzw G已连接（Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_h H已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_h_chn H已连接（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_h_plus H+已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_h_plus_chn H+已连接（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_h_plus_vzw H+已连接（Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_h_vzw H已连接（Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_lte LTE已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_lte_att LTE已连接（AT&T） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_lte_kt LTE已连接（KT） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_lte_plus LTE+已连接 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_lte_plus_kt LTE+已连接（KT） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_connected_lte_tmo LTE已连接（T-Mobile） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_cross_1x_vzw 1X已停用（叉号·Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_cross_3g_vzw 3G已停用（叉号·Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_cross_4g_vzw 4G已停用（叉号·Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_cross_5g_connected 5G连接已停用（叉号） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_cross_5g_uwb_vzw 5GUWB已停用（叉号·Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_cross_5g_vzw 5G已停用（叉号·Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_cross_e_vzw E已停用（叉号·Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_cross_g_vzw G已停用（叉号·Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_cross_h_plus_vzw H+已停用（叉号·Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_cross_h_vzw H已停用（叉号·Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_e E已停用 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_e_vzw E已停用（Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_forbidden 禁止使用移动数据 蜂窝网络 数据流量
stat_sys_data_disabled_g G已停用 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_g_vzw G已停用（Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_h H已停用 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_h_plus H+已停用 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_h_plus_vzw H+已停用（Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_disabled_h_vzw H已停用（Verizon） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_in 数据接收 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_in_5g_att_1 5G接收（AT&T·1） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_in_5g_att_2 5G接收（AT&T·2） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_in_5g_att_3 5G接收（AT&T·3） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_in_5ga_br 5GA接收（巴西） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_in_chn 数据接收（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_in_lte_plus_kt LTE+接收（KT） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_inout 数据收发 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_inout_4g_plus_chn 4G+收发（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_inout_5ga_br 5GA收发（巴西） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_inout_chn 数据收发（中国） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_inout_lte_plus_kt LTE+收发（KT） 蜂窝数据 蜂窝网络 数据流量
stat_sys_data_saver 节省流量 蜂窝数据
stat_sys_ethernet 以太网 有线网络
stat_sys_ethernet_fully 以太网已连接 有线网络
stat_sys_signal_0 手机信号0格 蜂窝信号 蜂窝网络
stat_sys_signal_1 手机信号1格 蜂窝信号 蜂窝网络
stat_sys_signal_2 手机信号2格 蜂窝信号 蜂窝网络
stat_sys_signal_3 手机信号3格 蜂窝信号 蜂窝网络
stat_sys_signal_4 手机信号4格 蜂窝信号 蜂窝网络
stat_sys_signal_4bar_dual_null 双卡无信号（四级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual1_0 卡1手机信号0格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual1_1 卡1手机信号1格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual1_2 卡1手机信号2格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual1_3 卡1手机信号3格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual1_4 卡1手机信号4格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual1_5 卡1手机信号5格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual1_null 卡1无信号（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual2_0 卡2手机信号0格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual2_1 卡2手机信号1格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual2_2 卡2手机信号2格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual2_3 卡2手机信号3格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual2_4 卡2手机信号4格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual2_5 卡2手机信号5格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5bar_dual_null 双卡无信号（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5level_0 手机信号0格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5level_1 手机信号1格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5level_2 手机信号2格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5level_3 手机信号3格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5level_4 手机信号4格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_5level_5 手机信号5格（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_dual1_0 卡1手机信号0格 蜂窝信号 蜂窝网络
stat_sys_signal_dual1_1 卡1手机信号1格 蜂窝信号 蜂窝网络
stat_sys_signal_dual1_2 卡1手机信号2格 蜂窝信号 蜂窝网络
stat_sys_signal_dual1_3 卡1手机信号3格 蜂窝信号 蜂窝网络
stat_sys_signal_dual1_4 卡1手机信号4格 蜂窝信号 蜂窝网络
stat_sys_signal_dual1_null 卡1无信号 蜂窝信号 蜂窝网络
stat_sys_signal_dual2_0 卡2手机信号0格 蜂窝信号 蜂窝网络
stat_sys_signal_dual2_1 卡2手机信号1格 蜂窝信号 蜂窝网络
stat_sys_signal_dual2_2 卡2手机信号2格 蜂窝信号 蜂窝网络
stat_sys_signal_dual2_3 卡2手机信号3格 蜂窝信号 蜂窝网络
stat_sys_signal_dual2_4 卡2手机信号4格 蜂窝信号 蜂窝网络
stat_sys_signal_null_4 无信号（四级） 蜂窝信号 蜂窝网络
stat_sys_signal_null_5 无信号（五级） 蜂窝信号 蜂窝网络
stat_sys_signal_voice_no_service_jp 语音无服务（日本） 蜂窝信号 蜂窝网络
stat_sys_sos_satellite_0 卫星求救信号0格 卫星信号 SOS 紧急
stat_sys_sos_satellite_1 卫星求救信号1格 卫星信号 SOS 紧急
stat_sys_sos_satellite_2 卫星求救信号2格 卫星信号 SOS 紧急
stat_sys_sos_satellite_3 卫星求救信号3格 卫星信号 SOS 紧急
stat_sys_sos_satellite_chn_0 卫星求救信号0格（中国） 卫星信号 SOS 紧急
stat_sys_sos_satellite_chn_1 卫星求救信号1格（中国） 卫星信号 SOS 紧急
stat_sys_sos_satellite_chn_2 卫星求救信号2格（中国） 卫星信号 SOS 紧急
stat_sys_sos_satellite_chn_3 卫星求救信号3格（中国） 卫星信号 SOS 紧急
stat_sys_sos_satellite_chn_4 卫星求救信号4格（中国） 卫星信号 SOS 紧急
stat_sys_sos_satellite_null 卫星求救无信号 卫星信号 SOS 紧急
stat_sys_sos_satellite_null_vzw 卫星求救无信号（Verizon） 卫星信号 SOS 紧急
stat_sys_sos_satellite_vzw_0 卫星求救信号0格（Verizon） 卫星信号 SOS 紧急
stat_sys_sos_satellite_vzw_1 卫星求救信号1格（Verizon） 卫星信号 SOS 紧急
stat_sys_sos_satellite_vzw_2 卫星求救信号2格（Verizon） 卫星信号 SOS 紧急
stat_sys_wifi5_signal_0 Wi-Fi5信号0格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi5
stat_sys_wifi5_signal_1 Wi-Fi5信号1格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi5
stat_sys_wifi5_signal_2 Wi-Fi5信号2格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi5
stat_sys_wifi5_signal_3 Wi-Fi5信号3格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi5
stat_sys_wifi5_signal_4 Wi-Fi5信号4格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi5
stat_sys_wifi6_signal_0 Wi-Fi6信号0格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi6
stat_sys_wifi6_signal_1 Wi-Fi6信号1格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi6
stat_sys_wifi6_signal_2 Wi-Fi6信号2格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi6
stat_sys_wifi6_signal_3 Wi-Fi6信号3格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi6
stat_sys_wifi6_signal_4 Wi-Fi6信号4格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi6
stat_sys_wifi7_signal_0 Wi-Fi7信号0格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi7
stat_sys_wifi7_signal_1 Wi-Fi7信号1格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi7
stat_sys_wifi7_signal_2 Wi-Fi7信号2格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi7
stat_sys_wifi7_signal_3 Wi-Fi7信号3格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi7
stat_sys_wifi7_signal_4 Wi-Fi7信号4格（状态栏） 无线网络 WiFi WLAN 无线局域网 WiFi7
stat_sys_wifi_captive_0 Wi-Fi待认证信号0格 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_captive_1 Wi-Fi待认证信号1格 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_captive_2 Wi-Fi待认证信号2格 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_captive_3 Wi-Fi待认证信号3格 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_captive_4 Wi-Fi待认证信号4格 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_signal_in Wi-Fi接收 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_signal_inout Wi-Fi收发 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_signal_lgt_in Wi-Fi接收（LGT） 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_signal_lgt_inout Wi-Fi收发（LGT） 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_signal_lgt_no_inout Wi-Fi无流量（LGT） 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_signal_lgt_out Wi-Fi发送（LGT） 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_signal_wifi_calling_0 Wi-Fi通话信号0格 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_signal_wifi_calling_1 Wi-Fi通话信号1格 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_signal_wifi_calling_2 Wi-Fi通话信号2格 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_signal_wifi_calling_3 Wi-Fi通话信号3格 无线网络 WiFi WLAN 无线局域网
stat_sys_wifi_signal_wifi_calling_4 Wi-Fi通话信号4格 无线网络 WiFi WLAN 无线局域网
""",
    "设备与家电": """
beans 豆形无线耳机
beans_active_noise_canceling 豆形耳机主动降噪
beans_bixby_voice_wakeup 豆形耳机语音唤醒
beans_equlizer 豆形耳机均衡器
beans_gaming 豆形耳机游戏模式
beans_lock 豆形耳机触控锁
beans_noti 豆形耳机通知
beans_touchpad 豆形耳机触控板
bud_ambient_sound 耳机环境音
bud_equlizer 耳机均衡器
bud_gaming 耳机游戏模式
bud_lock 耳机触控锁
bud_noti 耳机通知
bud_touchpad 耳机触控板
buds 无线耳机 蓝牙
buds1 初代无线耳机 蓝牙
buds3 Buds3耳机
buds3_case Buds3充电盒 耳机
buds3_left Buds3左耳机
buds3_right Buds3右耳机
buds4_360_audio Buds4全景音效 耳机
buds4_boost_dialogue Buds4人声增强 耳机
buds4_case Buds4充电盒 耳机
buds4_equalizer Buds4均衡器 耳机
buds4_gaming Buds4游戏模式 耳机
buds4_left Buds4左耳机
buds4_loudness_normalization Buds4音量均衡 耳机
buds4_noise_controls Buds4噪声控制 降噪 耳机
buds4_right Buds4右耳机
buds4_voice_commands Buds4语音指令 耳机
buds4_voice_detection Buds4语音检测 耳机
buds_case 耳机充电盒
buds_left 左耳机
buds_live BudsLive耳机
buds_pro BudsPro耳机
buds_pro_360_audio BudsPro全景音效 耳机
buds_pro_active_noise_cancelling BudsPro主动降噪 耳机
buds_pro_bixby_voice_wake_up BudsPro语音唤醒 耳机
buds_pro_boost_dialogue BudsPro人声增强 耳机
buds_pro_detect_conversation BudsPro对话检测 耳机
buds_pro_equalizer BudsPro均衡器 耳机
buds_pro_gaming BudsPro游戏模式 耳机
buds_pro_lock_touchpad BudsPro锁定触控板 耳机
buds_pro_loudness_normalization BudsPro音量均衡 耳机
buds_pro_notifications BudsPro通知 耳机
buds_pro_touch_and_hold BudsPro长按 耳机
buds_pro_voice_command BudsPro语音指令 耳机
buds_right 右耳机
control_device 设备控制 智能家居
desktop 台式电脑 桌面 PC
device 移动设备 手机
device_mobile_disconnect 手机已断开 断开连接
devices 多种设备 设备列表
devices1 跨屏设备 手机 平板
earbuds_connection 耳机连接 配对
earbuds_media_controls 耳机媒体控制 播放控制
fit Galaxy智能手环 Fit
flip 纵向折叠手机 Galaxy Z Flip 小折叠
fold 横向折叠手机 Galaxy Z Fold 大折叠
folding_status 折叠状态 折叠屏 手机
folding_status_top 上屏折叠状态 折叠屏 手机
galaxy_watch Galaxy智能手表 穿戴
headphones 头戴式耳机 耳麦
headphones_360_audio 头戴耳机全景音效 360音频 空间音频
headphones_equalizer 头戴耳机均衡器 EQ
headphones_gaming 头戴耳机游戏模式
headphones_loudness_normalization 头戴耳机音量均衡 响度标准化
headphones_media_controls 头戴耳机媒体控制 播放控制
headphones_noise_controls 头戴耳机噪声控制 降噪
headphones_voice_detection 头戴耳机语音检测 对话
ic_bt_le_audio_speakers 低功耗蓝牙音箱 LE Audio 音响
ic_galaxy_home_mini Galaxy迷你音箱 智能音箱
ic_hdmi HDMI接口 高清 视频输出
laptop 笔记本电脑 便携电脑
list_ic_accessmsg 访问消息 短信
list_ic_accessory_default 通用配件
list_ic_accessphonebook 访问通讯录 联系人
list_ic_accesssim 访问SIM卡
list_ic_ai_speaker 智能音箱 音响
list_ic_ai_speaker_galaxy_home_mini 三星迷你智能音箱
list_ic_air_purifier 空气净化器
list_ic_airconditioner 空调
list_ic_akg_vl AKG音箱
list_ic_av360r7 R7全向音箱
list_ic_av_music_studio_5 音乐工作室5音箱
list_ic_av_music_studio_7 音乐工作室7音箱
list_ic_ballie Ballie陪伴机器人
list_ic_band 智能手环
list_ic_bean 豆形耳机
list_ic_blueray_player 蓝光播放器
list_ic_bluetooth_pan_network 蓝牙个人局域网 网络共享
list_ic_call_audio 通话音频
list_ic_camcoder 摄像机
list_ic_camera 数码相机
list_ic_car 车载设备 汽车
list_ic_chromecast Chromecast投屏器
list_ic_cleaner 吸尘器
list_ic_connect_tag 定位标签 防丢器
list_ic_cooktop 炉灶
list_ic_countertop_water_purifier 台式净水器
list_ic_dishwasher 洗碗机
list_ic_dlna_audio DLNA音频设备
list_ic_dongle 外接适配器
list_ic_dryer 烘干机 干衣机
list_ic_earbuds_buds4 Buds4无线耳机
list_ic_earbuds_stem_auracast 柄式广播音频耳机
list_ic_eboard 电子白板
list_ic_floor_airconditioner 立式空调
list_ic_game_device 游戏设备 手柄
list_ic_gear_camera Gear相机
list_ic_gear_circle Gear颈挂耳机
list_ic_general_device 通用设备
list_ic_glass 智能眼镜
list_ic_headset 耳麦 耳机
list_ic_headset_h1 H1头戴式耳机
list_ic_headset_h1_auracast H1广播音频耳机
list_ic_headset_t1 T1耳挂式耳机
list_ic_headset_t1_auracast T1广播音频耳机
list_ic_hearing_aid 助听器
list_ic_hood 抽油烟机
list_ic_iconx Gear·IconX耳机
list_ic_input_combo 键鼠套装 键盘 鼠标
list_ic_keyboard 外接键盘
list_ic_kimchi_refrigerator 泡菜冰箱
list_ic_laptop 便携电脑 笔记本电脑
list_ic_microwaveoven 微波炉
list_ic_mobile 移动电话 手机
list_ic_monitor 电脑显示器
list_ic_monitor_ark Ark电竞显示器
list_ic_monitor_m7 M7智能显示器
list_ic_mono_headset 单耳耳机
list_ic_mouse 鼠标
list_ic_music_frame 画框音箱
list_ic_oven 烤箱
list_ic_pc 个人电脑
list_ic_printer 打印机
list_ic_projector 投影设备 投影仪
list_ic_projector_cradle 支架式投影仪
list_ic_projector_tower 塔式投影仪
list_ic_range 烤箱灶
list_ic_refrigerator 冰箱
list_ic_ring 可穿戴戒指 指环
list_ic_robot 穿戴式机器人
list_ic_router 路由器 WiFi
list_ic_samsung_ai_speaker 三星智能音箱
list_ic_samsung_connect 三星智联
list_ic_samsung_connect_auto 三星车载互联
list_ic_sero_tv Sero旋转电视
list_ic_signage 数字标牌
list_ic_smart_home 智能家居
list_ic_smart_home_adapter 智能家居适配器
list_ic_sound_accessory_auracast 广播音频配件
list_ic_sound_accessory_default 音频配件
list_ic_soundbar 条形音箱 回音壁 音响
list_ic_spen S触控笔 手写笔 SPen
list_ic_steam_closet 衣物护理机
list_ic_system_airconditioner 中央空调
list_ic_tablet 平板设备 平板电脑
list_ic_tag 防丢标签 SmartTag
list_ic_the_wall 拼接显示屏
list_ic_true_wireless_earbuds 真无线耳机
list_ic_tv 电视机
list_ic_vr_controller VR控制器
list_ic_vrf 多联式空调
list_ic_vst 视频透视头显
list_ic_washer 洗衣机
list_ic_water_purifier 净水器
list_ic_wearable 穿戴设备 手表
list_ic_wine_cellar 恒温酒柜
monitor 显示器 屏幕 电脑
open_ear_buds 开放式耳机 蓝牙
other_device 其他设备 外设
projector 投影仪 投影机
remote 遥控器 远程控制
ring 智能戒指 Galaxy Ring 指环
ring_case 戒指充电盒 智能戒指 指环
ring_connected 戒指已连接 智能戒指 指环
robot 机器人 智能助手
security_camera 监控摄像头 安防 摄像机
sero 竖屏电视 The Sero 旋转电视
soundcraft_ic_buds2_case Buds2充电盒 耳机盒
systemui_ic_buds4 Buds4耳机 蓝牙 无线
tablet 平板电脑 平板设备
tv 电视 智能电视 家电
watch 手表 智能手表 穿戴
watch_and_ring_connected 手表和戒指已连接 穿戴
watch_connected 手表已连接 智能手表 穿戴
watch_screen_off 手表息屏 熄屏 关闭屏幕
watch_theatermode 手表剧院模式 影院模式
wearable_devices 可穿戴设备 手表 手环
xr 扩展现实头显 XR眼镜 虚拟现实
xr_alt 扩展现实眼镜 XR头显 虚拟现实
""",
    "健康与运动": """
afternoon_snack 下午加餐 零食
basketball 篮球
bed 床 睡眠 休息
beforebed 睡前
beforebed_easytutorials 睡前教程
blood_glucose 血糖
blood_oxygen 血氧
blood_pressure 血压
blood_type 血型
body_weight 体重
breakfast 早餐
calories 卡路里 热量
clinical_note 临床记录 病历
cycling 骑行 自行车
daily_activity 每日活动
date_of_birth 出生日期
dive_depth 潜水深度
drug_allergy 药物过敏
drug_interaction 药物相互作用
energy_score 活力得分 能量分数
evening_snack 晚间加餐 夜宵
excercise 锻炼 运动 exercise
fitness 健身 运动
fitness_goal 健身目标 运动
golf 高尔夫
golf_course 高尔夫球场
health 健康
health_home 健康主页 首页
health_insurance 医疗保险 医保
heart_health 心脏健康 心率
heart_rate_variability 心率变异性
height 身高
hiking 徒步 登山
immunization 疫苗接种 免疫
log_manually 手动记录
lunch 午餐
medical_conditions 病史 健康状况
medical_notes 医疗记录 病历
medical_visit 就诊
medication 用药 药品
medications 药物清单 用药
mindfulness 正念 冥想
mood_check_in 心情记录 情绪
morning_snack 上午加餐 零食
nutrition 营养 饮食
organ_donor 器官捐献
physical_fitness_index 体能指数
respiratory_rate 呼吸频率
running 跑步 运动
samsung_health 三星健康
scan_blood_glucose 扫描血糖
scan_blood_pressure 扫描血压
sleep 睡眠 睡觉
sleep_time 睡眠时间
sleep_tracking 睡眠跟踪 监测
sports 体育 运动
steps 步数 计步
tw_ic_do_medicalinfo 医疗信息 急救
vitals 生命体征
vitals_waveform 体征波形 心电图
wake_up_time 起床时间 唤醒
walking 步行 走路
water_cup 水杯 饮水 喝水
womens_health 女性健康
workout 运动训练 锻炼
""",
    "天气与方位": """
atmospheric_pressure 气压 大气压
current_location 当前位置 定位 GPS
dew_point 露点
east 东 正东 方向
east_north_east 东北偏东 方向
east_south_east 东南偏东 方向
humidity 湿度
lightning 闪电 雷电
location 位置 定位 地点 GPS
location_off 关闭定位 位置 GPS
moonrise 月出
moonset 月落
north 北 正北 方向
north_east 东北 方向
north_north_east 东北偏北 方向
north_north_west 西北偏北 方向
north_west 西北 方向
nowind 无风
pollen 花粉
sky_guide 星空指南
south 南 正南 方向
south_east 东南 方向
south_south_east 东南偏南 方向
south_south_west 西南偏南 方向
south_west 西南 方向
stargazing 观星
sunrise 日出
sunset 日落
temperature 温度 气温
umbrella 雨伞
water_drop 水滴
weather 天气 天气预报
weather_add_city 添加城市 天气
weather_add_location 添加位置 天气
weather_city_list 城市列表 天气
weather_clear 晴朗 天气
weather_cloudy 阴天 多云 天气
weather_cold 严寒 寒冷 天气
weather_day 白天 天气
weather_fine_dust 细颗粒物 粉尘 PM10 天气
weather_flurries 阵雪 天气
weather_fog 雾 天气
weather_hail 冰雹 天气
weather_heavy_rain 大雨 暴雨 天气
weather_heavy_snow 大雪 暴雪 天气
weather_hot 炎热 高温 天气
weather_hurricane 飓风 台风 天气
weather_ice 结冰 天气
weather_loading 正在加载天气
weather_mostly_clear 大致晴朗 天气
weather_mostly_cloudy 大部多云 天气
weather_mostly_cloudy_night 夜间多云 天气
weather_mostly_sunny 大部晴天 天气
weather_night 夜晚 天气
weather_oobe 天气初始设置
weather_partly_cloud_night 夜间局部多云 天气
weather_partly_sunny 晴间多云 天气
weather_partly_sunny_with_flurries 晴间阵雪 天气
weather_partly_sunny_with_shower 晴间阵雨 天气
weather_partly_sunny_with_thunder_shower 晴间雷阵雨 天气
weather_radar 气象雷达 天气
weather_rain 下雨 雨天 天气
weather_rain_and_sleet 雨夹冰粒 天气
weather_rain_and_snow_mixed 雨夹雪 天气
weather_rain_and_thunder 雷雨 天气
weather_sand_storm 沙尘暴 天气
weather_shower 阵雨 天气
weather_snow 下雪 雪天 天气
weather_sunny 晴天 太阳 天气
weather_thunder_storm 雷暴 天气
weather_ultra_fine_dust 超细颗粒物 PM2.5 天气
weather_wake_up 起床天气
weather_windy 大风 刮风 天气
west 西 正西 方向
west_north_west 西北偏西 方向
west_south_west 西南偏西 方向
whirlwind 旋风 龙卷风
""",
    "生活与应用": """
add_calendar_task 添加日历任务 日程
add_reminder 添加提醒
alarm 闹钟 闹铃 时钟
alarm_dismissed 已忽略闹钟
alarm_off 关闭闹钟
alarm_snooze 闹钟稍后提醒 贪睡
android 安卓系统
android_auto 安卓车载
animal 动物
bank_transfer 银行转账
beach 海滩
birthday 生日
bluesky 蓝天社交平台
calculation 计算器
calculation_root 平方根
calculation_root3th 立方根
calendar 日历 日程 月历
calendar_countdown 日历倒计时
calendar_day 日历日视图
calendar_month 日历月视图
calendar_period_time 日历时间段
calendar_search 搜索日历
calendar_subscription 订阅日历
calendar_sync_error 日历同步错误
calendar_task 日历任务 日程
calendar_week 日历周视图
calendar_year 日历年视图
camping 露营
car 汽车 车辆
cards 卡片
cat 猫
convert_units 单位换算
coupon 优惠券
creatures 小怪兽
credit_card 信用卡 银行卡
crown 王冠 皇冠
daily_hunt 每日资讯
diamond 钻石
discord Discord社区
dog 狗
driving 驾驶 开车
early_reminder 提前提醒
education 教育
event 日程 活动 事件
event_invitation 活动邀请
fashion 时尚
figma Figma设计
fishing 钓鱼
food 食物 美食
galaxy_store 三星应用商店
game 游戏 手柄
game_detail 游戏详情
game_home_btn_lock 锁定游戏主页键
game_home_btn_navi_lock 锁定游戏导航键
game_launcher 游戏启动器
game_tools 游戏工具
gardening 园艺
gift 礼物
github GitHub代码平台
going_out 外出
going_work 上班
google 谷歌
google_duo 谷歌视频通话
heading_home 回家
ic_news 新闻资讯
ic_promotions 促销
instagram Instagram社交平台
kids 儿童 孩子
leave 离开
meeting 会议
morning 早晨 清晨
mountain 山峰
nature 自然
news 新闻
night_life 夜生活
noodles 面条
parking 停车 停车场
pets 宠物
puzzle 拼图
read_book 读书 阅读 书籍
reader_mode 阅读器模式
reading_mode 阅读模式
receipt 收据 票据
reminder 提醒 提醒事项
reminder_off 关闭提醒
restaurants 餐厅 餐饮
samsung_free 三星资讯
samsung_one 三星字体
samsung_pay 三星支付
school 学校
shopping 购物
spotify Spotify音乐
spotify2 Spotify音乐·2
stopwatch 秒表 计时
taboola Taboola资讯
telegram Telegram聊天
thatjoshguy 作者标识
ticket 门票 票券
time 时间 时钟 钟表
time_zone_converter 时区转换
timer 计时器 倒计时
timer_restart 重新计时 计时器
travel 旅行 旅游
traveling 旅途中 出行
twidget 柱状组件
twitter 推特
upday Upday资讯
utc 世界协调时 时区
vacation 假期 度假
vip 贵宾 会员
work 工作
youtube YouTube视频
""",
}

CATEGORIES = tuple(_GROUPS)


def _build_index() -> dict[str, tuple[str, str, str]]:
    index = {}
    for category, rows in _GROUPS.items():
        for row in rows.strip().splitlines():
            stem, label, *aliases = row.split()
            if stem in index:
                raise ValueError(f"Duplicate icon label for {stem!r}")
            index[stem] = label, category, " ".join(aliases)
    return index


_INDEX = _build_index()
_STYLE = re.compile(r"_(outline|fill|filled|solid)(\d*)$")
_OUTLINE = ("线框", "outline outlined 描边 线性 线条 空心 轮廓 边框")
_FILLED = ("实心", "filled fill solid 填充 面性 填色")


def describe(stem: str) -> tuple[str, str, str]:
    """Return (display name, category, aliases) for an extensionless SVG name.

    A new upstream stem raises KeyError so the importer can flag missing labels.
    Only explicit upstream style suffixes are interpreted.
    """
    match = _STYLE.search(stem)
    if not match:
        return _INDEX[stem]
    style, number = match.groups()
    label, category, aliases = _INDEX[stem[:match.start()] + number]
    suffix, extra = _OUTLINE if style == "outline" else _FILLED
    return f"{label}（{suffix}）", category, f"{aliases} {extra}".strip()
