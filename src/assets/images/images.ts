export const getImage = (name: string, theme?: 'light' | 'dark' | null) => {
  const validTheme: 'light' | 'dark' = theme === 'dark' ? 'dark' : 'light';

  switch (name) {
    case 'google':
      return require('./google.png');
    case 'gradientBg':
      return require('./gradientBg.png');
    case 'email':
      return require('./email.png');
    case 'lock':
      return require('./lock.png');
    case 'check':
      return require('./check.png');
    case 'cross':
      return require('./cross.png');
    case 'food':
      return require('./food.png');
    case 'notification':
      return require('./notification.png');
    case 'smsNotification':
      return require('./smsNotification.png');
    case 'perks':
      return require('./perks.png');
    case 'schedule':
      return require('./schedule.png');
    case 'workouts':
      return require('./workouts.png');
    case 'splashLogo':
        return require('./splashLogo.png');
    case 'splashBg':
          return require('./splashBg.png');
    case 'home':
      return require('./home.png');
    case 'more':
      return require('./more.png');
    case 'post':
      return require('./post.png');
    case 'comment':
      return require('./comment.png');
    case 'profile':
      return require('./profile.png');
    case 'chevronDown':
      return require('./chevronDown.png');
    case 'manage':
      return require('./manage.png');
    case 'clock':
      return require('./clock.png');
    case 'calendar':
      return require('./calendar.png');
    case 'stopWatch':
      return require('./Stop-watch.png');
    case 'time':
      return require('./time.png');
    case 'lockStage':
      return require('./LockStage.png');
      case 'city':
        return require('./city.png');
        case 'age':
          return require('./age.png');
          case 'ageOfHistory':
            return require('./ageOfHistory.png');
            case 'weight':
              return require('./weight.png');
              case 'faceId':
                return require('./faceId.png');
                case 'sadEmoji':
                  return require('./sadEmoji.png');
                  case 'gender':
                    return require('./gender.png');
                  case 'checkEmail':
                    return validTheme === 'dark'
                    ? require('./checkEmail.png')
                    : require('./checkEmailDM.png');
                    case 'state':
                      return require('./state.png');
                      case 'kcal':
                        return require('./kcal.png');

    case 'authBg':
      return validTheme === 'dark'
        ? require('./gradientBg.png')
        : require('./authLMainBg.png');

    case 'logo':
      return validTheme === 'dark'
        ? require('./darkLogo.png')
        : require('./lightLogo.png');

    case 'splash':
      return validTheme === 'dark'
        ? require('./splashDark.png')
        : require('./splashLight.png');

    case 'leftArrow':
      return validTheme === 'dark'
        ? require('./darkModeChevron.png')
        : require('./lightModeChevron.png');

    default:
      return null;
  }
};
